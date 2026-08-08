import React from 'react';
import { useApp } from '../context/AppContext';
import { ParticipationRecord } from '../types';
import { X, QrCode, Calendar, MapPin, CheckCircle2, Sparkles, UserCheck } from 'lucide-react';
import { formatDate } from '../utils/utils';

interface QRPassModalProps {
  record: ParticipationRecord | null;
  onClose: () => void;
}

export const QRPassModal: React.FC<QRPassModalProps> = ({ record, onClose }) => {
  const { students, events } = useApp();

  if (!record) return null;

  const student = students.find(s => s.id === record.studentId);
  const event = events.find(e => e.id === record.eventId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative text-center animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Pass Header */}
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Official Event Access Pass</span>
        </div>

        <h2 className="text-lg font-bold text-white leading-snug">{event?.title}</h2>
        <p className="text-xs text-slate-400 mt-1">{event?.code} • {event?.mode}</p>

        {/* Visual QR Code Display */}
        <div className="my-6 bg-white p-6 rounded-2xl border-4 border-slate-800 inline-block shadow-xl relative group">
          <QrCode className="w-48 h-48 text-slate-950 mx-auto" />
          <div className="absolute inset-0 bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center pointer-events-none">
            <span className="bg-slate-950 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded">Scan at Gate</span>
          </div>
        </div>

        {/* Token String */}
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono mb-4">
          <span className="text-slate-500 block text-[10px] uppercase tracking-wider">QR Access Token</span>
          <span className="text-emerald-400 font-bold tracking-wider">{record.qrToken}</span>
        </div>

        {/* Student & Event Meta */}
        <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 text-left text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-400">Participant:</span>
            <span className="font-bold text-white">{student?.name} ({student?.rollNumber})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Date & Time:</span>
            <span className="text-slate-200">{formatDate(event?.startDate || '')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Venue:</span>
            <span className="text-slate-200 truncate max-w-[180px]">{event?.venue}</span>
          </div>
          <div className="flex justify-between items-center pt-1 border-t border-slate-800">
            <span className="text-slate-400">Status:</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {record.attendanceStatus}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
