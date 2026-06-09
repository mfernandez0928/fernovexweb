import { useState, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, User, Mail, Lock, Hash, Upload, CheckCircle2,
  Clock, AlertTriangle, ChevronRight, QrCode, FileText, Shield
} from 'lucide-react';

type Step = 1 | 2 | 3;

interface FormErrors {
  [key: string]: string;
}

const GOOGLE_DRIVE_LINK = 'YOUR_GOOGLE_DRIVE_LINK';

const acceptedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'application/pdf'];
const acceptedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];

export default function BuyApexKaratPage() {
  const [step, setStep] = useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    tradingAccount1: '',
    tradingAccount2: '',
    tradingAccount3: '',
    tradingAccount4: '',
    agreeRisk: false,
    agreeNoRefund: false,
    agreeTerms: false,
  });

  const [paymentFile, setPaymentFile] = useState<File | null>(null);
  const [paymentPreview, setPaymentPreview] = useState<string | null>(null);

  const updateField = (field: string, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep1 = useCallback((): boolean => {
    const errs: FormErrors = {};

    if (!form.fullName.trim()) errs.fullName = 'Full name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8) errs.password = 'Minimum 8 characters';
    if (!form.confirmPassword) errs.confirmPassword = 'Please confirm password';
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (!form.tradingAccount1.trim()) errs.tradingAccount1 = 'At least one trading account is required';
    else if (!/^\d+$/.test(form.tradingAccount1.trim())) errs.tradingAccount1 = 'Must be numeric';
    if (form.tradingAccount2.trim() && !/^\d+$/.test(form.tradingAccount2.trim())) errs.tradingAccount2 = 'Must be numeric';
    if (form.tradingAccount3.trim() && !/^\d+$/.test(form.tradingAccount3.trim())) errs.tradingAccount3 = 'Must be numeric';
    if (form.tradingAccount4.trim() && !/^\d+$/.test(form.tradingAccount4.trim())) errs.tradingAccount4 = 'Must be numeric';
    if (!form.agreeRisk) errs.agreeRisk = 'Required';
    if (!form.agreeNoRefund) errs.agreeNoRefund = 'Required';
    if (!form.agreeTerms) errs.agreeTerms = 'Required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  }, [form]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedTypes.includes(file.type) && !acceptedExtensions.includes(ext)) {
      setErrors(prev => ({ ...prev, paymentProof: 'Invalid file type. Accepted: JPG, PNG, WEBP, PDF' }));
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, paymentProof: 'File too large. Max 10MB' }));
      return;
    }

    setPaymentFile(file);
    setErrors(prev => {
      const next = { ...prev };
      delete next.paymentProof;
      return next;
    });

    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setPaymentPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPaymentPreview(null);
    }
  };

  const handleSubmitPurchase = async () => {
    if (!paymentFile) {
      setErrors(prev => ({ ...prev, paymentProof: 'Please upload payment proof' }));
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve) => {
        reader.onload = () => {
          const result = reader.result as string;
          const base64 = result.split(',')[1];
          resolve(base64);
        };
        reader.readAsDataURL(paymentFile);
      });

      const paymentProofBase64 = await base64Promise;

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const response = await fetch(`${supabaseUrl}/functions/v1/purchase`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Apikey': supabaseAnonKey,
        },
        body: JSON.stringify({
          full_name: form.fullName,
          email: form.email,
          password: form.password,
          trading_account_1: form.tradingAccount1.trim(),
          trading_account_2: form.tradingAccount2.trim(),
          trading_account_3: form.tradingAccount3.trim(),
          trading_account_4: form.tradingAccount4.trim(),
          payment_proof_base64: paymentProofBase64,
          payment_proof_mime: paymentFile.type,
          product: 'Apex Karat',
          price: 450000,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Purchase submission failed');
      }

      setStep(3);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepIndicator = (currentStep: Step) => (
    <div className="flex items-center gap-2 mb-8">
      {[1, 2, 3].map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
            s < currentStep ? 'bg-accent text-bg' :
            s === currentStep ? 'bg-primary text-bg glow-primary' :
            'glass text-muted border border-white/10'
          }`}>
            {s < currentStep ? <CheckCircle2 className="w-4 h-4" /> : s}
          </div>
          {i < 2 && (
            <div className={`w-12 sm:w-16 h-0.5 rounded-full transition-all duration-300 ${
              s < currentStep ? 'bg-accent' : 'bg-white/10'
            }`} />
          )}
        </div>
      ))}
      <div className="ml-3 text-xs text-muted">
        Step {currentStep} of 3 — {currentStep === 1 ? 'Registration' : currentStep === 2 ? 'Checkout' : 'Verification'}
      </div>
    </div>
  );

  const inputClass = (field: string) =>
    `w-full bg-bg/50 border rounded-lg px-4 py-3 text-sm text-white placeholder-muted/50 outline-none transition-all duration-200 focus:ring-1 ${
      errors[field] ? 'border-red-500/50 focus:ring-red-500/30' : 'border-white/10 focus:ring-primary/30 focus:border-primary/30'
    }`;

  return (
    <div className="min-h-screen bg-bg">
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/3 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <Link
          to="/products/apex-karat"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Apex Karat
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 sm:p-8 neon-border"
        >
          <h1 className="text-2xl font-bold text-white mb-1">Purchase Apex Karat</h1>
          <p className="text-sm text-muted mb-6">Complete the form below to get started.</p>

          {stepIndicator(step)}

          <AnimatePresence mode="wait">
            {/* STEP 1: Registration */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                    <input
                      type="text"
                      placeholder="Juan Dela Cruz"
                      value={form.fullName}
                      onChange={e => updateField('fullName', e.target.value)}
                      className={`${inputClass('fullName')} pl-10`}
                    />
                  </div>
                  {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={e => updateField('email', e.target.value)}
                      className={`${inputClass('email')} pl-10`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                      <input
                        type="password"
                        placeholder="Min. 8 characters"
                        value={form.password}
                        onChange={e => updateField('password', e.target.value)}
                        className={`${inputClass('password')} pl-10`}
                      />
                    </div>
                    {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted mb-1.5">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                      <input
                        type="password"
                        placeholder="Re-enter password"
                        value={form.confirmPassword}
                        onChange={e => updateField('confirmPassword', e.target.value)}
                        className={`${inputClass('confirmPassword')} pl-10`}
                      />
                    </div>
                    {errors.confirmPassword && <p className="text-xs text-red-400 mt-1">{errors.confirmPassword}</p>}
                  </div>
                </div>

                {/* Trading Accounts */}
                <div>
                  <label className="block text-xs font-medium text-muted mb-1.5">Trading Accounts</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: 'tradingAccount1', label: 'Account #1', required: true },
                      { key: 'tradingAccount2', label: 'Account #2', required: false },
                      { key: 'tradingAccount3', label: 'Account #3', required: false },
                      { key: 'tradingAccount4', label: 'Account #4', required: false },
                    ].map(acc => (
                      <div key={acc.key}>
                        <div className="relative">
                          <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/50" />
                          <input
                            type="text"
                            placeholder={acc.label + (acc.required ? ' *' : '')}
                            value={(form as Record<string, string>)[acc.key]}
                            onChange={e => updateField(acc.key, e.target.value.replace(/\D/g, ''))}
                            className={`${inputClass(acc.key)} pl-10`}
                          />
                        </div>
                        {errors[acc.key] && <p className="text-xs text-red-400 mt-1">{errors[acc.key]}</p>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Agreements */}
                <div className="space-y-3 pt-2">
                  {[
                    { key: 'agreeRisk', label: 'Trading involves risk.', sub: 'I understand the inherent risks of trading.' },
                    { key: 'agreeNoRefund', label: 'No refunds.', sub: 'All sales are final. No refunds will be issued.' },
                    { key: 'agreeTerms', label: 'I accept the terms.', sub: 'I have read and agree to the terms and conditions.' },
                  ].map(agreement => (
                    <label
                      key={agreement.key}
                      className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        (form as Record<string, boolean>)[agreement.key]
                          ? 'border-primary/30 bg-primary/5'
                          : errors[agreement.key]
                            ? 'border-red-500/30 bg-red-500/5'
                            : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={(form as Record<string, boolean>)[agreement.key]}
                        onChange={e => updateField(agreement.key, e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded border-white/20 bg-bg text-primary focus:ring-primary/30"
                      />
                      <div>
                        <span className="text-sm font-medium text-white">{agreement.label}</span>
                        <p className="text-xs text-muted mt-0.5">{agreement.sub}</p>
                      </div>
                    </label>
                  ))}
                </div>

                <button
                  onClick={() => {
                    if (validateStep1()) setStep(2);
                  }}
                  className="w-full mt-4 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-bg bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                >
                  Proceed to Checkout
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {/* STEP 2: Checkout */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Product Info */}
                <div className="glass rounded-xl p-5 neon-border">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">Apex Karat</h3>
                      <p className="text-xs text-muted">Fully Automated Gold Trading EA</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold gradient-text">₱4,500</div>
                      <div className="text-[10px] text-muted">One-time payment</div>
                    </div>
                  </div>
                </div>

                {/* QR Code Placeholder */}
                <div className="text-center">
                  <h3 className="text-sm font-semibold text-white mb-3">Scan to Pay</h3>
                  <div className="inline-flex flex-col items-center glass rounded-xl p-6 neon-border">
                    <div className="w-48 h-48 bg-surface rounded-lg flex items-center justify-center border-2 border-dashed border-white/10 relative">
                      <QrCode className="w-16 h-16 text-muted/30" />
                      <span className="absolute bottom-2 text-[9px] text-muted/40">QR Placeholder</span>
                    </div>
                    <p className="text-xs text-muted mt-3">Scan QR code to make payment</p>
                  </div>
                </div>

                {/* Upload Payment Proof */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2">Upload Payment Proof</h3>
                  <p className="text-xs text-muted mb-3">Accepted: JPG, JPEG, PNG, WEBP, PDF (max 10MB)</p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                    onChange={handleFileSelect}
                    className="hidden"
                  />

                  {!paymentFile ? (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className={`w-full p-6 border-2 border-dashed rounded-xl text-center transition-all duration-200 hover:border-primary/30 hover:bg-primary/5 ${
                        errors.paymentProof ? 'border-red-500/30' : 'border-white/10'
                      }`}
                    >
                      <Upload className="w-8 h-8 text-muted/40 mx-auto mb-2" />
                      <p className="text-sm text-muted">Click to upload payment proof</p>
                      <p className="text-xs text-muted/50 mt-1">JPG, PNG, WEBP, or PDF</p>
                    </button>
                  ) : (
                    <div className="glass rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        {paymentPreview ? (
                          <img
                            src={paymentPreview}
                            alt="Payment proof preview"
                            className="w-12 h-12 rounded-lg object-cover border border-white/10"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                            <FileText className="w-6 h-6 text-primary" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{paymentFile.name}</p>
                          <p className="text-xs text-muted">{(paymentFile.size / 1024).toFixed(1)} KB</p>
                        </div>
                        <button
                          onClick={() => {
                            setPaymentFile(null);
                            setPaymentPreview(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="text-xs text-red-400 hover:text-red-300 transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                  {errors.paymentProof && <p className="text-xs text-red-400 mt-1">{errors.paymentProof}</p>}
                </div>

                {submitError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                    <p className="text-xs text-red-400">{submitError}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 px-6 py-3.5 text-sm font-semibold text-white glass border border-white/10 rounded-xl hover-glow transition-all duration-300"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmitPurchase}
                    disabled={isSubmitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-bg bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4" />
                        Submit Payment
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Verification */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="text-center space-y-6"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-accent" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Payment Submitted Successfully</h2>
                  <p className="text-muted text-sm leading-relaxed">
                    Your payment is currently under review.<br />
                    Please allow up to 24 hours.
                  </p>
                </div>

                <div className="glass rounded-xl p-5 text-left">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-yellow-500" />
                    <div>
                      <span className="text-sm font-semibold text-yellow-500">PENDING VERIFICATION</span>
                      <p className="text-xs text-muted mt-0.5">Your purchase requires manual approval by MarkDev</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Product</span>
                      <span className="text-white font-medium">Apex Karat</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Amount</span>
                      <span className="text-accent font-medium">₱4,500</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Name</span>
                      <span className="text-white">{form.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Email</span>
                      <span className="text-white">{form.email}</span>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-4 border border-yellow-500/20">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-muted leading-relaxed text-left">
                      The full EA will NOT be provided automatically. All purchases require manual review
                      and approval by MarkDev. We will reach out to you via email once your purchase has been verified.
                    </p>
                  </div>
                </div>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-semibold text-bg bg-gradient-to-r from-primary to-accent rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                >
                  Return Home
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
