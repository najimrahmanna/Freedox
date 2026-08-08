import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ParticipationRecord, AttendanceStatus, ParticipantRole } from '../types';
import {
  Users,
  Search,
  UserPlus,
  QrCode,
  CheckCircle2,
  Award,
  FileText,
  Clock,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  X
} from 'lucide-react';
import { formatDate } from '../utils/utils';

interface ParticipantListProps {
  eventId: string;
  onViewEvidence: (record: ParticipationRecord) => void;
  onOpenQRScanner: () => void;
}

export const ParticipantList: React.FC<ParticipantListProps> = ({
  eventId,
  onViewEvidence,
  onOpenQRScanner
}) => {
  const {
    records,
    students,
    events,
    departments,
    programs,
    currentPersona,
    registerStudentForEvent,
    updateRecord,
    issueCertificate
  } = useApp();

  const event = events.find(e => e.id === eventId);
  const eventRecords = records.filter(r => r.eventId === eventId);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [selectedStudentToEnroll, setSelectedStudentToEnroll] = useState<string>('');
  const [selectedRole, setSelectedRole] = useState<ParticipantRole>('Participant');

  const filteredRecords = eventRecords.filter(rec => {
    const student = students.find(s => s.id === rec.studentId);
    const matchesSearch =
      student?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student?.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.qrToken.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || rec.attendanceStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentToEnroll) return;

    const res = registerStudentForEvent(eventId, selectedStudentToEnroll, selectedRole);
    if (res.success) {
      setIsEnrollModalOpen(false);
      setSelectedStudentToEnroll('');
    } else {
      alert(res.message);
    }
  };

  const handleStatusChange = (recordId: string, newStatus: AttendanceStatus) => {
    if (newStatus === 'Completed') {
      issueCertificate(recordId);
    } else {
      updateRecord(recordId, { attendanceStatus: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Roster Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Event Participant Roster</h3>
            <p className="text-xs text-slate-400">
              {eventRecords.length} Students Enrolled • Association Entity (<code className="text-brand-300">ParticipationRecord</code>)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {currentPersona.role === 'faculty' && (
            <>
              <button
                onClick={onOpenQRScanner}
                className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold transition-colors"
              >
                <QrCode className="w-4 h-4" />
                <span>Launch QR Scanner</span>
              </button>

              <button
                onClick={() => setIsEnrollModalOpen(true)}
                className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold transition-colors shadow-md shadow-brand-600/20"
              >
                <UserPlus className="w-4 h-4" />
                <span>Enroll Student</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search participant by name, roll no, or QR token..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="all">All Attendance Statuses</option>
            <option value="Registered">Registered (Pass Generated)</option>
            <option value="Attended">Attended (QR Verified)</option>
            <option value="Completed">Completed (Certificate Issued)</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
      </div>

      {/* Participant Table */}
      {filteredRecords.length === 0 ? (
        <div className="bg-slate-950/40 border border-dashed border-slate-800 rounded-2xl p-8 text-center">
          <Users className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-300">No participants match the filter criteria</p>
        </div>
      ) : (
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3.5">Student Details</th>
                  <th className="px-4 py-3.5">Program & Dept</th>
                  <th className="px-4 py-3.5">Role & Credits</th>
                  <th className="px-4 py-3.5">QR Pass Token</th>
                  <th className="px-4 py-3.5">Attendance Status</th>
                  <th className="px-4 py-3.5 text-right">Evidence & Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredRecords.map(rec => {
                  const student = students.find(s => s.id === rec.studentId);
                  const program = programs.find(p => p.id === student?.programId);
                  const dept = departments.find(d => d.id === student?.departmentId);

                  return (
                    <tr key={rec.id} className="hover:bg-slate-800/40 transition-colors">
                      
                      {/* Student Info */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center space-x-3">
                          <img
                            src={student?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                            alt={student?.name}
                            className="w-8 h-8 rounded-full object-cover border border-slate-700"
                          />
                          <div>
                            <div className="font-bold text-white">{student?.name || 'Unknown Student'}</div>
                            <div className="text-[11px] font-mono text-brand-400">{student?.rollNumber}</div>
                          </div>
                        </div>
                      </td>

                      {/* Program & Dept */}
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-slate-200">{program?.name}</div>
                        <div className="text-[10px] text-slate-400">{dept?.code} • {student?.batchYear}</div>
                      </td>

                      {/* Role & Credits */}
                      <td className="px-4 py-3.5">
                        <span className="inline-block px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                          {rec.role}
                        </span>
                        <div className="text-[10px] text-slate-400 mt-0.5">{rec.creditsHours} Hours Earned</div>
                      </td>

                      {/* QR Token */}
                      <td className="px-4 py-3.5 font-mono text-[11px] text-slate-400">
                        <div className="flex items-center space-x-1">
                          <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="bg-slate-950 px-2 py-1 rounded border border-slate-800">{rec.qrToken}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        {currentPersona.role === 'faculty' ? (
                          <select
                            value={rec.attendanceStatus}
                            onChange={e => handleStatusChange(rec.id, e.target.value as AttendanceStatus)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border focus:outline-none ${
                              rec.attendanceStatus === 'Completed'
                                ? 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                                : rec.attendanceStatus === 'Attended'
                                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                                : rec.attendanceStatus === 'Registered'
                                ? 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                                : 'bg-slate-800 text-slate-400 border-slate-700'
                            }`}
                          >
                            <option value="Registered">Registered</option>
                            <option value="Attended">Attended</option>
                            <option value="Completed">Completed (Issue Cert)</option>
                            <option value="Absent">Absent</option>
                          </select>
                        ) : (
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${
                            rec.attendanceStatus === 'Completed'
                              ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                              : rec.attendanceStatus === 'Attended'
                              ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                              : rec.attendanceStatus === 'Registered'
                              ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}>
                            {rec.attendanceStatus}
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3.5 text-right">
                        {rec.attendanceStatus === 'Completed' ? (
                          <button
                            onClick={() => onViewEvidence(rec)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-brand-600/20 hover:bg-brand-600/30 text-brand-300 border border-brand-500/30 font-semibold transition-colors"
                          >
                            <Award className="w-3.5 h-3.5" />
                            <span>View Certificate</span>
                          </button>
                        ) : currentPersona.role === 'faculty' ? (
                          <button
                            onClick={() => issueCertificate(rec.id)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold shadow-sm transition-colors"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Issue Cert</span>
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-500 italic">Pending Completion</span>
                        )}
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Enroll Student Modal */}
      {isEnrollModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsEnrollModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/50"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">Enroll Student to Event</h3>
            <p className="text-xs text-slate-400 mb-4">Add a student to "{event?.title}" junction roster.</p>

            <form onSubmit={handleEnrollSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Select Student</label>
                <select
                  required
                  value={selectedStudentToEnroll}
                  onChange={e => setSelectedStudentToEnroll(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
                >
                  <option value="">-- Choose Student from Institution Directory --</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Participant Role</label>
                <select
                  value={selectedRole}
                  onChange={e => setSelectedRole(e.target.value as ParticipantRole)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
                >
                  <option value="Participant">Participant</option>
                  <option value="Speaker">Speaker</option>
                  <option value="Student Coordinator">Student Coordinator</option>
                  <option value="Presenter">Presenter</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsEnrollModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold rounded-xl shadow-md"
                >
                  Confirm Enrollment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
