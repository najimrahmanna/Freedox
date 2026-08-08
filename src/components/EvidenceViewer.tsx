import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ParticipationRecord } from '../types';
import {
  X,
  Award,
  ShieldCheck,
  Download,
  Printer,
  FileCheck,
  CheckCircle2,
  Calendar,
  Sparkles,
  QrCode,
  Image as ImageIcon
} from 'lucide-react';
import { formatDate } from '../utils/utils';

interface EvidenceViewerProps {
  record: ParticipationRecord | null;
  onClose: () => void;
}

export const EvidenceViewer: React.FC<EvidenceViewerProps> = ({ record, onClose }) => {
  const { students, events, mockInstitution, departments, programs } = useApp();
  const [activeTab, setActiveTab] = useState<'certificate' | 'evidence'>('certificate');

  if (!record) return null;

  const student = students.find(s => s.id === record.studentId);
  const event = events.find(e => e.id === record.eventId);
  const dept = departments.find(d => d.id === event?.departmentId);
  const program = programs.find(p => p.id === student?.programId);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Tabs */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Participation Evidence & Certificate</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  NAAC Verified
                </span>
              </h2>
              <p className="text-xs text-slate-400">Record ID: {record.id} • {student?.name} ({student?.rollNumber})</p>
            </div>
          </div>

          {/* Tab Switcher & Export */}
          <div className="flex items-center space-x-2">
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setActiveTab('certificate')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  activeTab === 'certificate' ? 'bg-brand-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Digital Certificate
              </button>
              <button
                onClick={() => setActiveTab('evidence')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  activeTab === 'evidence' ? 'bg-brand-600 text-white font-semibold' : 'text-slate-400 hover:text-white'
                }`}
              >
                Supporting Proof
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition-colors"
              title="Print / Save PDF"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'certificate' ? (
          /* Visual Digital Certificate Canvas */
          <div className="printable-certificate relative bg-gradient-to-b from-amber-950/20 via-slate-950 to-slate-950 border-4 border-double border-amber-500/40 rounded-2xl p-8 sm:p-12 text-center text-slate-100 shadow-2xl overflow-hidden my-2">
            
            {/* Watermark Seal Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
              <Award className="w-96 h-96 text-amber-300" />
            </div>

            {/* Certificate Outer Border Accents */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-amber-500/60"></div>
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-amber-500/60"></div>
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-amber-500/60"></div>
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-amber-500/60"></div>

            {/* Institution Header */}
            <div className="space-y-1 mb-6">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-amber-400">
                Official Institutional Record of Participation
              </span>
              <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-wide font-sans">
                {mockInstitution.name}
              </h1>
              <p className="text-xs text-amber-300/80 font-medium">
                {mockInstitution.accreditationGrade}
              </p>
            </div>

            {/* Certificate Title */}
            <div className="my-6">
              <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 uppercase tracking-widest font-serif">
                Certificate of Completion
              </h2>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-2"></div>
            </div>

            {/* Recipient Details */}
            <div className="space-y-4 my-8 max-w-2xl mx-auto">
              <p className="text-xs text-slate-400 uppercase tracking-wider">This is proudly presented to</p>
              
              <h3 className="text-2xl sm:text-4xl font-bold text-white border-b border-amber-500/30 pb-2 inline-block">
                {student?.name}
              </h3>
              
              <p className="text-xs text-slate-300 font-mono">
                Roll No: <span className="text-amber-400 font-semibold">{student?.rollNumber}</span> • {program?.name}
              </p>

              <p className="text-sm text-slate-300 leading-relaxed pt-2">
                for successfully attending and completing the <strong className="text-white">{event?.eventType}</strong> on{' '}
                <strong className="text-amber-300">"{event?.title}"</strong> organized by{' '}
                <span className="text-slate-200">{event?.organizer}</span> from{' '}
                <span>{formatDate(event?.startDate || '')}</span> to <span>{formatDate(event?.endDate || '')}</span>, earning{' '}
                <strong className="text-amber-400">{record.creditsHours} Institutional Credit Hours</strong>.
              </p>
            </div>

            {/* Certificate Footer Metadata */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800 text-left items-end">
              
              {/* Left Signature */}
              <div className="text-center sm:text-left space-y-1">
                <div className="h-10 flex items-center justify-center sm:justify-start">
                  <span className="font-serif italic text-amber-300/80 text-lg">Dr. Sarah Jenkins</span>
                </div>
                <div className="w-28 h-px bg-slate-700 mx-auto sm:mx-0"></div>
                <p className="text-[10px] font-bold text-slate-300">Head of Department</p>
                <p className="text-[9px] text-slate-500">Event Coordinator</p>
              </div>

              {/* Center Seal */}
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-500 p-0.5 shadow-xl shadow-amber-500/20 mb-1">
                  <div className="w-full h-full rounded-full bg-slate-950 border border-amber-300/40 flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7 text-amber-400" />
                  </div>
                </div>
                <span className="text-[9px] font-bold tracking-widest text-amber-400 uppercase">
                  Verified NAAC Evidence
                </span>
              </div>

              {/* Right QR & Verification Hash */}
              <div className="text-center sm:text-right space-y-1">
                <div className="flex justify-center sm:justify-end mb-1">
                  <div className="bg-white p-1.5 rounded-lg">
                    <QrCode className="w-10 h-10 text-slate-950" />
                  </div>
                </div>
                <p className="text-[10px] font-mono text-amber-400 font-bold">
                  {record.certificateNumber || 'CERT-2026-F982'}
                </p>
                <p className="text-[8px] font-mono text-slate-500 truncate">
                  Hash: {record.verificationHash || 'VER-SHA256-OK'}
                </p>
              </div>

            </div>

          </div>
        ) : (
          /* Supporting Evidence Document Proof Tab */
          <div className="space-y-6 my-4">
            
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <FileCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Uploaded Participation Evidence Document</h3>
                    <p className="text-xs text-slate-400">Type: {record.evidenceType || 'Certificate PDF'}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Audit Document Verified</span>
                </span>
              </div>

              {/* Preview Image */}
              <div className="rounded-xl overflow-hidden border border-slate-800 max-h-96 bg-slate-900 flex items-center justify-center p-2">
                <img
                  src={record.evidenceUrl || 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=800&auto=format&fit=crop&q=80'}
                  alt="Evidence Document Preview"
                  className="max-h-80 w-auto rounded-lg object-contain"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-slate-300 pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-500 block text-[10px]">Issued Date</span>
                  <span className="font-semibold text-white">{formatDate(record.issuedDate || '')}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Check-In Verification</span>
                  <span className="font-semibold text-emerald-400">{record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : 'QR Verified'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">Feedback Rating</span>
                  <span className="font-semibold text-amber-400">{record.feedbackRating || 5} / 5 Stars ⭐</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
