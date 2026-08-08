import React from 'react';
import { useApp } from '../context/AppContext';
import { ParticipantList } from './ParticipantList';
import { ParticipationRecord } from '../types';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
  Tag,
  CheckCircle2,
  QrCode,
  Edit,
  Sparkles,
  Share2
} from 'lucide-react';
import { formatDate } from '../utils/utils';

interface EventDetailProps {
  eventId: string;
  onBack: () => void;
  onViewEvidence: (record: ParticipationRecord) => void;
  onOpenQRScanner: () => void;
  onOpenEditModal: (eventId: string) => void;
  onOpenQRPass: (record: ParticipationRecord) => void;
}

export const EventDetail: React.FC<EventDetailProps> = ({
  eventId,
  onBack,
  onViewEvidence,
  onOpenQRScanner,
  onOpenEditModal,
  onOpenQRPass
}) => {
  const {
    events,
    records,
    departments,
    currentPersona,
    registerStudentForEvent
  } = useApp();

  const event = events.find(e => e.id === eventId);
  if (!event) return null;

  const dept = departments.find(d => d.id === event.departmentId);
  const eventRecords = records.filter(r => r.eventId === eventId);
  const enrolledCount = eventRecords.length;

  const userRecord = currentPersona.role === 'student' && currentPersona.studentId
    ? records.find(r => r.eventId === event.id && r.studentId === currentPersona.studentId)
    : null;

  const handleRegisterClick = () => {
    if (!currentPersona.studentId) return;
    const res = registerStudentForEvent(event.id, currentPersona.studentId);
    if (!res.success) {
      alert(res.message);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Back Button & Actions Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Events</span>
        </button>

        {currentPersona.role === 'faculty' && (
          <button
            onClick={() => onOpenEditModal(event.id)}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 px-4 py-2 rounded-xl border border-slate-700 transition-colors"
          >
            <Edit className="w-4 h-4 text-brand-400" />
            <span>Edit Event</span>
          </button>
        )}
      </div>

      {/* Main Event Card Hero */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800">
              {event.code}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-slate-300">
              {event.eventType}
            </span>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
              {dept?.name || 'Department'}
            </span>
          </div>

          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
            event.status === 'Upcoming'
              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
              : event.status === 'Ongoing'
              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              : 'bg-purple-500/10 text-purple-400 border-purple-500/20'
          }`}>
            {event.status} Event
          </span>
        </div>

        {/* Event Title */}
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          {event.title}
        </h1>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-800">
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <div className="flex items-center space-x-2 text-brand-400 text-xs font-semibold mb-1">
              <Calendar className="w-4 h-4" />
              <span>Date & Time</span>
            </div>
            <p className="text-sm font-bold text-white">{formatDate(event.startDate)}</p>
            <p className="text-xs text-slate-400">{event.time} ({event.durationHours} Hours)</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold mb-1">
              <MapPin className="w-4 h-4" />
              <span>Venue & Mode</span>
            </div>
            <p className="text-sm font-bold text-white">{event.mode} Mode</p>
            <p className="text-xs text-slate-400 truncate">{event.venue}</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <div className="flex items-center space-x-2 text-purple-400 text-xs font-semibold mb-1">
              <Building2 className="w-4 h-4" />
              <span>Organizer</span>
            </div>
            <p className="text-sm font-bold text-white truncate">{event.organizer}</p>
            <p className="text-xs text-slate-400">{event.organizerType} Coordinator</p>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-semibold mb-1">
              <Users className="w-4 h-4" />
              <span>Seat Capacity</span>
            </div>
            <p className="text-sm font-bold text-white">{enrolledCount} / {event.capacity} Enrolled</p>
            <p className="text-xs text-slate-400">{event.capacity - enrolledCount} Seats Remaining</p>
          </div>
        </div>

        {/* Student Action Bar */}
        {currentPersona.role === 'student' && event.status === 'Upcoming' && (
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <div>
                <h4 className="text-sm font-bold text-white">Student Registration Open</h4>
                <p className="text-xs text-slate-400">1-click register to claim your digital attendance QR pass.</p>
              </div>
            </div>

            {userRecord ? (
              <div className="flex items-center space-x-3">
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20 flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Pass Active</span>
                </span>
                <button
                  onClick={() => onOpenQRPass(userRecord)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-1.5"
                >
                  <QrCode className="w-4 h-4" />
                  <span>View QR Pass</span>
                </button>
              </div>
            ) : (
              <button
                onClick={handleRegisterClick}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
              >
                Register For Event Now
              </button>
            )}
          </div>
        )}

        {/* Description & Tags */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-white">Event Agenda & Description</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{event.description}</p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Tag className="w-3.5 h-3.5 text-slate-500" />
            {event.tags.map((t, idx) => (
              <span key={idx} className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-950 text-slate-400 border border-slate-800">
                #{t}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Embedded Participant Roster Section */}
      <ParticipantList
        eventId={event.id}
        onViewEvidence={onViewEvidence}
        onOpenQRScanner={onOpenQRScanner}
      />

    </div>
  );
};
