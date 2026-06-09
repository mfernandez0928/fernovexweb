# Google Apps Script Setup

## Step 1: Create the Google Sheet
1. Go to https://sheets.new
2. Name it "Fernovex Purchases"
3. Add these headers in row 1:
   - Timestamp | Full Name | Email | Trading Account 1 | Trading Account 2 | Trading Account 3 | Trading Account 4 | Product | Price | Payment Proof URL | Status

## Step 2: Open Apps Script
1. In the sheet, click **Extensions > Apps Script**
2. Delete the default `myFunction()` code
3. Paste the code below
4. Click **Save** (floppy disk icon)
5. Click **Deploy > New deployment**
6. Choose type: **Web app**
7. Set:
   - Description: "Fernovex Purchase Handler"
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Click **Deploy**
9. Copy the **Web App URL** — you'll need to add it as a secret

## Step 3: Add the Web App URL as a Secret
In your Supabase dashboard, add an Edge Function secret:
- Name: `APPSCRIPT_WEBAPP_URL`
- Value: (the URL you copied from step 8)

## Apps Script Code

```javascript
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (data.type === 'approval') {
      return handleApproval(data);
    }

    return handleNewPurchase(data);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function handleNewPurchase(data) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  sheet.appendRow([
    new Date(),
    data.full_name || '',
    data.email || '',
    data.trading_account_1 || '',
    data.trading_account_2 || '',
    data.trading_account_3 || '',
    data.trading_account_4 || '',
    data.product || '',
    data.price || '',
    data.payment_proof_url || '',
    data.status || 'pending'
  ]);

  // Send email notification to admin
  const subject = 'New Purchase: ' + (data.product || 'Unknown') + ' - ' + (data.full_name || 'Unknown');
  const body = `
New Purchase Order

Product: ${data.product || 'N/A'}
Price: ${data.price || 'N/A'}
Name: ${data.full_name || 'N/A'}
Email: ${data.email || 'N/A'}
Trading Accounts:
  Account 1: ${data.trading_account_1 || 'N/A'}
  Account 2: ${data.trading_account_2 || 'N/A'}
  Account 3: ${data.trading_account_3 || 'N/A'}
  Account 4: ${data.trading_account_4 || 'N/A'}
Payment Proof: ${data.payment_proof_url || 'N/A'}
Status: PENDING VERIFICATION

Review in Google Sheet: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}

---
To approve/reject: ${SpreadsheetApp.getActiveSpreadsheet().getUrl().replace('/edit', '') + '/admin'}
    `.trim();

  MailApp.sendEmail('mrfernandezdev@gmail.com', subject, body);

  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    message: 'Purchase logged and email sent'
  })).setMimeType(ContentService.MimeType.JSON);
}

function handleApproval(data) {
  const accountsList = (data.trading_accounts || [])
    .filter(a => a)
    .map((a, i) => `Account ${i + 1}: ${a}`)
    .join('\n');

  const subject = 'Your Purchase is Approved - ' + (data.product || 'Fernovex EA');
  const body = `
Hi ${data.full_name || 'Customer'},

Great news! Your purchase has been approved.

Product: ${data.product || 'N/A'}
Trading Accounts:
${accountsList || 'N/A'}

Your EA credentials and setup instructions will be sent in a follow-up email shortly.

If you have any questions, contact us at mrfernandezdev@gmail.com

Best regards,
Fernovex Trading Team
    `.trim();

  MailApp.sendEmail(data.email, subject, body);

  // Also notify admin
  MailApp.sendEmail('mrfernandezdev@gmail.com',
    'Purchase Approved: ' + data.product + ' - ' + data.full_name,
    `You approved a purchase for ${data.full_name} (${data.email}).\n\nProduct: ${data.product}\nTrading Accounts:\n${accountsList}`
  );

  return ContentService.createTextOutput(JSON.stringify({
    success: true,
    message: 'Approval email sent to customer'
  })).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'Apps Script is running'
  })).setMimeType(ContentService.MimeType.JSON);
}
```
