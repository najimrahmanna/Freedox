import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar,
  QrCode,
  UserCheck,
  BarChart3,
  RefreshCw,
  LogOut,
  GraduationCap,
  Sparkles,
  School,
  ChevronRight,
  Award
} from 'lucide-react';

interface SidebarProps {
  onOpenLoginModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenLoginModal }) => {
  const {
    currentPersona,
    activeTab,
    setActiveTab,
    resetDemoData,
    events,
    records,
    mockInstitution
  } = useApp();

  return (
    <aside className="w-64 bg-[#FFFFFF] border-r border-[#EBEBE6] flex flex-col justify-between h-screen sticky top-0 z-40 p-5 shadow-sm flex-shrink-0 font-sans">
      
      {/* Top Section */}
      <div className="space-y-6">
        
        {/* Brand Header */}
        <div className="flex items-center space-x-3 px-1 cursor-pointer group" onClick={() => setActiveTab('events')}>
          <div className="w-10 h-10 rounded-full bg-[#1A1A1A] text-white font-black flex items-center justify-center text-sm shadow-md group-hover:scale-105 transition-transform">
            FD
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-base tracking-tight text-[#1A1A1A] font-sans">
                FreeDox
              </span>
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#1A1A1A] text-white">
                A++
              </span>
            </div>
            <p className="text-[10px] text-[#5F5F5F] font-mono tracking-wide">St Aloysius Portal</p>
          </div>
        </div>

        {/* Confetti Accent Decoration */}
        <div className="relative py-1 flex items-center space-x-2 px-3">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-particle-drift-1"></div>
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-particle-drift-2"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-particle-twinkle"></div>
          <span className="text-[10px] font-mono text-[#8E8E8E] uppercase tracking-widest pl-1 font-bold">Navigation</span>
        </div>

        {/* Vertical Menu Links */}
        <nav className="space-y-1.5">
          
          {/* Events Catalog */}
          <button
            onClick={() => setActiveTab('events')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-xs font-bold transition-all ${
              activeTab === 'events'
                ? 'bg-[#1A1A1A] text-white shadow-md'
                : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-[#F4F4F0]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <Calendar className="w-4 h-4" />
              <span>Events Catalog</span>
            </div>
            <span className={`px-2 py-0.5 text-[10px] rounded-full font-mono ${
              activeTab === 'events' ? 'bg-white/20 text-white' : 'bg-[#EBEBE6] text-[#5F5F5F]'
            }`}>
              {events.length}
            </span>
          </button>

          {/* Active QR Passes (Student Only) */}
          {currentPersona.role === 'student' && (
            <button
              onClick={() => setActiveTab('my-passes')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-xs font-bold transition-all ${
                activeTab === 'my-passes'
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-[#F4F4F0]'
              }`}
            >
              <div className="flex items-center space-x-3">
                <QrCode className="w-4 h-4" />
                <span>My Active Passes</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          )}

          {/* Student Certificates Wallet Link (Student Only) */}
          {currentPersona.role === 'student' && (
            <button
              onClick={() => setActiveTab('my-certificates')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-xs font-bold transition-all ${
                activeTab === 'my-certificates'
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-[#F4F4F0]'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Award className="w-4 h-4 text-amber-500" />
                <span>My Certificates</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                Wallet
              </span>
            </button>
          )}

          {/* Student Portfolios */}
          <button
            onClick={() => setActiveTab('student-history')}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-xs font-bold transition-all ${
              activeTab === 'student-history'
                ? 'bg-[#1A1A1A] text-white shadow-md'
                : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-[#F4F4F0]'
            }`}
          >
            <div className="flex items-center space-x-3">
              <UserCheck className="w-4 h-4" />
              <span>Student Portfolios</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          </button>

          {/* ACCREDITATION REPORTS (FACULTY ADMIN ONLY - REMOVED FOR STUDENT LOGIN) */}
          {currentPersona.role === 'faculty' && (
            <button
              onClick={() => setActiveTab('analytics')}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-full text-xs font-bold transition-all ${
                activeTab === 'analytics'
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-[#F4F4F0]'
              }`}
            >
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-4 h-4" />
                <span>Accreditation Reports</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          )}

        </nav>

      </div>

      {/* Bottom Profile Section */}
      <div className="space-y-3 pt-4 border-t border-[#EBEBE6]">
        
        <div
          onClick={onOpenLoginModal}
          className="p-3 rounded-2xl bg-[#FAFAF8] border border-[#EBEBE6] hover:border-[#1A1A1A] cursor-pointer transition-all flex items-center justify-between group shadow-sm"
          title="Click to Switch User Account"
        >
          <div className="flex items-center space-x-2.5">
            <img
              src={currentPersona.avatar}
              alt={currentPersona.name}
              className="w-8 h-8 rounded-full object-cover border border-[#1A1A1A]"
            />
            <div className="truncate">
              <div className="text-xs font-bold text-[#1A1A1A] truncate">{currentPersona.name}</div>
              <div className="text-[10px] text-[#5F5F5F] font-mono capitalize">{currentPersona.role} Account</div>
            </div>
          </div>
          <LogOut className="w-4 h-4 text-[#8E8E8E] group-hover:text-[#1A1A1A] transition-colors" />
        </div>

        <button
          onClick={resetDemoData}
          className="w-full py-2 px-3 rounded-full bg-[#FAFAF8] hover:bg-[#F4F4F0] border border-[#EBEBE6] text-[#5F5F5F] hover:text-[#1A1A1A] text-[11px] font-mono flex items-center justify-center space-x-2 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Demo Data</span>
        </button>

      </div>

    </aside>
  );
};
