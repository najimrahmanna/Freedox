import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  ShieldCheck,
  Check,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  AlertCircle,
  Loader2,
  Lock,
  User,
  Building2
} from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const { personas, switchPersona, setActiveTab, mockInstitution } = useApp();

  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<'student' | 'faculty'>('student');
  const [usernameInput, setUsernameInput] = useState<string>('Thejes');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('English (United States)');
  const [matchedPersonaId, setMatchedPersonaId] = useState<string | null>(null);

  const studentPersonas = personas.filter(p => p.role === 'student');
  const facultyPersonas = personas.filter(p => p.role === 'faculty');

  const handleRoleToggle = (role: 'student' | 'faculty') => {
    setSelectedRole(role);
    setErrorMessage(null);
    if (role === 'student') {
      const defaultStudent = studentPersonas[0];
      setUsernameInput(defaultStudent.username);
    } else {
      const defaultFaculty = facultyPersonas[0];
      setUsernameInput(defaultFaculty.username);
    }
  };

  const handlePersonaQuickSelect = (personaUsername: string) => {
    const target = personas.find(p => p.username.toLowerCase() === personaUsername.toLowerCase());
    if (target) {
      setUsernameInput(target.username);
      setSelectedRole(target.role);
    }
    setErrorMessage(null);
  };

  const handleStep1Next = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanUsername = usernameInput.trim();

    if (!cleanUsername) {
      setErrorMessage('Please enter your username');
      return;
    }

    const matched = personas.find(
      p => p.username.toLowerCase() === cleanUsername.toLowerCase() && p.role === selectedRole
    );

    if (!matched) {
      setErrorMessage('Incorrect user details. Username not found for this portal.');
      return;
    }

    setMatchedPersonaId(matched.id);
    switchPersona(matched.id);
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
    }, 400);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPassword = passwordInput.trim();

    if (!cleanPassword) {
      setErrorMessage('Please enter your password');
      return;
    }

    const currentMatched = personas.find(p => p.id === matchedPersonaId);

    if (!currentMatched || currentMatched.password !== cleanPassword) {
      setErrorMessage('Incorrect user details. Password does not match.');
      return;
    }

    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setActiveTab('events');
      onLoginSuccess();
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A] flex flex-col justify-between items-center px-4 py-8 relative overflow-hidden font-sans selection:bg-[#1A1A1A] selection:text-white">
      
      {/* GOOGLE ANTIGRAVITY CONFETTI PARTICLES ACCENT BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[12%] left-[10%] w-3 h-3 rounded-full bg-red-400 animate-particle-drift-1"></div>
        <div className="absolute top-[25%] right-[15%] w-2.5 h-2.5 rounded-full bg-amber-400 animate-particle-drift-2"></div>
        <div className="absolute bottom-[20%] left-[18%] w-3.5 h-3.5 rounded-full bg-indigo-500 animate-particle-twinkle"></div>
        <div className="absolute bottom-[15%] right-[12%] w-2 h-2 rounded-full bg-emerald-400 animate-particle-drift-1"></div>
        <div className="absolute top-[50%] left-[5%] w-2.5 h-2.5 rounded-full bg-purple-400 animate-particle-drift-2"></div>
      </div>

      {/* Top Header Branding */}
      <header className="w-full max-w-7xl flex items-center justify-between py-2 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-black text-sm shadow-md">
            FD
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-[#1A1A1A]">
              FreeDox St Aloysius
            </span>
            <span className="ml-2.5 text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1A1A1A] text-white">
              NAAC A++
            </span>
          </div>
        </div>

        <div className="text-xs text-[#5F5F5F] font-mono hidden sm:block">
          {mockInstitution.name}
        </div>
      </header>

      {/* CENTERED FLOATING ANTIGRAVITY LIGHT CARD */}
      <main className="w-full max-w-[460px] my-auto z-10">
        <div className="card-antigravity-light p-8 sm:p-10 shadow-[0_16px_36px_rgba(0,0,0,0.06)] border border-[#EBEBE6] relative transition-all duration-300">
          
          {/* Logo Badge */}
          <div className="flex justify-center mb-6">
            <div className="w-14 h-14 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center shadow-lg">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="text-center space-y-1 mb-8">
            <h1 className="text-3xl font-extrabold text-[#1A1A1A] tracking-tight">
              {step === 1 ? 'FreeDox St Aloysius' : 'Welcome Back'}
            </h1>
            <p className="text-xs text-[#5F5F5F]">
              {step === 1 ? 'Sign in to access Accreditation & Participation Portal' : 'Enter credentials for authentication'}
            </p>
          </div>

          {/* Role Portal Selector Toggle */}
          {step === 1 && (
            <div className="grid grid-cols-2 gap-2 bg-[#FAFAF8] p-1.5 rounded-full border border-[#EBEBE6] mb-6">
              <button
                type="button"
                onClick={() => handleRoleToggle('student')}
                className={`py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  selectedRole === 'student'
                    ? 'bg-[#1A1A1A] text-white shadow-sm'
                    : 'text-[#5F5F5F] hover:text-[#1A1A1A]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student Portal</span>
              </button>

              <button
                type="button"
                onClick={() => handleRoleToggle('faculty')}
                className={`py-2 px-3 rounded-full text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  selectedRole === 'faculty'
                    ? 'bg-[#1A1A1A] text-white shadow-sm'
                    : 'text-[#5F5F5F] hover:text-[#1A1A1A]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Faculty Admin</span>
              </button>
            </div>
          )}

          {/* Stored Credentials Selectors */}
          {step === 1 && (
            <div className="space-y-2 mb-6">
              <label className="block text-[10px] font-mono font-bold text-[#8E8E8E] uppercase tracking-wider text-center">
                Stored Accounts ({selectedRole}):
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(selectedRole === 'student' ? studentPersonas : facultyPersonas).map(p => {
                  const isSelected = usernameInput.toLowerCase() === p.username.toLowerCase();
                  return (
                    <div
                      key={p.id}
                      onClick={() => handlePersonaQuickSelect(p.username)}
                      className={`p-2.5 rounded-2xl border cursor-pointer transition-all flex items-center space-x-2.5 ${
                        isSelected
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md'
                          : 'bg-[#FAFAF8] border-[#EBEBE6] text-[#5F5F5F] hover:border-[#1A1A1A]'
                      }`}
                    >
                      <img src={p.avatar} alt={p.name} className="w-6 h-6 rounded-full object-cover border border-[#EBEBE6]" />
                      <div className="truncate text-left">
                        <div className={`text-[11px] font-bold leading-tight truncate ${isSelected ? 'text-white' : 'text-[#1A1A1A]'}`}>{p.username}</div>
                        <div className={`text-[9px] font-mono truncate ${isSelected ? 'text-white/70' : 'text-[#8E8E8E]'}`}>Pass: {p.password}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 1: USERNAME INPUT */}
          {step === 1 && (
            <form onSubmit={handleStep1Next} className="space-y-5">
              <div className="relative">
                <input
                  type="text"
                  id="username"
                  value={usernameInput}
                  onChange={e => { setUsernameInput(e.target.value); setErrorMessage(null); }}
                  className={`w-full antigravity-pill-input px-6 py-3.5 text-xs text-[#1A1A1A] placeholder:text-[#8E8E8E] ${
                    errorMessage ? 'border-rose-500 bg-rose-50' : ''
                  }`}
                  placeholder="Enter Username (e.g. Jerald, Najim)"
                  aria-label="Username"
                />

                {errorMessage && (
                  <p className="mt-2 text-xs text-rose-600 font-medium flex items-center justify-center space-x-1">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>{errorMessage}</span>
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-[#8E8E8E] font-mono">Strict Credential Verification</span>
                <button
                  type="button"
                  onClick={() => alert('Valid credentials stored for login.')}
                  className="text-[#1A1A1A] font-bold hover:underline"
                >
                  Forgot details?
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#EBEBE6]">
                <span className="text-xs text-[#8E8E8E] font-mono">St Aloysius Portal</span>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-antigravity-primary px-8 py-3 text-xs flex items-center space-x-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <>
                      <span>Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PASSWORD INPUT */}
          {step === 2 && (
            <form onSubmit={handleStep2Submit} className="space-y-5">
              
              <div className="flex items-center justify-between p-2.5 rounded-full bg-[#FAFAF8] border border-[#EBEBE6] mb-4">
                <div className="flex items-center space-x-2.5 px-2">
                  <User className="w-4 h-4 text-[#1A1A1A]" />
                  <span className="text-xs font-bold text-[#1A1A1A] truncate max-w-[190px]">{usernameInput}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold text-[#1A1A1A] underline px-3"
                >
                  Change
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={passwordInput}
                  onChange={e => { setPasswordInput(e.target.value); setErrorMessage(null); }}
                  className={`w-full antigravity-pill-input px-6 py-3.5 text-xs text-[#1A1A1A] placeholder:text-[#8E8E8E] pr-12 ${
                    errorMessage ? 'border-rose-500 bg-rose-50' : ''
                  }`}
                  placeholder="Enter Security Password"
                  aria-label="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-[#8E8E8E] hover:text-[#1A1A1A] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>

                {errorMessage && (
                  <p className="mt-2 text-xs text-rose-600 font-medium flex items-center justify-center space-x-1">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>{errorMessage}</span>
                  </p>
                )}
              </div>

              <div className="flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[#1A1A1A] font-bold hover:underline"
                >
                  Try another account
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#EBEBE6]">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-[#8E8E8E] hover:text-[#1A1A1A]"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-antigravity-primary px-8 py-3 text-xs flex items-center space-x-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                  ) : (
                    <span>Sign in</span>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl flex flex-col sm:flex-row items-center justify-between py-4 text-xs text-[#5F5F5F] border-t border-[#EBEBE6] z-10 gap-4">
        <div className="flex items-center space-x-2">
          <select
            value={selectedLanguage}
            onChange={e => setSelectedLanguage(e.target.value)}
            className="bg-transparent text-[#5F5F5F] text-xs font-medium focus:outline-none cursor-pointer hover:text-[#1A1A1A]"
          >
            <option value="English (United States)">English (United States)</option>
            <option value="Español">Español</option>
            <option value="Français">Français</option>
            <option value="Hindi">Hindi (हिंदी)</option>
          </select>
        </div>

        <div className="flex items-center space-x-6">
          <button onClick={() => alert('Support: support@staloysius.edu')} className="hover:text-[#1A1A1A] transition-colors">
            Help
          </button>
          <button onClick={() => alert('Privacy Policy')} className="hover:text-[#1A1A1A] transition-colors">
            Privacy
          </button>
          <button onClick={() => alert('Terms of Service')} className="hover:text-[#1A1A1A] transition-colors">
            Terms
          </button>
        </div>
      </footer>

    </div>
  );
};
