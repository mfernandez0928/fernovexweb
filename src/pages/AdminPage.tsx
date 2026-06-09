import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, CheckCircle, XCircle, Eye, EyeOff, Lock, RefreshCw,
  ExternalLink, Clock, Calendar, User, Mail, CreditCard, Package
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Purchase {
  id: string;
  full_name: string;
  email: string;
  trading_account_1: string;
  trading_account_2: string | null;
  trading_account_3: string | null;
  trading_account_4: string | null;
  product: string;
  price: number;
  payment_proof_url: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

const ADMIN_PASSWORD = 'fernovex2024';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPurchase, setSelectedPurchase] = useState<Purchase | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [showImageModal, setShowImageModal] = useState(false);

  const fetchPurchases = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('purchases')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching purchases:', error);
    } else {
      setPurchases(data as Purchase[] || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchPurchases();
    }
  }, [isAuthenticated, fetchPurchases]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  const handleApprove = async (purchase: Purchase) => {
    if (!confirm(`Approve purchase for ${purchase.full_name}?`)) return;
    setActionLoading(true);
    try {
      const { error } = await supabase
        .from('purchases')
        .update({ status: 'approved' })
        .eq('id', purchase.id);

      if (error) throw error;

      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/purchase-approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: purchase.full_name,
          email: purchase.email,
          product: purchase.product,
          trading_accounts: [
            purchase.trading_account_1,
            purchase.trading_account_2,
            purchase.trading_account_3,
            purchase.trading_account_4,
          ].filter(Boolean),
        }),
      });

      await fetchPurchases();
      setSelectedPurchase(null);
    } catch (err) {
      console.error('Approval error:', err);
      alert('Failed to approve. Check console.');
    }
    setActionLoading(false);
  };

  const handleReject = async (purchase: Purchase) => {
    if (!confirm(`Reject purchase for ${purchase.full_name}?`)) return;
    setActionLoading(true);
    try {
      const { error } = await supabase
        .from('purchases')
        .update({ status: 'rejected' })
        .eq('id', purchase.id);

      if (error) throw error;
      await fetchPurchases();
      setSelectedPurchase(null);
    } catch (err) {
      console.error('Rejection error:', err);
      alert('Failed to reject. Check console.');
    }
    setActionLoading(false);
  };

  const filteredPurchases = purchases.filter((p) =>
    filter === 'all' ? true : p.status === filter
  );

  const stats = {
    total: purchases.length,
    pending: purchases.filter((p) => p.status === 'pending').length,
    approved: purchases.filter((p) => p.status === 'approved').length,
    rejected: purchases.filter((p) => p.status === 'rejected').length,
  };

  const formatPrice = (price: number) =>
    `P${(price / 100).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

  const formatDate = (date: string) =>
    new Date(date).toLocaleString('en-PH', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="absolute inset-0 grid-pattern" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-sm"
        >
          <div className="glass rounded-2xl p-8 border border-slate-500/10">
            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-6 mx-auto">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-xl font-bold text-center mb-1">Admin Panel</h1>
            <p className="text-sm text-muted text-center mb-6">Fernovex Purchase Management</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-bg/50 border border-slate-500/10 text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              {error && (
                <p className="text-xs text-red-400 text-center">{error}</p>
              )}
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-bg font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Sign In
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="absolute inset-0 grid-pattern" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Purchase Management</h1>
            <p className="text-sm text-muted mt-1">Review and approve customer purchases</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchPurchases}
              className="flex items-center gap-2 px-4 py-2 rounded-lg glass text-sm text-muted hover:text-primary transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={() => { setIsAuthenticated(false); setPassword(''); }}
              className="px-4 py-2 rounded-lg glass text-sm text-muted hover:text-red-400 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, color: 'text-primary', bg: 'bg-primary/10' },
            { label: 'Pending', value: stats.pending, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
            { label: 'Approved', value: stats.approved, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
            { label: 'Rejected', value: stats.rejected, color: 'text-red-400', bg: 'bg-red-400/10' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-4 border border-slate-500/5">
              <p className="text-xs text-muted mb-1">{stat.label}</p>
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${
                filter === f
                  ? 'bg-primary/20 text-primary border border-slate-500/30'
                  : 'glass text-muted border border-transparent hover:border-primary/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Purchases Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <RefreshCw className="w-6 h-6 text-primary animate-spin" />
          </div>
        ) : filteredPurchases.length === 0 ? (
          <div className="glass rounded-xl p-12 text-center border border-slate-500/5">
            <Package className="w-10 h-10 text-muted mx-auto mb-3" />
            <p className="text-muted">No purchases found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPurchases.map((purchase) => (
              <motion.div
                key={purchase.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`glass rounded-xl p-4 sm:p-5 border transition-all cursor-pointer hover:border-primary/20 ${
                  purchase.status === 'pending' ? 'border-yellow-500/20' :
                  purchase.status === 'approved' ? 'border-emerald-500/20' :
                  'border-red-500/20'
                }`}
                onClick={() => setSelectedPurchase(purchase)}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      purchase.status === 'pending' ? 'bg-yellow-500/10' :
                      purchase.status === 'approved' ? 'bg-emerald-500/10' :
                      'bg-red-500/10'
                    }`}>
                      {purchase.status === 'pending' ? (
                        <Clock className="w-5 h-5 text-yellow-400" />
                      ) : purchase.status === 'approved' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-sm">{purchase.full_name}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase ${
                          purchase.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                          purchase.status === 'approved' ? 'bg-emerald-500/10 text-emerald-400' :
                          'bg-red-500/10 text-red-400'
                        }`}>
                          {purchase.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 flex-wrap">
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Mail className="w-3 h-3" /> {purchase.email}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted">
                          <Calendar className="w-3 h-3" /> {formatDate(purchase.created_at)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{formatPrice(purchase.price)}</p>
                      <p className="text-[10px] text-muted">{purchase.product}</p>
                    </div>
                    <Eye className="w-4 h-4 text-muted" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPurchase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedPurchase(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto border border-slate-500/20"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold">Purchase Details</h2>
                <button
                  onClick={() => setSelectedPurchase(null)}
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-muted hover:text-primary transition-colors"
                >
                  <XCircle className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass rounded-lg p-3 border border-slate-500/5">
                    <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Customer</p>
                    <p className="text-sm font-medium flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-primary" />
                      {selectedPurchase.full_name}
                    </p>
                  </div>
                  <div className="glass rounded-lg p-3 border border-slate-500/5">
                    <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Email</p>
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-primary" />
                      {selectedPurchase.email}
                    </p>
                  </div>
                  <div className="glass rounded-lg p-3 border border-slate-500/5">
                    <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Product</p>
                    <p className="text-sm font-medium flex items-center gap-2">
                      <Package className="w-3.5 h-3.5 text-primary" />
                      {selectedPurchase.product}
                    </p>
                  </div>
                  <div className="glass rounded-lg p-3 border border-slate-500/5">
                    <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Amount</p>
                    <p className="text-sm font-medium flex items-center gap-2">
                      <CreditCard className="w-3.5 h-3.5 text-primary" />
                      {formatPrice(selectedPurchase.price)}
                    </p>
                  </div>
                </div>

                <div className="glass rounded-lg p-3 border border-slate-500/5">
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-2">Trading Accounts</p>
                  <div className="space-y-1">
                    {[selectedPurchase.trading_account_1, selectedPurchase.trading_account_2, selectedPurchase.trading_account_3, selectedPurchase.trading_account_4]
                      .filter(Boolean)
                      .map((acc, i) => (
                        <p key={i} className="text-sm font-mono text-primary">{acc}</p>
                      ))}
                  </div>
                </div>

                <div className="glass rounded-lg p-3 border border-slate-500/5">
                  <p className="text-[10px] text-muted uppercase tracking-wider mb-2">Payment Proof</p>
                  <div
                    className="relative rounded-lg overflow-hidden cursor-pointer group"
                    onClick={() => setShowImageModal(true)}
                  >
                    {selectedPurchase.payment_proof_url.toLowerCase().endsWith('.pdf') ? (
                      <a
                        href={selectedPurchase.payment_proof_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 py-6 px-4 text-sm text-primary hover:underline"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open PDF in new tab
                      </a>
                    ) : (
                      <>
                        <img
                          src={selectedPurchase.payment_proof_url}
                          alt="Payment proof"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                          <Eye className="w-6 h-6 text-white" />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted">
                  <Calendar className="w-3.5 h-3.5" />
                  Submitted on {formatDate(selectedPurchase.created_at)}
                </div>
              </div>

              {selectedPurchase.status === 'pending' && (
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => handleReject(selectedPurchase)}
                    disabled={actionLoading}
                    className="flex-1 py-3 rounded-lg border border-slate-500/30 text-red-400 font-semibold text-sm hover:bg-red-500/10 transition-colors disabled:opacity-50"
                  >
                    {actionLoading ? 'Processing...' : 'Reject'}
                  </button>
                  <button
                    onClick={() => handleApprove(selectedPurchase)}
                    disabled={actionLoading}
                    className="flex-1 py-3 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-400 text-bg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {actionLoading ? 'Processing...' : 'Approve'}
                  </button>
                </div>
              )}

              {selectedPurchase.status !== 'pending' && (
                <div className="mt-6 p-4 rounded-lg bg-bg/50 border border-slate-500/5">
                  <div className="flex items-center gap-2">
                    {selectedPurchase.status === 'approved' ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                    <p className="text-sm font-medium">
                      This purchase has been {selectedPurchase.status}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Modal */}
      <AnimatePresence>
        {showImageModal && selectedPurchase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowImageModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-3xl w-full"
            >
              <button
                onClick={() => setShowImageModal(false)}
                className="absolute -top-10 right-0 text-muted hover:text-primary transition-colors"
              >
                <EyeOff className="w-6 h-6" />
              </button>
              <img
                src={selectedPurchase.payment_proof_url}
                alt="Payment proof full"
                className="w-full rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
