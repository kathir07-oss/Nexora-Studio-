import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, CheckCircle2, MessageSquare, Briefcase, IndianRupee, AlertCircle } from 'lucide-react';
import { submitLead } from '../lib/supabase';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
  initialBudget?: string;
}

export default function ContactModal({ isOpen, onClose, initialService = '', initialBudget = '' }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialService || 'Website Design & Development',
    budget: initialBudget || '₹5,999 - Business Plan',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Sync initial props if they change
  React.useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        service: initialService || prev.service,
        budget: initialBudget || prev.budget
      }));
    }
  }, [isOpen, initialService, initialBudget]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setSubmitError('');

    submitLead({
      name: formData.name,
      email: formData.email,
      service: formData.service,
      budget: formData.budget,
      message: formData.message
    })
      .then(() => {
        setIsSubmitting(false);
        setIsSuccess(true);

        // Also open a pre-filled email as a direct heads-up, in addition to
        // the lead now being saved permanently in the database.
        const subject = encodeURIComponent(`New Project Inquiry: ${formData.service} - ${formData.name}`);
        const body = encodeURIComponent(
          `Hi Nexora Studio,\n\n` +
          `I would like to start a project with you. Here are my details:\n\n` +
          `• Name: ${formData.name}\n` +
          `• Email: ${formData.email}\n` +
          `• Service Required: ${formData.service}\n` +
          `• Estimated Budget: ${formData.budget}\n\n` +
          `Project Details:\n` +
          `${formData.message || 'No additional details provided.'}\n\n` +
          `Looking forward to hearing from you!`
        );
        window.location.href = `mailto:nexorastudio.help@gmail.com?subject=${subject}&body=${body}`;
      })
      .catch((err) => {
        console.error('Failed to submit lead:', err);
        setIsSubmitting(false);
        setSubmitError("Something went wrong saving your inquiry. Please try again, or email us directly.");
      });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      service: 'Website Design & Development',
      budget: '₹5,999 - Business Plan',
      message: ''
    });
    setIsSuccess(false);
    setSubmitError('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            id="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
          />

          {/* Modal Container */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10 z-50">
            <motion.div
              id="contact-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-lg bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-display font-medium text-gray-900">Start Your Project</h2>
                  <p className="text-xs text-gray-500 mt-1">Let's craft something remarkable together.</p>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-6 py-6">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center px-4"
                  >
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 mb-6">
                      <CheckCircle2 className="w-8 h-8 text-black" />
                    </div>
                    <h3 className="text-2xl font-display font-medium text-gray-900">Project Request Received</h3>
                    <p className="text-sm text-gray-500 mt-3 max-w-xs">
                      Thank you, <span className="font-medium text-black">{formData.name}</span>! Our lead architect will analyze your scope and get in touch within 24 hours.
                    </p>
                    <div className="w-full bg-gray-50 border border-gray-100 rounded-2xl p-4 mt-8 text-left text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Service Required:</span>
                        <span className="font-medium text-gray-900">{formData.service}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Budget Tier:</span>
                        <span className="font-medium text-gray-900">{formData.budget}</span>
                      </div>
                    </div>
                    <button
                      id="reset-form-btn"
                      onClick={() => {
                        resetForm();
                        onClose();
                      }}
                      className="mt-8 px-6 py-3 bg-black text-white rounded-full text-xs font-medium tracking-wide hover:bg-gray-800 transition-all shadow-md active:scale-95"
                    >
                      Return to Website
                    </button>
                  </motion.div>
                ) : (
                  <form id="project-form" onSubmit={handleSubmit} className="space-y-6">
                    {/* Progress Guide */}
                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex items-start gap-3">
                      <MessageSquare className="w-4 h-4 text-black mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-semibold text-gray-900">Premium Partnership Promise</h4>
                        <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                          We do not outsource. Every pixel and line of code is produced directly in-house, backed by strict Service Level Agreements (SLAs).
                        </p>
                      </div>
                    </div>

                    {/* Service selection */}
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-900 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" /> What can we build for you?
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {[
                          'Website Design (UI/UX Only)',
                          'Website Development (Next.js/React)',
                          'Website Design & Development'
                        ].map((srv) => (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => setFormData({ ...formData, service: srv })}
                            className={`px-4 py-3 border text-left text-xs rounded-xl transition-all flex items-center justify-between ${
                              formData.service === srv
                                ? 'border-black bg-gray-50 text-black font-medium'
                                : 'border-gray-200 text-gray-500 hover:border-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            <span>{srv}</span>
                            {formData.service === srv && (
                              <div className="w-2 h-2 rounded-full bg-black" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Budget selection */}
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-900 flex items-center gap-1.5">
                        <IndianRupee className="w-3.5 h-3.5" /> Select your estimated budget
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          '₹2,999 - Starter Plan',
                          '₹5,999 - Business Plan',
                          '₹10,000+ - Custom Scope',
                          'Not sure / Let\'s discuss'
                        ].map((bud) => (
                          <button
                            key={bud}
                            type="button"
                            onClick={() => setFormData({ ...formData, budget: bud })}
                            className={`px-3 py-3 border text-left text-xs rounded-xl transition-all ${
                              formData.budget === bud
                                ? 'border-black bg-gray-50 text-black font-medium'
                                : 'border-gray-200 text-gray-500 hover:border-gray-400'
                            }`}
                          >
                            {bud}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Contact details */}
                    <div className="space-y-4 pt-2">
                      <div className="space-y-1.5">
                        <label htmlFor="client-name" className="text-xs font-medium text-gray-900">
                          Your Full Name
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Priye a M"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:bg-white transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="client-email" className="text-xs font-medium text-gray-900">
                          Corporate Email Address
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. client@nexora.agency"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:bg-white transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="client-message" className="text-xs font-medium text-gray-900">
                          Tell us about your project <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <textarea
                          id="client-message"
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="What goals are you looking to achieve with this website?"
                          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-black focus:bg-white transition-all resize-none"
                        />
                      </div>
                    </div>

                    {submitError && (
                      <div className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-100 rounded-xl text-[11px] text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {submitError}
                      </div>
                    )}

                    <button
                      id="submit-proposal-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-black text-white text-xs font-medium tracking-wider rounded-xl hover:bg-gray-900 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Securing Connection...
                        </>
                      ) : (
                        <>
                          Submit Project Proposal
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Footer info */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 text-center">
                <span className="text-[10px] text-gray-400">
                  By submitting, you agree to our standard confidentiality. Non-Disclosure guaranteed.
                </span>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
