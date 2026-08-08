import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { EventList } from './components/EventList';
import { EventDetail } from './components/EventDetail';
import { StudentHistory } from './components/StudentHistory';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { CertificatesWallet } from './components/CertificatesWallet';
import { EventModal } from './components/EventModal';
import { QRScannerModal } from './components/QRScannerModal';
import { QRPassModal } from './components/QRPassModal';
import { EvidenceViewer } from './components/EvidenceViewer';
import { LoginScreen } from './components/LoginScreen';
import { LoginModal } from './components/LoginModal';
import { ParticipationRecord } from './types';
import { QrCode, Calendar, Sparkles, CheckCircle2, GraduationCap, Menu, X, Award } from 'lucide-react';
import { formatDate } from './utils/utils';

const MainContent: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const {
    activeTab,
    setActiveTab,
    selectedEventId,
    setSelectedEventId,
    currentPersona,
    records,
    events,
    mockInstitution
  } = useApp();

  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activePassRecord, setActivePassRecord] = useState<ParticipationRecord | null>(null);
  const [activeEvidenceRecord, setActiveEvidenceRecord] = useState<ParticipationRecord | null>(null);

  const handleOpenCreateEvent = () => {
    setEditingEventId(null);
    setIsEventModalOpen(true);
  };

  const handleOpenEditEvent = (evtId: string) => {
    setEditingEventId(evtId);
    setIsEventModalOpen(true);
  };

  const studentPasses = currentPersona.role === 'student' && currentPersona.studentId
    ? records.filter(r => r.studentId === currentPersona.studentId)
    : [];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1A1A1A] flex font-sans">
      
      {/* DESKTOP SIDEBAR */}
      <div className="hidden md:block">
        <Sidebar onOpenLoginModal={() => setIsLoginModalOpen(true)} />
      </div>

      {/* MOBILE HEADER BAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-[#FFFFFF] border-b border-[#EBEBE6] px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('events')}>
          <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white font-bold flex items-center justify-center text-xs">
            FD
          </div>
          <span className="font-extrabold text-sm text-[#1A1A1A]">FreeDox St Aloysius</span>
        </div>
        <button
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-2 text-[#1A1A1A] bg-[#FAFAF8] rounded-full border border-[#EBEBE6]"
        >
          {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* MOBILE SIDEBAR DRAWER */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileSidebarOpen(false)}></div>
          <div className="relative z-10 w-64 bg-white h-full">
            <Sidebar onOpenLoginModal={() => { setIsLoginModalOpen(true); setIsMobileSidebarOpen(false); }} />
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col justify-between pt-16 md:pt-0 min-h-screen overflow-y-auto">
        <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* TAB 1: EVENTS CATALOG */}
          {activeTab === 'events' && (
            selectedEventId ? (
              <EventDetail
                eventId={selectedEventId}
                onBack={() => setSelectedEventId(null)}
                onViewEvidence={rec => setActiveEvidenceRecord(rec)}
                onOpenQRScanner={() => setIsQRScannerOpen(true)}
                onOpenEditModal={evtId => handleOpenEditEvent(evtId)}
                onOpenQRPass={rec => setActivePassRecord(rec)}
              />
            ) : (
              <EventList
                onSelectEvent={id => setSelectedEventId(id)}
                onOpenCreateModal={handleOpenCreateEvent}
                onOpenQRScanner={() => setIsQRScannerOpen(true)}
              />
            )
          )}

          {/* TAB 2: MY PASSES WALLET */}
          {activeTab === 'my-passes' && (
            <div className="space-y-6">
              <div className="card-antigravity-light p-6 rounded-3xl border border-[#EBEBE6] flex items-center justify-between shadow-sm">
                <div>
                  <h1 className="text-2xl font-bold text-[#1A1A1A] flex items-center space-x-2">
                    <QrCode className="w-6 h-6 text-[#1A1A1A]" />
                    <span>My Digital Event Passes</span>
                  </h1>
                  <p className="text-xs text-[#5F5F5F] mt-1">Logged in as {currentPersona.name} ({currentPersona.title})</p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold font-mono">
                  {studentPasses.length} Active Passes
                </span>
              </div>

              {studentPasses.length === 0 ? (
                <div className="card-antigravity-light rounded-3xl p-12 text-center border border-[#EBEBE6]">
                  <QrCode className="w-12 h-12 text-[#8E8E8E] mx-auto mb-3" />
                  <h3 className="text-base font-bold text-[#1A1A1A]">No active event passes</h3>
                  <p className="text-xs text-[#5F5F5F] mt-1">Browse the Events Catalog and register for upcoming workshops or seminars.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {studentPasses.map(rec => {
                    const evt = events.find(e => e.id === rec.eventId);
                    return (
                      <div key={rec.id} className="card-antigravity-light p-6 rounded-3xl shadow-sm flex flex-col justify-between space-y-4 card-3d-tilt">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-[10px] font-mono text-[#1A1A1A] font-bold px-3 py-1 rounded-full bg-[#FAFAF8] border border-[#EBEBE6]">
                              {evt?.code}
                            </span>
                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {rec.attendanceStatus}
                            </span>
                          </div>

                          <h3 className="text-base font-bold text-[#1A1A1A] leading-snug">{evt?.title}</h3>
                          <p className="text-xs text-[#5F5F5F] mt-2">{formatDate(evt?.startDate || '')} • {evt?.venue}</p>
                        </div>

                        <div className="pt-3 border-t border-[#EBEBE6] flex items-center justify-between">
                          <span className="text-[11px] font-mono text-[#1A1A1A] font-bold">{rec.qrToken}</span>
                          <button
                            onClick={() => setActivePassRecord(rec)}
                            className="btn-antigravity-primary px-4 py-2 text-xs flex items-center space-x-1.5"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>View QR</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DEDICATED STUDENT CERTIFICATES WALLET (STUDENT ONLY) */}
          {activeTab === 'my-certificates' && currentPersona.role === 'student' && (
            <CertificatesWallet
              onViewEvidence={rec => setActiveEvidenceRecord(rec)}
            />
          )}

          {/* TAB 4: STUDENT PORTFOLIOS */}
          {activeTab === 'student-history' && (
            <StudentHistory
              onViewEvidence={rec => setActiveEvidenceRecord(rec)}
              onOpenQRPass={rec => setActivePassRecord(rec)}
            />
          )}

          {/* TAB 5: ACCREDITATION REPORTS (FACULTY ADMIN ONLY) */}
          {activeTab === 'analytics' && currentPersona.role === 'faculty' && (
            <AnalyticsDashboard />
          )}

        </main>

        {/* Footer */}
        <footer className="border-t border-[#EBEBE6] bg-white py-6 text-center text-xs text-[#5F5F5F] mt-12">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-4 h-4 text-[#1A1A1A]" />
              <span className="font-bold text-[#1A1A1A]">{mockInstitution.name}</span>
              <span>• {mockInstitution.accreditationGrade}</span>
            </div>
            <p>© 2026 FreeDox St Aloysius System. Google Antigravity Inspired Architecture.</p>
          </div>
        </footer>
      </div>

      {/* Global Modals */}
      <EventModal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        initialEvent={editingEventId ? events.find(e => e.id === editingEventId) : null}
      />

      <QRScannerModal
        isOpen={isQRScannerOpen}
        onClose={() => setIsQRScannerOpen(false)}
      />

      <QRPassModal
        record={activePassRecord}
        onClose={() => setActivePassRecord(null)}
      />

      <EvidenceViewer
        record={activeEvidenceRecord}
        onClose={() => setActiveEvidenceRecord(null)}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

    </div>
  );
};

export const AppContentWrapper: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />;
  }

  return <MainContent onLogout={() => setIsLoggedIn(false)} />;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContentWrapper />
    </AppProvider>
  );
};

export default App;
