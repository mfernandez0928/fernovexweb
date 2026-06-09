import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

interface PurchaseRequest {
  full_name: string;
  email: string;
  password: string;
  trading_account_1: string;
  trading_account_2: string;
  trading_account_3: string;
  trading_account_4: string;
  payment_proof_base64?: string;
  payment_proof_mime?: string;
  product?: string;
  price?: number;
}

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function forwardToAppsScript(data: Record<string, unknown>) {
  const APPSCRIPT_WEBAPP_URL = Deno.env.get("APPSCRIPT_WEBAPP_URL");
  if (!APPSCRIPT_WEBAPP_URL) {
    console.log("APPSCRIPT_WEBAPP_URL not configured, skipping Google Sheet logging");
    return null;
  }

  try {
    const response = await fetch(APPSCRIPT_WEBAPP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    console.log("Apps Script response:", result);
    return result;
  } catch (err) {
    console.error("Failed to forward to Apps Script:", err);
    return null;
  }
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body: PurchaseRequest = await req.json();

    const {
      full_name,
      email,
      password,
      trading_account_1,
      trading_account_2,
      trading_account_3,
      trading_account_4,
      payment_proof_base64,
      payment_proof_mime,
      product = "Apex Karat",
      price = 450000,
    } = body;

    if (!full_name || !email || !password || !trading_account_1) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!payment_proof_base64 || !payment_proof_mime) {
      return new Response(
        JSON.stringify({ error: "Payment proof is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const passwordHash = await hashPassword(password);

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Upload payment proof to storage
    const fileExt = payment_proof_mime.includes("pdf") ? "pdf" : payment_proof_mime.split("/")[1] || "png";
    const fileName = `proof_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
    const filePath = `payment-proofs/${fileName}`;

    // Decode base64 to binary
    const binaryString = atob(payment_proof_base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const { error: uploadError } = await supabase.storage
      .from("purchases")
      .upload(filePath, bytes, {
        contentType: payment_proof_mime,
        upsert: false,
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      return new Response(
        JSON.stringify({ error: "Failed to upload payment proof" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { data: urlData } = supabase.storage.from("purchases").getPublicUrl(filePath);
    const paymentProofUrl = urlData.publicUrl;

    // Insert purchase record
    const { data: purchase, error: insertError } = await supabase
      .from("purchases")
      .insert({
        full_name,
        email,
        password_hash: passwordHash,
        trading_account_1,
        trading_account_2: trading_account_2 || "",
        trading_account_3: trading_account_3 || "",
        trading_account_4: trading_account_4 || "",
        product,
        price,
        payment_proof_url: paymentProofUrl,
        status: "pending",
      })
      .select("id, created_at, status")
      .single();

    if (insertError) {
      console.error("Insert error:", insertError);
      return new Response(
        JSON.stringify({ error: "Failed to create purchase record" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Forward to Google Apps Script for sheet logging + email
    const formattedPrice = `₱${(price / 100).toLocaleString("en-PH", { minimumFractionDigits: 2 })}`;
    await forwardToAppsScript({
      full_name,
      email,
      trading_account_1,
      trading_account_2: trading_account_2 || "",
      trading_account_3: trading_account_3 || "",
      trading_account_4: trading_account_4 || "",
      product,
      price: formattedPrice,
      payment_proof_url: paymentProofUrl,
      status: "pending",
    });

    return new Response(
      JSON.stringify({
        success: true,
        purchase: {
          id: purchase.id,
          status: purchase.status,
          created_at: purchase.created_at,
        },
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Purchase function error:", err);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
