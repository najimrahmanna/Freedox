import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  QrCode,
  UserCheck,
  BarChart3,
  RefreshCw,
  ChevronDown,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { LoginModal } from './LoginModal';

export const Navbar: React.FC = () => {
  const {
    currentPersona,
    activeTab,
    setActiveTab,
    resetDemoData,
    events,
    records,
    mockInstitution
  } = useApp();

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-[#e4e7eb] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Brand Logo & Name */}
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setActiveTab('events')}>
              <div className="w-10 h-10 rounded-2xl bg-[#111827] text-white font-black flex items-center justify-center text-sm shadow-md shadow-[#111827]/15 group-hover:scale-105 transition-transform">
                FD
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-lg tracking-tight text-[#111827] font-sans">
                    FreeDox St Aloysius
                  </span>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#111827]/10 text-[#111827] border border-[#111827]/20">
                    NAAC A++
                  </span>
                </div>
                <p className="text-[11px] text-[#6b7280] hidden sm:block font-medium">Workshops, Seminars & Accreditation Platform</p>
              </div>
            </div>

            {/* Navigation 3D Pill Tabs */}
            <nav className="hidden md:flex items-center space-x-1.5 bg-[#f0f2f5] p-1.5 rounded-full border border-[#e4e7eb]">
              <button
                onClick={() => setActiveTab('events')}
                className={`flex items-center space-x-2 px-4.5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'events'
                    ? 'bg-[#111827] text-white shadow-md'
                    : 'text-[#4b5563] hover:text-[#111827] hover:bg-white/60'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Events</span>
                <span className="ml-1 px-2 py-0.5 text-[10px] rounded-full bg-white/20 text-current font-mono">
                  {events.length}
                </span>
              </button>

              {currentPersona.role === 'student' && (
                <button
                  onClick={() => setActiveTab('my-passes')}
                  className={`flex items-center space-x-2 px-4.5 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === 'my-passes'
                      ? 'bg-[#111827] text-white shadow-md'
                      : 'text-[#4b5563] hover:text-[#111827] hover:bg-white/60'
                  }`}
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>My Passes</span>
                </button>
              )}

              <button
                onClick={() => setActiveTab('student-history')}
                className={`flex items-center space-x-2 px-4.5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'student-history'
                    ? 'bg-[#111827] text-white shadow-md'
                    : 'text-[#4b5563] hover:text-[#111827] hover:bg-white/60'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Portfolios</span>
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center space-x-2 px-4.5 py-2 rounded-full text-xs font-bold transition-all ${
                  activeTab === 'analytics'
                    ? 'bg-[#111827] text-white shadow-md'
                    : 'text-[#4b5563] hover:text-[#111827] hover:bg-white/60'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Accreditation</span>
              </button>
            </nav>

            {/* Persona Switcher & Demo Actions */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center space-x-2.5 bg-[#f0f2f5] hover:bg-white border border-[#e4e7eb] hover:border-[#d1d5db] px-3.5 py-1.5 rounded-full transition-all group shadow-sm"
                title="Switch Persona Account"
              >
                <img
                  src={currentPersona.avatar}
                  alt={currentPersona.name}
                  className="w-7 h-7 rounded-full object-cover border border-[#111827]"
                />
                <div className="text-left hidden lg:block">
                  <div className="text-xs font-bold text-[#111827] flex items-center space-x-1">
                    <span>{currentPersona.name}</span>
                    <ChevronDown className="w-3 h-3 text-[#6b7280] group-hover:text-[#111827] transition-colors" />
                  </div>
                  <div className="text-[10px] text-[#6b7280] font-medium capitalize flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#111827]"></span>
                    <span>{currentPersona.role === 'faculty' ? 'Faculty Admin' : 'Student'}</span>
                  </div>
                </div>
              </button>

              <button
                onClick={resetDemoData}
                className="p-2 text-[#6b7280] hover:text-[#111827] bg-[#f0f2f5] hover:bg-white rounded-full border border-[#e4e7eb] transition-colors"
                title="Reset Demo Data"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      </header>

      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};
