import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Event, EventStatus, EventType, EventMode } from '../types';
import {
  Calendar,
  Search,
  Plus,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  QrCode,
  ArrowRight,
  Sparkles,
  LayoutGrid,
  List,
  Building2,
  School,
  Award
} from 'lucide-react';
import { formatDate } from '../utils/utils';

interface EventListProps {
  onSelectEvent: (eventId: string) => void;
  onOpenCreateModal: () => void;
  onOpenQRScanner: () => void;
}

export const EventList: React.FC<EventListProps> = ({
  onSelectEvent,
  onOpenCreateModal,
  onOpenQRScanner
}) => {
  const {
    events,
    records,
    currentPersona,
    departments,
    registerStudentForEvent,
    setActiveTab
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | EventStatus>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMode, setSelectedMode] = useState<string>('all');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const filteredEvents = events.filter(evt => {
    const matchesSearch =
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = selectedStatus === 'all' || evt.status === selectedStatus;
    const matchesCategory = selectedCategory === 'all' || evt.eventType === selectedCategory;
    const matchesMode = selectedMode === 'all' || evt.mode === selectedMode;
    const matchesDept = selectedDept === 'all' || evt.departmentId === selectedDept;

    return matchesSearch && matchesStatus && matchesCategory && matchesMode && matchesDept;
  });

  const upcomingCount = events.filter(e => e.status === 'Upcoming').length;
  const ongoingCount = events.filter(e => e.status === 'Ongoing').length;
  const completedCount = events.filter(e => e.status === 'Completed').length;
  const totalCertificatesIssued = records.filter(r => r.attendanceStatus === 'Completed').length;

  const handleStudentRegister = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    if (!currentPersona.studentId) {
      showToast('Please switch to a Student account to register.', 'error');
      return;
    }
    const result = registerStudentForEvent(eventId, currentPersona.studentId);
    if (result.success) {
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'error');
    }
  };

  return (
    <div className="space-y-8 pb-12 font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-6 py-3.5 rounded-full bg-[#1A1A1A] text-white font-bold text-xs shadow-2xl flex items-center space-x-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* GOOGLE ANTIGRAVITY HERO BANNER */}
      <div className="relative overflow-hidden rounded-[2.5rem] card-antigravity-light p-6 sm:p-10 border border-[#EBEBE6] shadow-sm">
        
        {/* Ambient Drifting Confetti Particles */}
        <div className="absolute top-6 right-16 w-3 h-3 rounded-full bg-red-400 animate-particle-drift-1"></div>
        <div className="absolute top-16 right-36 w-2.5 h-2.5 rounded-full bg-amber-400 animate-particle-drift-2"></div>
        <div className="absolute bottom-8 right-24 w-3.5 h-3.5 rounded-full bg-blue-500 animate-particle-twinkle"></div>
        <div className="absolute top-10 left-1/2 w-2 h-2 rounded-full bg-purple-400 animate-particle-drift-1"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#1A1A1A] text-white text-xs font-bold font-mono">
              <School className="w-3.5 h-3.5 text-white" />
              <span>FreeDox St Aloysius Suite</span>
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight leading-tight">
              Workshops, Seminars & Student Participation
            </h1>

            <p className="text-[#5F5F5F] text-sm sm:text-base leading-relaxed">
              Institutional system capturing student attendance evidence, QR gate passes, verified certificates, and NAAC/NBA compliance reports.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 z-10">
            {currentPersona.role === 'faculty' ? (
              <>
                <button
                  onClick={onOpenCreateModal}
                  className="btn-antigravity-primary px-6 py-3.5 text-xs flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Event</span>
                </button>
                <button
                  onClick={onOpenQRScanner}
                  className="btn-antigravity-secondary px-5 py-3.5 text-xs flex items-center space-x-2"
                >
                  <QrCode className="w-4 h-4 text-[#1A1A1A]" />
                  <span>Scan QR Check-In</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setActiveTab('my-passes')}
                  className="btn-antigravity-primary px-6 py-3.5 text-xs flex items-center space-x-2"
                >
                  <QrCode className="w-4 h-4" />
                  <span>My Active Event Passes</span>
                </button>
                <button
                  onClick={() => setActiveTab('my-certificates')}
                  className="btn-antigravity-secondary px-5 py-3.5 text-xs flex items-center space-x-2"
                >
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>My Certificates</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#EBEBE6]">
          <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
            <p className="text-xs font-bold text-[#5F5F5F] uppercase tracking-wider font-mono">Total Events</p>
            <p className="text-3xl font-black text-[#1A1A1A] mt-1">{events.length} <span className="text-xs font-normal text-[#8E8E8E]">Conducted</span></p>
          </div>
          <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
            <p className="text-xs font-bold text-[#5F5F5F] uppercase tracking-wider font-mono">Upcoming Events</p>
            <p className="text-3xl font-black text-[#1A1A1A] mt-1">{upcomingCount} <span className="text-xs font-normal text-[#8E8E8E]">Open</span></p>
          </div>
          <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
            <p className="text-xs font-bold text-[#5F5F5F] uppercase tracking-wider font-mono">Participations</p>
            <p className="text-3xl font-black text-[#1A1A1A] mt-1">{records.length} <span className="text-xs font-normal text-[#8E8E8E]">Records</span></p>
          </div>
          <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
            <p className="text-xs font-bold text-[#5F5F5F] uppercase tracking-wider font-mono">Certificates</p>
            <p className="text-3xl font-black text-[#1A1A1A] mt-1">{totalCertificatesIssued} <span className="text-xs font-normal text-[#8E8E8E]">Issued</span></p>
          </div>
        </div>

      </div>

      {/* FILTER & CONTROLS */}
      <div className="space-y-4">
        
        {/* Status Tabs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2 bg-[#FAFAF8] p-1.5 rounded-full border border-[#EBEBE6] overflow-x-auto">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === 'all'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              All Events ({events.length})
            </button>
            <button
              onClick={() => setSelectedStatus('Upcoming')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === 'Upcoming'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
            <button
              onClick={() => setSelectedStatus('Ongoing')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === 'Ongoing'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              Ongoing Today ({ongoingCount})
            </button>
            <button
              onClick={() => setSelectedStatus('Completed')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                selectedStatus === 'Completed'
                  ? 'bg-[#1A1A1A] text-white shadow-sm'
                  : 'text-[#5F5F5F] hover:text-[#1A1A1A] hover:bg-white'
              }`}
            >
              Completed ({completedCount})
            </button>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2 bg-[#FAFAF8] p-1.5 rounded-full border border-[#EBEBE6] self-end sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 rounded-full transition-colors ${viewMode === 'grid' ? 'bg-[#1A1A1A] text-white' : 'text-[#5F5F5F] hover:text-[#1A1A1A]'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2.5 rounded-full transition-colors ${viewMode === 'table' ? 'bg-[#1A1A1A] text-white' : 'text-[#5F5F5F] hover:text-[#1A1A1A]'}`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-white p-4 rounded-3xl border border-[#EBEBE6] shadow-sm">
          
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E8E8E] absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search event title, organizer..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full antigravity-pill-input pl-10 pr-4 py-2.5 text-xs placeholder:text-[#8E8E8E]"
            />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full antigravity-pill-input px-4 py-2.5 text-xs bg-white focus:outline-none cursor-pointer"
            >
              <option value="all">All Categories (Workshop, Seminar, etc.)</option>
              <option value="Workshop">Workshop</option>
              <option value="Seminar">Seminar</option>
              <option value="Conference">Conference</option>
              <option value="Training Event">Training Event</option>
              <option value="Certification">Certification</option>
            </select>
          </div>

          <div>
            <select
              value={selectedMode}
              onChange={e => setSelectedMode(e.target.value)}
              className="w-full antigravity-pill-input px-4 py-2.5 text-xs bg-white focus:outline-none cursor-pointer"
            >
              <option value="all">All Modes (Online / Offline / Hybrid)</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <select
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
              className="w-full antigravity-pill-input px-4 py-2.5 text-xs bg-white focus:outline-none cursor-pointer"
            >
              <option value="all">All Departments</option>
              {departments.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* EVENTS GRID / TABLE */}
      {filteredEvents.length === 0 ? (
        <div className="card-antigravity-light rounded-3xl p-12 text-center border border-[#EBEBE6]">
          <Calendar className="w-12 h-12 text-[#8E8E8E] mx-auto mb-3" />
          <h3 className="text-base font-bold text-[#1A1A1A]">No matching events found</h3>
          <p className="text-xs text-[#5F5F5F] mt-1">Try adjusting your filters or search keywords.</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(evt => {
            const enrolledCount = records.filter(r => r.eventId === evt.id).length;
            const isUserRegistered = currentPersona.role === 'student' && currentPersona.studentId
              ? records.some(r => r.eventId === evt.id && r.studentId === currentPersona.studentId)
              : false;

            return (
              <div
                key={evt.id}
                onClick={() => onSelectEvent(evt.id)}
                className="group card-antigravity-light p-6 cursor-pointer flex flex-col justify-between relative card-3d-tilt"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#1A1A1A] text-white">
                      {evt.code}
                    </span>
                    
                    <div className="flex items-center space-x-2">
                      <span className="text-[11px] font-bold px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                        {evt.status}
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAFAF8] text-[#5F5F5F] border border-[#EBEBE6]">
                        {evt.eventType}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#1A1A1A] transition-colors line-clamp-2 leading-snug">
                    {evt.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs text-[#5F5F5F] font-medium">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3.5 h-3.5 text-[#1A1A1A] flex-shrink-0" />
                      <span>{formatDate(evt.startDate)} • {evt.durationHours} Hours</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-[#8E8E8E] flex-shrink-0" />
                      <span className="truncate">{evt.venue} ({evt.mode})</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Building2 className="w-3.5 h-3.5 text-[#8E8E8E] flex-shrink-0" />
                      <span className="truncate">{evt.organizer}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#EBEBE6] flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-[#1A1A1A]">
                    <Users className="w-3.5 h-3.5 text-[#5F5F5F]" />
                    <span>{enrolledCount} / {evt.capacity} Enrolled</span>
                  </div>

                  {currentPersona.role === 'student' && evt.status === 'Upcoming' && (
                    isUserRegistered ? (
                      <span className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Pass Active</span>
                      </span>
                    ) : (
                      <button
                        onClick={e => handleStudentRegister(e, evt.id)}
                        className="btn-antigravity-primary px-4 py-1.5 text-xs"
                      >
                        Register
                      </button>
                    )
                  )}

                  {currentPersona.role === 'faculty' && (
                    <span className="inline-flex items-center space-x-1 text-xs font-bold text-[#1A1A1A] group-hover:translate-x-1 transition-transform">
                      <span>Manage Roster</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        /* Table View Light Theme */
        <div className="card-antigravity-light rounded-3xl overflow-hidden border border-[#EBEBE6] shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[#5F5F5F]">
              <thead className="bg-[#FAFAF8] text-[#1A1A1A] font-bold uppercase tracking-wider border-b border-[#EBEBE6]">
                <tr>
                  <th className="px-5 py-4">Event Code</th>
                  <th className="px-5 py-4">Event Title</th>
                  <th className="px-5 py-4">Organizer</th>
                  <th className="px-5 py-4">Date & Mode</th>
                  <th className="px-5 py-4">Enrolled</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EBEBE6]">
                {filteredEvents.map(evt => {
                  const enrolledCount = records.filter(r => r.eventId === evt.id).length;
                  return (
                    <tr
                      key={evt.id}
                      onClick={() => onSelectEvent(evt.id)}
                      className="hover:bg-[#FAFAF8] cursor-pointer transition-colors"
                    >
                      <td className="px-5 py-4 font-mono text-[#1A1A1A] font-bold">{evt.code}</td>
                      <td className="px-5 py-4">
                        <div className="font-bold text-[#1A1A1A] text-sm">{evt.title}</div>
                        <div className="text-[11px] text-[#5F5F5F]">{evt.eventType} • {evt.durationHours} Hours</div>
                      </td>
                      <td className="px-5 py-4 text-[#5F5F5F]">{evt.organizer}</td>
                      <td className="px-5 py-4">
                        <div>{formatDate(evt.startDate)}</div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#FAFAF8] text-[#1A1A1A] border border-[#EBEBE6]">{evt.mode}</span>
                      </td>
                      <td className="px-5 py-4 font-bold text-[#1A1A1A]">{enrolledCount} / {evt.capacity}</td>
                      <td className="px-5 py-4">
                        <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-[#1A1A1A] text-white">
                          {evt.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <span className="text-[#1A1A1A] font-bold hover:underline">View Details $\rightarrow$</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
