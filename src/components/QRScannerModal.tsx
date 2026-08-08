import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, QrCode, CheckCircle2, AlertCircle, Sparkles, Camera, ArrowRight, UserCheck } from 'lucide-react';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({ isOpen, onClose }) => {
  const { checkInByQR, records, students, events } = useApp();

  const [inputToken, setInputToken] = useState('');
  const [scanResult, setScanResult] = useState<{
    success: boolean;
    message: string;
    studentName?: string;
    eventTitle?: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleScan = (tokenToScan: string) => {
    const res = checkInByQR(tokenToScan);
    setScanResult({
      success: res.success,
      message: res.message,
      studentName: res.student?.name,
      eventTitle: res.event?.title
    });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputToken.trim()) return;
    handleScan(inputToken);
  };

  // Get active registered records for 1-click demo scanning
  const pendingRecords = records.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={() => { setScanResult(null); onClose(); }}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Live Attendance QR Scanner</h2>
            <p className="text-xs text-slate-400">Scan student event pass QR code for instant attendance check-in.</p>
          </div>
        </div>

        {/* Camera Visualizer Frame */}
        <div className="relative bg-slate-950 rounded-2xl border-2 border-dashed border-emerald-500/30 p-8 text-center my-4 overflow-hidden">
          <div className="w-40 h-40 border-2 border-emerald-400 rounded-2xl mx-auto relative flex items-center justify-center bg-emerald-950/20">
            <QrCode className="w-24 h-24 text-emerald-400/40 animate-pulse" />
            
            {/* Laser Scan Animation Bar */}
            <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399] animate-[bounce_2s_infinite]"></div>
          </div>
          <p className="text-xs text-emerald-400/80 font-medium mt-3">Align Student Pass QR Code inside scanner frame</p>
        </div>

        {/* Result Banner */}
        {scanResult && (
          <div
            className={`p-4 rounded-xl border mb-4 text-xs space-y-1 animate-in fade-in duration-200 ${
              scanResult.success
                ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/80 border-rose-500/40 text-rose-200'
            }`}
          >
            <div className="flex items-center space-x-2 font-bold text-sm">
              {scanResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertCircle className="w-4 h-4 text-rose-400" />}
              <span>{scanResult.success ? 'Attendance Verified!' : 'Verification Failed'}</span>
            </div>
            <p>{scanResult.message}</p>
          </div>
        )}

        {/* Manual Input Form */}
        <form onSubmit={handleFormSubmit} className="space-y-3">
          <label className="block text-xs font-semibold text-slate-300">Manual Pass Token Entry</label>
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="e.g. PASS-EVT1-STU1-F982"
              value={inputToken}
              onChange={e => setInputToken(e.target.value)}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition-colors"
            >
              Verify
            </button>
          </div>
        </form>

        {/* 1-Click Demo Shortcut Tokens */}
        <div className="mt-5 pt-4 border-t border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-2">
            Quick Test Scan Shortcuts (Registered Passes)
          </span>
          <div className="flex flex-wrap gap-2">
            {pendingRecords.map(rec => {
              const student = students.find(s => s.id === rec.studentId);
              return (
                <button
                  key={rec.id}
                  onClick={() => handleScan(rec.qrToken)}
                  className="px-2.5 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 rounded-lg text-[10px] font-mono text-emerald-400 transition-colors flex items-center space-x-1"
                >
                  <span>{student?.name.split(' ')[0]}</span>
                  <span className="text-slate-600">({rec.qrToken.slice(0, 9)}...)</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
