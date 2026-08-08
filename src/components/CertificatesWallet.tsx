import React from 'react';
import { useApp } from '../context/AppContext';
import { ParticipationRecord } from '../types';
import { Award, Download, FileCheck, CheckCircle2, QrCode, ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';
import { formatDate } from '../utils/utils';

interface CertificatesWalletProps {
  onViewEvidence: (record: ParticipationRecord) => void;
}

export const CertificatesWallet: React.FC<CertificatesWalletProps> = ({ onViewEvidence }) => {
  const { currentPersona, records, events, students, programs, mockInstitution } = useApp();

  const studentId = currentPersona.studentId || 'STU-101';
  const studentObj = students.find(s => s.id === studentId) || students[0];
  const program = programs.find(p => p.id === studentObj?.programId);

  // Filter records that have completed certificates
  const earnedCertificates = records.filter(
    r => r.studentId === studentId && r.attendanceStatus === 'Completed'
  );

  return (
    <div className="space-y-8 pb-12 font-sans">
      
      {/* Header Banner */}
      <div className="card-antigravity-light p-6 sm:p-8 rounded-[2.5rem] relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Background Confetti Accents */}
        <div className="absolute top-4 right-12 w-3 h-3 rounded-full bg-red-400 animate-particle-drift-1"></div>
        <div className="absolute top-10 right-32 w-2 h-2 rounded-full bg-amber-400 animate-particle-drift-2"></div>
        <div className="absolute bottom-6 right-20 w-3 h-3 rounded-full bg-indigo-400 animate-particle-twinkle"></div>

        <div className="space-y-2 z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#1A1A1A] text-white text-xs font-bold font-mono">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>Student Official Certificate Wallet</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            My Earned Certificates
          </h1>
          <p className="text-xs sm:text-sm text-[#5F5F5F]">
            Verified institutional certificates granted for active workshop & seminar participation.
          </p>
        </div>

        <div className="z-10 bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6] text-center min-w-[160px]">
          <span className="text-xs font-bold text-[#5F5F5F] uppercase block font-mono">Total Verified</span>
          <span className="text-3xl font-black text-[#1A1A1A] mt-0.5 block">{earnedCertificates.length}</span>
          <span className="text-[10px] text-emerald-600 font-bold block">NAAC & NBA Compliant</span>
        </div>

      </div>

      {/* Certificates List */}
      {earnedCertificates.length === 0 ? (
        <div className="card-antigravity-light rounded-3xl p-12 text-center border border-[#EBEBE6]">
          <Award className="w-12 h-12 text-[#8E8E8E] mx-auto mb-3" />
          <h3 className="text-lg font-bold text-[#1A1A1A]">No certificates earned yet</h3>
          <p className="text-xs text-[#5F5F5F] mt-1 max-w-md mx-auto">
            Complete your attendance and evidence submissions for ongoing or upcoming events in the catalog to receive accredited digital certificates.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {earnedCertificates.map(rec => {
            const evt = events.find(e => e.id === rec.eventId);
            return (
              <div
                key={rec.id}
                className="card-antigravity-light p-6 sm:p-7 flex flex-col justify-between space-y-6 relative card-3d-tilt"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#1A1A1A] text-white">
                      {evt?.code}
                    </span>
                    <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>Official Certificate</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1A1A1A] leading-snug">{evt?.title}</h3>
                  
                  <div className="mt-4 p-4 rounded-2xl bg-[#FAFAF8] border border-[#EBEBE6] space-y-2 text-xs text-[#5F5F5F] font-mono">
                    <div className="flex justify-between">
                      <span>Certificate No:</span>
                      <strong className="text-[#1A1A1A] font-bold">{rec.certificateNumber || 'CERT-2026-ALOYSIUS'}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Issued Date:</span>
                      <span className="text-[#1A1A1A]">{rec.issuedDate || formatDate(evt?.startDate || '')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Credit Hours:</span>
                      <span className="text-[#1A1A1A] font-bold">{rec.creditsHours} Hours</span>
                    </div>
                    <div className="flex justify-between truncate pt-1 border-t border-[#EBEBE6]">
                      <span>Hash Verification:</span>
                      <span className="text-[10px] text-[#8E8E8E] truncate max-w-[160px]">{rec.verificationHash || 'SHA-256 Verified'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EBEBE6] flex items-center justify-between">
                  <div className="flex items-center space-x-1.5 text-xs text-emerald-700 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>NAAC Criterion 5 Approved</span>
                  </div>

                  <button
                    onClick={() => onViewEvidence(rec)}
                    className="btn-antigravity-primary px-5 py-2 text-xs flex items-center space-x-2"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
