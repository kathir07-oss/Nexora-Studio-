import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Mail, Briefcase, IndianRupee, Layers, Lock, AlertCircle, RefreshCw } from 'lucide-react';
import { ADMIN_LEADS_FUNCTION_URL } from '../lib/supabase';

interface LeadsInboxProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdateLeadsCount: (count: number) => void;
}

interface DbLead {
  id: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Completed';
  created_at: string;
}

const SESSION_KEY = 'nexora_admin_key';

export default function LeadsInbox({ isOpen, onClose, onUpdateLeadsCount }: LeadsInboxProps) {
  const [adminKey, setAdminKey] = useState<string>(() => sessionStorage.getItem(SESSION_KEY) || '');
  const [keyInput, setKeyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [leads, setLeads] = useState<DbLead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmPurge, setShowConfirmPurge] = useState(false);

  const loadLeads = async (key: string) => {
    setIsLoading(true);
    setAuthError('');
    try {
      const res = await fetch(ADMIN_LEADS_FUNCTION_URL, {
        headers: { 'x-admin-key': key }
      });
      if (res.status === 401) {
        setAuthError('Incorrect admin key.');
        setAdminKey('');
        sessionStorage.removeItem(SESSION_KEY);
        setIsLoading(false);
        return;
      }
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setLeads(data.leads || []);
      onUpdateLeadsCount((data.leads || []).length);
      sessionStorage.setItem(SESSION_KEY, key);
      setAdminKey(key);
    } catch (err) {
      console.error('Failed to load leads:', err);
      setAuthError('Could not reach the leads server. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && adminKey) {
      loadLeads(adminKey);
    }
  }, [isOpen]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyInput) return;
    loadLeads(keyInput);
  };

  const handleStatusChange = async (id: string, newStatus: 'Pending' | 'Contacted' | 'Completed') => {
    const previous = leads;
    setLeads(prev => prev.map(l => (l.id === id ? { ...l, status: newStatus } : l)));

    try {
      const res = await fetch(`${ADMIN_LEADS_FUNCTION_URL}?id=${id}`, {
        method: 'PATCH',
        headers: { 'x-admin-key': adminKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error('Update failed');

      const lead = previous.find(l => l.id === id);
      if (lead) {
        let subject = '';
        let body = '';
        if (newStatus === 'Contacted') {
          subject = `Regarding your inquiry for ${lead.service} - Nexora Studio`;
          body = `Hi ${lead.name},\n\nThank you for your interest in Nexora Studio! I received your inquiry for the "${lead.service}" project (budget range: ${lead.budget}).\n\nI would love to learn more about your goals and discuss how we can bring this project to life. Are you available for a brief 10-minute discovery call sometime this week?\n\nBest regards,\nNexora Studio Team`;
        } else if (newStatus === 'Completed') {
          subject = `Project Completed: ${lead.service} - Nexora Studio`;
          body = `Hi ${lead.name},\n\nWe have successfully marked your project "${lead.service}" as completed on our CRM.\n\nIt was an absolute pleasure working with you. If you need any post-launch support or future updates, feel free to reach out anytime.\n\nBest regards,\nNexora Studio Team`;
        } else {
          subject = `Follow-up on your project: ${lead.service}`;
          body = `Hi ${lead.name},\n\nThis is a quick update regarding your project inquiry for "${lead.service}". Our team is currently reviewing your requirements and will reach out to you shortly.\n\nBest regards,\nNexora Studio Team`;
        }
        window.location.href = `mailto:${lead.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
      setLeads(previous);
    }
  };

  const handleDeleteLead = async (id: string) => {
    const previous = leads;
    setLeads(prev => prev.filter(l => l.id !== id));
    try {
      const res = await fetch(`${ADMIN_LEADS_FUNCTION_URL}?id=${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey }
      });
      if (!res.ok) throw new Error('Delete failed');
      onUpdateLeadsCount(previous.length - 1);
    } catch (err) {
      console.error('Failed to delete lead:', err);
      setLeads(previous);
    }
  };

  const handleClearAll = () => setShowConfirmPurge(true);

  const confirmPurgeLeads = async () => {
    const previous = leads;
    setLeads([]);
    setShowConfirmPurge(false);
    try {
      const res = await fetch(`${ADMIN_LEADS_FUNCTION_URL}?all=true`, {
        method: 'DELETE',
        headers: { 'x-admin-key': adminKey }
      });
      if (!res.ok) throw new Error('Clear failed');
      onUpdateLeadsCount(0);
    } catch (err) {
      console.error('Failed to clear leads:', err);
      setLeads(previous);
    }
  };

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
          />

          {/* CRM Board Drawer */}
          <div className="fixed inset-y-0 left-0 max-w-full flex pr-10 z-50">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="w-screen max-w-2xl bg-white shadow-2xl flex flex-col justify-between border-r border-gray-100"
            >
              {/* Header */}
              <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-black flex items-center justify-center">
                    <Layers className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-display font-bold text-gray-900">Leads CRM Workspace</h2>
                    <p className="text-[10px] text-gray-500 mt-0.5">Live inquiries stored in the Nexora Studio database.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {adminKey && leads.length > 0 && (
                    <>
                      {showConfirmPurge ? (
                        <div className="flex items-center gap-1 bg-red-50 border border-red-100 p-1 rounded-lg">
                          <span className="text-[9px] text-red-700 font-medium px-1">Purge all?</span>
                          <button
                            onClick={confirmPurgeLeads}
                            className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-[9px] font-bold cursor-pointer transition-colors"
                          >
                            Yes
                          </button>
                          <button
                            onClick={() => setShowConfirmPurge(false)}
                            className="px-2 py-1 bg-white border border-gray-200 hover:border-gray-300 rounded text-[9px] text-gray-500 hover:text-black cursor-pointer transition-all"
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={handleClearAll}
                          className="px-3 py-1.5 border border-red-200 hover:bg-red-50 text-red-600 rounded-lg text-[10px] font-semibold transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Clear Inbox
                        </button>
                      )}
                    </>
                  )}
                  {adminKey && (
                    <button
                      onClick={() => loadLeads(adminKey)}
                      className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                      title="Refresh"
                    >
                      <RefreshCw className={`w-4 h-4 text-gray-400 hover:text-black ${isLoading ? 'animate-spin' : ''}`} />
                    </button>
                  )}
                  <button
                    onClick={onClose}
                    className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 text-gray-400 hover:text-black" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
                {!adminKey ? (
                  // Password gate
                  <form onSubmit={handleUnlock} className="h-full py-16 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-150 flex items-center justify-center mb-4">
                      <Lock className="w-5 h-5 text-gray-400" />
                    </div>
                    <h3 className="text-sm font-semibold text-gray-900">Admin access required</h3>
                    <p className="text-xs text-gray-400 mt-2 max-w-xs">
                      Enter the CRM admin key to view and manage leads. This protects your customers' contact details.
                    </p>
                    <input
                      type="password"
                      value={keyInput}
                      onChange={(e) => setKeyInput(e.target.value)}
                      placeholder="Admin key"
                      className="mt-5 w-64 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:bg-white transition-all"
                    />
                    {authError && (
                      <div className="flex items-center gap-1.5 mt-3 text-[11px] text-red-600">
                        <AlertCircle className="w-3.5 h-3.5" /> {authError}
                      </div>
                    )}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="mt-4 px-6 py-2.5 bg-black text-white text-xs font-medium rounded-xl hover:bg-gray-900 transition-all cursor-pointer"
                    >
                      {isLoading ? 'Checking...' : 'Unlock'}
                    </button>
                  </form>
                ) : (
                  <>
                    {/* Metrics */}
                    {leads.length > 0 && (
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-gray-50 border border-gray-150 rounded-xl text-center">
                          <span className="text-xl font-display font-bold block">{leads.length}</span>
                          <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider block mt-1">Total Leads</span>
                        </div>
                        <div className="p-3 bg-yellow-50/45 border border-yellow-100 rounded-xl text-center">
                          <span className="text-xl font-display font-bold text-yellow-700 block">
                            {leads.filter(l => l.status === 'Pending').length}
                          </span>
                          <span className="text-[9px] text-yellow-600 font-bold uppercase tracking-wider block mt-1">Pending</span>
                        </div>
                        <div className="p-3 bg-green-50/45 border border-green-100 rounded-xl text-center">
                          <span className="text-xl font-display font-bold text-green-700 block">
                            {leads.filter(l => l.status === 'Completed').length}
                          </span>
                          <span className="text-[9px] text-green-600 font-bold uppercase tracking-wider block mt-1">Closed</span>
                        </div>
                      </div>
                    )}

                    {/* Leads lists */}
                    {leads.length === 0 ? (
                      <div className="h-full py-20 flex flex-col items-center justify-center text-center">
                        <Layers className="w-12 h-12 text-gray-200 mb-4" />
                        <h3 className="text-sm font-semibold text-gray-900">No leads found</h3>
                        <p className="text-xs text-gray-400 mt-2 max-w-xs">
                          Submit a contact form or project inquiry on the website to see the lead captured instantly inside this workspace.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {leads.map((lead) => (
                          <div
                            key={lead.id}
                            className="p-5 border border-gray-150 rounded-2xl bg-white hover:border-gray-300 transition-all space-y-4 shadow-[0_2px_8px_rgba(0,0,0,0.01)]"
                          >
                            {/* Title Row */}
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-sm font-semibold text-gray-900">{lead.name}</h4>
                                <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-1">
                                  <Mail className="w-3 h-3 shrink-0" />
                                  <a href={`mailto:${lead.email}`} className="hover:underline hover:text-black">{lead.email}</a>
                                </div>
                              </div>
                              <span className="text-[10px] text-gray-400 font-mono mt-1 shrink-0">{formatDate(lead.created_at)}</span>
                            </div>

                            {/* Specs Row */}
                            <div className="grid grid-cols-2 gap-2 bg-gray-50 border border-gray-100 rounded-xl p-3 text-[10px] text-gray-600">
                              <div className="space-y-1">
                                <span className="text-gray-400 block font-mono">SERVICE</span>
                                <div className="flex items-center gap-1 font-semibold text-gray-900">
                                  <Briefcase className="w-3 h-3 text-black shrink-0" />
                                  <span className="truncate">{lead.service}</span>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <span className="text-gray-400 block font-mono">BUDGET RANGE</span>
                                <div className="flex items-center gap-1 font-semibold text-gray-900">
                                  <IndianRupee className="w-3 h-3 text-black shrink-0" />
                                  <span className="truncate">{lead.budget}</span>
                                </div>
                              </div>
                            </div>

                            {/* Message Detail */}
                            {lead.message && (
                              <div className="bg-gray-50/50 rounded-xl p-3 border border-gray-100">
                                <span className="text-[9px] text-gray-400 block font-mono">MESSAGE</span>
                                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed whitespace-pre-line">{lead.message}</p>
                              </div>
                            )}

                            {/* Status controllers */}
                            <div className="flex items-center justify-between pt-2 border-t border-gray-100/60">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[9px] text-gray-400 font-bold uppercase font-mono">CRM Status:</span>
                                <div className="flex gap-1">
                                  {(['Pending', 'Contacted', 'Completed'] as const).map((st) => (
                                    <button
                                      key={st}
                                      onClick={() => handleStatusChange(lead.id, st)}
                                      className={`px-2.5 py-1 rounded-full text-[9px] font-semibold transition-all cursor-pointer ${
                                        lead.status === st
                                          ? st === 'Pending'
                                            ? 'bg-yellow-100 text-yellow-800 font-bold'
                                            : st === 'Contacted'
                                              ? 'bg-blue-100 text-blue-800 font-bold'
                                              : 'bg-green-100 text-green-800 font-bold'
                                          : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                                      }`}
                                    >
                                      {st}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <button
                                onClick={() => handleDeleteLead(lead.id)}
                                className="p-1.5 text-gray-300 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                                title="Delete lead permanently"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Drawer footer info */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-center text-[10px] text-gray-400 font-mono">
                Nexora CRM · backed by Supabase
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
