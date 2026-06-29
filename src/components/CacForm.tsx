import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StudentResponse } from '../types';
import { CustomSelect } from './CustomSelect';
import {
  PRE_ISB_INDUSTRIES,
  PRE_ISB_FUNCTIONS,
  CLUSTERS,
  TARGET_INDUSTRIES,
  TARGET_FUNCTIONS
} from '../data/formOptions';

interface CacFormProps {
  studentName: string;
  studentEmail: string;
  onSubmit: (response: StudentResponse) => Promise<void>;
  onBackToSignIn: () => void;
  isSubmitting: boolean;
}

const initialFormState = {
  preIsbIndustry: '',
  preIsbIndustryOther: '',
  preIsbFunction: '',
  preIsbFunctionOther: '',
  p1Cluster: '',
  p1Industry: '',
  p1Function: '',
  p1FunctionOther: '',
  p2Cluster: '',
  p2Industry: '',
  p2Function: '',
  p2FunctionOther: '',
  p3Cluster: '',
  p3Industry: '',
  p3Function: '',
  p3FunctionOther: '',
};

export const CacForm: React.FC<CacFormProps> = ({
  studentName,
  studentEmail,
  onSubmit,
  onBackToSignIn,
  isSubmitting
}) => {
  const [formData, setFormData] = useState(initialFormState);

  // Helper validation states
  const isFieldValid = (value: string, isOther: boolean, otherValue: string): boolean => {
    if (!value) return false;
    if (isOther) {
      return otherValue.trim().length > 0 && otherValue.trim().length <= 100;
    }
    return true;
  };

  const isQ1Valid = isFieldValid(formData.preIsbIndustry, formData.preIsbIndustry === 'Other', formData.preIsbIndustryOther);
  const isQ2Valid = isQ1Valid && isFieldValid(formData.preIsbFunction, formData.preIsbFunction === 'Other', formData.preIsbFunctionOther);
  const isQ3Valid = isQ2Valid && !!formData.p1Cluster;
  const isQ4Valid = isQ3Valid && !!formData.p1Industry;
  const isQ5Valid = isQ4Valid && isFieldValid(formData.p1Function, formData.p1Function === 'Other', formData.p1FunctionOther);
  
  const isQ6Valid = isQ5Valid && !!formData.p2Cluster;
  const isQ7Valid = isQ6Valid && !!formData.p2Industry;
  const isQ7bValid = isQ7Valid && isFieldValid(formData.p2Function, formData.p2Function === 'Other', formData.p2FunctionOther);

  // Auto calculate Q8 (P3 Cluster) when P1 and P2 are valid
  const p3ClusterComputed = CLUSTERS.find(
    c => c !== formData.p1Cluster && c !== formData.p2Cluster
  ) || '';

  useEffect(() => {
    if (isQ7bValid && p3ClusterComputed && formData.p3Cluster !== p3ClusterComputed) {
      setFormData(prev => ({ ...prev, p3Cluster: p3ClusterComputed }));
    }
  }, [isQ7bValid, p3ClusterComputed, formData.p3Cluster]);

  const isQ8Valid = isQ7bValid && !!formData.p3Cluster;
  const isQ9Valid = isQ8Valid && !!formData.p3Industry;
  const isQ11Valid = isQ9Valid && isFieldValid(formData.p3Function, formData.p3Function === 'Other', formData.p3FunctionOther);

  // Options for dropdowns
  const q2Options = PRE_ISB_FUNCTIONS[formData.preIsbIndustry] || ['Other'];
  const q4Options = TARGET_INDUSTRIES[formData.p1Cluster] || [];
  const q5Options = TARGET_FUNCTIONS[formData.p1Industry] || ['Other'];
  const q6Options = CLUSTERS.filter(c => c !== formData.p1Cluster);
  const q7Options = TARGET_INDUSTRIES[formData.p2Cluster] || [];
  const q7bOptions = TARGET_FUNCTIONS[formData.p2Industry] || ['Other'];
  const q9Options = TARGET_INDUSTRIES[formData.p3Cluster] || [];
  const q9bOptions = TARGET_FUNCTIONS[formData.p3Industry] || ['Other'];

  // Handle resets when parent choices shift
  const handleQ1Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      preIsbIndustry: val,
      preIsbIndustryOther: '',
      preIsbFunction: '',
      preIsbFunctionOther: ''
    }));
  };

  const handleQ2Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      preIsbFunction: val,
      preIsbFunctionOther: ''
    }));
  };

  const handleQ3Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p1Cluster: val,
      p1Industry: '',
      p1Function: '',
      p1FunctionOther: '',
      p2Cluster: '',
      p2Industry: '',
      p2Function: '',
      p2FunctionOther: '',
      p3Cluster: '',
      p3Industry: '',
      p3Function: '',
      p3FunctionOther: ''
    }));
  };

  const handleQ4Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p1Industry: val,
      p1Function: '',
      p1FunctionOther: ''
    }));
  };

  const handleQ5Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p1Function: val,
      p1FunctionOther: ''
    }));
  };

  const handleQ6Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p2Cluster: val,
      p2Industry: '',
      p2Function: '',
      p2FunctionOther: '',
      p3Cluster: '',
      p3Industry: '',
      p3Function: '',
      p3FunctionOther: ''
    }));
  };

  const handleQ7Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p2Industry: val,
      p2Function: '',
      p2FunctionOther: ''
    }));
  };

  const handleQ7bChange = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p2Function: val,
      p2FunctionOther: ''
    }));
  };

  const handleQ9Change = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p3Industry: val,
      p3Function: '',
      p3FunctionOther: ''
    }));
  };

  const handleQ9bChange = (val: string) => {
    setFormData(prev => ({
      ...prev,
      p3Function: val,
      p3FunctionOther: ''
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isQ11Valid) return;

    const fullResponse: StudentResponse = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      name: studentName,
      email: studentEmail,
      preIsbIndustry: formData.preIsbIndustry,
      preIsbIndustryOther: formData.preIsbIndustry === 'Other' ? formData.preIsbIndustryOther : undefined,
      preIsbFunction: formData.preIsbFunction,
      preIsbFunctionOther: formData.preIsbFunction === 'Other' ? formData.preIsbFunctionOther : undefined,
      p1Cluster: formData.p1Cluster,
      p1Industry: formData.p1Industry,
      p1Function: formData.p1Function,
      p1FunctionOther: formData.p1Function === 'Other' ? formData.p1FunctionOther : undefined,
      p2Cluster: formData.p2Cluster,
      p2Industry: formData.p2Industry,
      p2Function: formData.p2Function,
      p2FunctionOther: formData.p2Function === 'Other' ? formData.p2FunctionOther : undefined,
      p3Cluster: formData.p3Cluster,
      p3Industry: formData.p3Industry,
      p3Function: formData.p3Function,
      p3FunctionOther: formData.p3Function === 'Other' ? formData.p3FunctionOther : undefined
    };

    await onSubmit(fullResponse);
  };

  // Helper layout for rendering "Other" input field
  const renderOtherInput = (
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    placeholder = 'Please specify (Max 100 characters)'
  ) => {
    const charsLeft = 100 - value.length;
    return (
      <div className="mt-3">
        <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
          Please specify (Max 100 characters)
        </label>
        <div className="relative">
          <input
            type="text"
            required
            maxLength={100}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-white border border-slate-200 rounded-lg py-2.5 px-3.5 text-sm text-slate-800 focus:outline-none focus:border-slate-400 transition-all font-medium"
          />
          <span className={`absolute right-3 top-3 text-[10px] font-medium ${charsLeft < 10 ? 'text-red-500' : 'text-slate-400'}`}>
            {charsLeft}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-6">
      {/* Back button */}
      <button
        onClick={onBackToSignIn}
        className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors font-medium mb-6 cursor-pointer"
      >
        <span>←</span> Back to sign in
      </button>

      {/* Header section */}
      <div className="mb-6">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
          SIGNED IN AS {studentEmail.toUpperCase()}
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
          CAC Buddy Matching Form
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Tell us about your background and the roles you're targeting. Fields appear as you progress.
        </p>
      </div>

      {/* Main card */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6">
        
        {/* Q1: Pre-ISB Industry */}
        <div className="space-y-2">
          <CustomSelect
            id="q1-pre-isb-industry"
            label="Q1 What was your primary industry before ISB?"
            options={PRE_ISB_INDUSTRIES}
            value={formData.preIsbIndustry}
            onChange={handleQ1Change}
            placeholder="Select an industry..."
          />
          {formData.preIsbIndustry === 'Other' && (
            renderOtherInput(
              formData.preIsbIndustryOther,
              (e) => setFormData(prev => ({ ...prev, preIsbIndustryOther: e.target.value })),
              'Type your industry here...'
            )
          )}
        </div>

        {/* Q2: Pre-ISB Function */}
        {isQ1Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q2-pre-isb-function"
              label="Q2 What was your primary function/role before ISB?"
              options={q2Options}
              value={formData.preIsbFunction}
              onChange={handleQ2Change}
              placeholder="Select a function/role..."
            />
            {formData.preIsbFunction === 'Other' && (
              renderOtherInput(
                formData.preIsbFunctionOther,
                (e) => setFormData(prev => ({ ...prev, preIsbFunctionOther: e.target.value })),
                'Type your function/role here...'
              )
            )}
          </div>
        )}

        {/* Q3: Priority 1 Cluster */}
        {isQ2Valid && (
          <div className="space-y-3 pt-2 border-t border-slate-50">
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide">
              Q3 Which placement cluster is your Priority 1 (P1)?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {CLUSTERS.map((cluster) => {
                const isSelected = formData.p1Cluster === cluster;
                return (
                  <button
                    key={cluster}
                    type="button"
                    onClick={() => handleQ3Change(cluster)}
                    className={`w-full bg-white border ${
                      isSelected ? 'border-slate-800 ring-1 ring-slate-800' : 'border-slate-200'
                    } rounded-xl py-3 px-4 flex items-center justify-between text-sm cursor-pointer transition-all duration-150`}
                  >
                    <span className="text-slate-800 font-semibold">{cluster}</span>
                    <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-slate-800' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Q4: P1 Target Industry */}
        {isQ3Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q4-p1-industry"
              label="Q4 Which industry are you targeting as your P1?"
              options={q4Options}
              value={formData.p1Industry}
              onChange={handleQ4Change}
              placeholder="Select target industry..."
            />
          </div>
        )}

        {/* Q5: P1 Target Function */}
        {isQ4Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q5-p1-function"
              label="Q5 Which function are you targeting within your P1 industry?"
              options={q5Options}
              value={formData.p1Function}
              onChange={handleQ5Change}
              placeholder="Select target function..."
            />
            {formData.p1Function === 'Other' && (
              renderOtherInput(
                formData.p1FunctionOther,
                (e) => setFormData(prev => ({ ...prev, p1FunctionOther: e.target.value })),
                'Type your target function here...'
              )
            )}
          </div>
        )}

        {/* Q6: Priority 2 Cluster */}
        {isQ5Valid && (
          <div className="space-y-3 pt-2 border-t border-slate-50">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                Q6 Which placement cluster is your Priority 2 (P2)?
              </label>
              <p className="text-xs text-slate-500 font-medium">
                P1 is {formData.p1Cluster.split(' ')[1] || formData.p1Cluster}, so P2 must be different.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q6Options.map((cluster) => {
                const isSelected = formData.p2Cluster === cluster;
                return (
                  <button
                    key={cluster}
                    type="button"
                    onClick={() => handleQ6Change(cluster)}
                    className={`w-full bg-white border ${
                      isSelected ? 'border-slate-800 ring-1 ring-slate-800' : 'border-slate-200'
                    } rounded-xl py-3 px-4 flex items-center justify-between text-sm cursor-pointer transition-all duration-150`}
                  >
                    <span className="text-slate-800 font-semibold">{cluster}</span>
                    <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-slate-800' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Q7: P2 Target Industry */}
        {isQ6Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q7-p2-industry"
              label="Q7 Which industry are you targeting as your P2?"
              options={q7Options}
              value={formData.p2Industry}
              onChange={handleQ7Change}
              placeholder="Select target industry..."
            />
          </div>
        )}

        {/* Q8: P2 Target Function */}
        {isQ7Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q8-p2-function"
              label="Q8 Which function are you targeting within your P2 industry?"
              options={q7bOptions}
              value={formData.p2Function}
              onChange={handleQ7bChange}
              placeholder="Select target function..."
            />
            {formData.p2Function === 'Other' && (
              renderOtherInput(
                formData.p2FunctionOther,
                (e) => setFormData(prev => ({ ...prev, p2FunctionOther: e.target.value })),
                'Type your target function here...'
              )
            )}
          </div>
        )}

        {/* Q9: Priority 3 Cluster */}
        {isQ7bValid && (
          <div className="space-y-3 pt-2 border-t border-slate-50">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1">
                Q9 Your Priority 3 (P3) cluster
              </label>
              <p className="text-xs text-slate-500 font-medium">
                Automatically set to the remaining cluster.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 opacity-90">
              {CLUSTERS.map((cluster) => {
                const isSelected = formData.p3Cluster === cluster;
                return (
                  <div
                    key={cluster}
                    className={`w-full bg-slate-50/50 border ${
                      isSelected ? 'border-slate-800 bg-slate-50 ring-1 ring-slate-800' : 'border-slate-200 opacity-40'
                    } rounded-xl py-3 px-4 flex items-center justify-between text-sm`}
                  >
                    <span className="text-slate-800 font-semibold">{cluster}</span>
                    <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-slate-800' : 'border-slate-300'
                    }`}>
                      {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-slate-800" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Q10: P3 Target Industry */}
        {isQ8Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q10-p3-industry"
              label="Q10 Which industry are you targeting as your P3?"
              options={q9Options}
              value={formData.p3Industry}
              onChange={handleQ9Change}
              placeholder="Select target industry..."
            />
          </div>
        )}

        {/* Q11: P3 Target Function */}
        {isQ9Valid && (
          <div className="space-y-2 pt-2 border-t border-slate-50">
            <CustomSelect
              id="q11-p3-function"
              label="Q11 Which function are you targeting within your P3 industry?"
              options={q9bOptions}
              value={formData.p3Function}
              onChange={handleQ9bChange}
              placeholder="Select target function..."
            />
            {formData.p3Function === 'Other' && (
              renderOtherInput(
                formData.p3FunctionOther,
                (e) => setFormData(prev => ({ ...prev, p3FunctionOther: e.target.value })),
                'Type your target function here...'
              )
            )}
          </div>
        )}

        {/* Submit button at the very bottom */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={!isQ11Valid || isSubmitting}
            className="w-full bg-slate-900 hover:bg-slate-950 text-white font-semibold py-3.5 px-6 rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Submitting Form...
              </>
            ) : (
              'Submit'
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
