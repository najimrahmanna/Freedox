import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserPersona } from '../types';
import {
  X,
  UserCheck,
  ShieldCheck,
  GraduationCap,
  Lock,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Eye,
  EyeOff
} from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const { currentPersona, personas, switchPersona } = useApp();

  const [activeTab, setActiveTab] = useState<'student' | 'faculty'>('student');
  const [selectedPersonaId, setSelectedPersonaId] = useState<string | null>(null);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const studentPersonas = personas.filter(p => p.role === 'student');
  const facultyPersonas = personas.filter(p => p.role === 'faculty');

  const selectedTargetPersona = personas.find(p => p.id === selectedPersonaId);

  const handlePersonaClick = (personaId: string) => {
    setSelectedPersonaId(personaId);
    setPasswordInput('');
    setErrorMessage(null);
  };

  const handleConfirmSwitch = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedTargetPersona) {
      setErrorMessage('Please select an account profile to switch into');
      return;
    }

    if (!passwordInput.trim()) {
      setErrorMessage(`Please enter password for ${selectedTargetPersona.username}`);
      return;
    }

    // Strict Password Validation Rule for Profile Switching
    if (passwordInput.trim() !== selectedTargetPersona.password) {
      setErrorMessage(`Incorrect password for ${selectedTargetPersona.username}. Password required to switch profiles.`);
      return;
    }

    // Password verified! Switch persona successfully
    switchPersona(selectedTargetPersona.id);
    setSelectedPersonaId(null);
    setPasswordInput('');
    setErrorMessage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl border border-[#EBEBE6] shadow-2xl max-w-lg w-full overflow-hidden font-sans">
        
        {/* Header */}
        <div className="p-6 bg-[#FAFAF8] border-b border-[#EBEBE6] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-bold">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1A1A1A]">Switch Profile Account</h2>
              <p className="text-xs text-[#5F5F5F]">Password required to switch into another profile</p>
            </div>
          </div>

          <button
            onClick={() => { setSelectedPersonaId(null); setPasswordInput(''); setErrorMessage(null); onClose(); }}
            className="p-2 text-[#8E8E8E] hover:text-[#1A1A1A] rounded-full hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          
          {/* Active Profile Info */}
          <div className="p-3.5 rounded-2xl bg-[#FAFAF8] border border-[#EBEBE6] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={currentPersona.avatar} alt={currentPersona.name} className="w-8 h-8 rounded-full object-cover border border-[#1A1A1A]" />
              <div>
                <span className="text-[10px] font-mono text-[#8E8E8E] uppercase block font-bold">Currently Active:</span>
                <span className="text-xs font-bold text-[#1A1A1A]">{currentPersona.name} ({currentPersona.username})</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#1A1A1A] text-white text-[10px] font-mono font-bold capitalize">
              {currentPersona.role}
            </span>
          </div>

          {/* Role Filter Tabs */}
          <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-[#FAFAF8] border border-[#EBEBE6]">
            <button
              onClick={() => { setActiveTab('student'); setSelectedPersonaId(null); setErrorMessage(null); }}
              className={`py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'student'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Student Accounts</span>
            </button>

            <button
              onClick={() => { setActiveTab('faculty'); setSelectedPersonaId(null); setErrorMessage(null); }}
              className={`py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                activeTab === 'faculty'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Faculty Admin Accounts</span>
            </button>
          </div>

          {/* Select Persona Accounts Grid */}
          <div className="space-y-2">
            <label className="block text-[10px] font-mono font-bold text-[#8E8E8E] uppercase tracking-wider">
              Select Profile to Switch:
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
              {(activeTab === 'student' ? studentPersonas : facultyPersonas).map(p => {
                const isSelected = selectedPersonaId === p.id;
                const isCurrent = currentPersona.id === p.id;

                return (
                  <div
                    key={p.id}
                    onClick={() => handlePersonaClick(p.id)}
                    className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-md'
                        : isCurrent
                        ? 'bg-emerald-50 border-emerald-300 text-[#1A1A1A]'
                        : 'bg-[#FAFAF8] border-[#EBEBE6] text-[#5F5F5F] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-full object-cover border border-[#EBEBE6]" />
                      <div className="truncate text-left">
                        <div className={`text-xs font-bold truncate ${isSelected ? 'text-white' : 'text-[#1A1A1A]'}`}>{p.username}</div>
                        <div className={`text-[10px] truncate ${isSelected ? 'text-white/70' : 'text-[#8E8E8E]'}`}>{p.title.split('—')[0]}</div>
                      </div>
                    </div>

                    {isCurrent && (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                        Active
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Password Prompt Form for Selected Target Profile */}
          {selectedTargetPersona && (
            <form onSubmit={handleConfirmSwitch} className="pt-3 border-t border-[#EBEBE6] space-y-3 animate-in fade-in duration-150">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-[#1A1A1A]">
                  Enter Password for <span className="underline">{selectedTargetPersona.username}</span>:
                </label>
                
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={passwordInput}
                    onChange={e => { setPasswordInput(e.target.value); setErrorMessage(null); }}
                    className="w-full antigravity-pill-input px-5 py-3 text-xs text-[#1A1A1A] placeholder:text-[#8E8E8E] pr-10"
                    placeholder={`Enter password (e.g. ${selectedTargetPersona.password})`}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-[#8E8E8E] hover:text-[#1A1A1A]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p className="text-xs text-rose-600 font-medium flex items-center space-x-1">
                  <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full btn-antigravity-primary py-3 text-xs flex items-center justify-center space-x-2 shadow-md"
              >
                <span>Authenticate & Switch Profile</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
