import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { validateIsbEmail } from './lib/utils';
import { checkHasSubmitted, submitResponse } from './lib/sheets';
import { StudentResponse } from './types';
import { CacForm } from './components/CacForm';
import { SuccessView } from './components/SuccessView';
import { ClosedView } from './components/ClosedView';
import { ACCEPTING_RESPONSES } from './config';

export default function App() {
  // App login/session state
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [signedIn, setSignedIn] = useState(false);
  
  // App logic state
  const [isCheckingSubmission, setIsCheckingSubmission] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);

  // Sync back button / refresh checking
  useEffect(() => {
    // Check if session exists in localStorage
    if (!ACCEPTING_RESPONSES) return; // Skip if responses are closed
    const savedEmail = localStorage.getItem('isb_cac_session_email');
    const savedName = localStorage.getItem('isb_cac_session_name');
    if (savedEmail && savedName) {
      setStudentEmail(savedEmail);
      setStudentName(savedName);
      setSignedIn(true);
      checkUserStatus(savedEmail);
    }
  }, []);

  const checkUserStatus = async (email: string) => {
    setIsCheckingSubmission(true);
    try {
      const result = await checkHasSubmitted(email);
      setHasSubmitted(result.submitted);
    } catch (err) {
      console.error(err);
    } finally {
      setIsCheckingSubmission(false);
    }
  };

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = studentName.trim();
    const trimmedEmail = studentEmail.trim().toLowerCase();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    if (!validateIsbEmail(trimmedEmail)) {
      setError('Please enter a valid ISB email format: firstName_lastName_pgp2027@isb.edu');
      return;
    }

    // Save session locally
    localStorage.setItem('isb_cac_session_email', trimmedEmail);
    localStorage.setItem('isb_cac_session_name', trimmedName);
    setSignedIn(true);

    await checkUserStatus(trimmedEmail);
  };

  const handleSignOut = () => {
    localStorage.removeItem('isb_cac_session_email');
    localStorage.removeItem('isb_cac_session_name');
    setStudentName('');
    setStudentEmail('');
    setSignedIn(false);
    setHasSubmitted(null);
    setError(null);
  };

  const handleFormSubmit = async (response: StudentResponse) => {
    setIsSubmittingForm(true);
    try {
      await submitResponse(response);
      setHasSubmitted(true);
    } catch (err: any) {
      alert(err.message || 'Failed to submit form responses');
    } finally {
      setIsSubmittingForm(false);
    }
  };

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 flex justify-center font-sans p-4 md:p-6 selection:bg-slate-100 ${
      (signedIn && ACCEPTING_RESPONSES) ? 'items-start pt-6 md:pt-12' : 'items-center'
    }`}>
      
      {!ACCEPTING_RESPONSES ? (
        /* Form Closed Screen */
        <ClosedView />
      ) : isCheckingSubmission ? (
        /* Loading State */
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
          <p className="text-xs font-semibold text-slate-500 animate-pulse">
            Loading student profile...
          </p>
        </div>
      ) : !signedIn ? (
        /* Minimal Sign In / Identity Confirmation */
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[500px] bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 md:p-10 space-y-6"
        >
          {/* Header */}
          <div className="text-center space-y-1.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              ISB HYDERABAD · PGP 2027
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
              CAC Buddy Mapping
            </h2>
          </div>

          {/* Form Description / Value Prop */}
          <div className="text-left text-sm text-slate-500 leading-relaxed space-y-3.5 px-2">
            <p>Sign in with your ISB email to begin.</p>
            <p>You'll be matched with the most relevant CAC Buddy based on your background and goals.</p>
            <p>Your CAC buddy is your first call for everything placement — resume strategy, interview prep, or any other doubt.</p>
          </div>

          {/* Input form */}
          <form onSubmit={handleContinue} className="space-y-4 pt-2">
            <div>
              <label htmlFor="full-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
                Full name
              </label>
              <input
                type="text"
                id="full-name"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-slate-400 transition-all text-slate-800"
                required
              />
            </div>

            <div>
              <label htmlFor="isb-email" className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
                ISB email
              </label>
              <input
                type="email"
                id="isb-email"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                placeholder="ISB Student Email"
                className="w-full bg-white border border-slate-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-slate-400 transition-all text-slate-800"
                required
              />
            </div>

            {error && (
              <div className="text-xs font-medium text-red-500 bg-red-50 border border-red-100 rounded-lg p-3 leading-relaxed">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#0B1320] hover:bg-slate-950 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 text-sm cursor-pointer mt-4"
            >
              Begin Matching
            </button>
          </form>
        </motion.div>
      ) : hasSubmitted ? (
        /* Successful Match View */
        <SuccessView
          email={studentEmail}
          onSignOut={handleSignOut}
        />
      ) : (
        /* Form View */
        <CacForm
          studentName={studentName}
          studentEmail={studentEmail}
          onSubmit={handleFormSubmit}
          onBackToSignIn={handleSignOut}
          isSubmitting={isSubmittingForm}
        />
      )}
    </div>
  );
}
