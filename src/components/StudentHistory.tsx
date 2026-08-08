import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ParticipationRecord, Student } from '../types';
import {
  UserCheck,
  Search,
  Award,
  Clock,
  Calendar,
  Building2,
  FileCheck,
  Download,
  Sparkles,
  QrCode,
  CheckCircle2,
  BookOpen,
  Filter,
  Users,
  GraduationCap
} from 'lucide-react';
import { formatDate } from '../utils/utils';

interface StudentHistoryProps {
  onViewEvidence: (record: ParticipationRecord) => void;
  onOpenQRPass: (record: ParticipationRecord) => void;
}

export const StudentHistory: React.FC<StudentHistoryProps> = ({
  onViewEvidence,
  onOpenQRPass
}) => {
  const {
    students,
    selectedStudentId,
    setSelectedStudentId,
    records,
    events,
    programs,
    departments,
    currentPersona
  } = useApp();

  const [studentSearch, setStudentSearch] = useState('');

  // Active student selection logic
  const isFaculty = currentPersona.role === 'faculty';
  const defaultStudentId = isFaculty
    ? (selectedStudentId || students[0].id)
    : (currentPersona.studentId || students[0].id);

  const currentStudent = students.find(s => s.id === defaultStudentId) || students[0];
  const program = programs.find(p => p.id === currentStudent?.programId);
  const dept = departments.find(d => d.id === currentStudent?.departmentId);

  const studentRecords = records.filter(r => r.studentId === currentStudent?.id);

  const totalHours = studentRecords
    .filter(r => r.attendanceStatus === 'Completed' || r.attendanceStatus === 'Attended')
    .reduce((acc, r) => acc + r.creditsHours, 0);

  const completedCerts = studentRecords.filter(r => r.attendanceStatus === 'Completed');

  // Filter students for search bar
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(studentSearch.toLowerCase()) ||
    s.email.toLowerCase().includes(studentSearch.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12 font-sans">
      
      {/* PROMINENT SEARCH BAR HEADER FOR STUDENT PORTFOLIOS */}
      <div className="card-antigravity-light p-6 sm:p-8 rounded-[2.5rem] relative overflow-hidden space-y-6">
        
        {/* Background Confetti Elements */}
        <div className="absolute top-4 right-10 w-2.5 h-2.5 rounded-full bg-red-400 animate-particle-drift-1"></div>
        <div className="absolute top-8 right-24 w-2 h-2 rounded-full bg-amber-400 animate-particle-drift-2"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#1A1A1A] text-white text-xs font-bold font-mono">
              <Users className="w-3.5 h-3.5" />
              <span>{isFaculty ? 'Faculty Admin — All Student Directory' : 'Student Portfolio Vault'}</span>
            </div>
            <h1 className="text-3xl font-extrabold text-[#1A1A1A] tracking-tight">
              Student Portfolios & Credit Timeline
            </h1>
            <p className="text-xs sm:text-sm text-[#5F5F5F]">
              Search and inspect student participation records, credit hours, and verified evidence.
            </p>
          </div>

          <div className="bg-[#FAFAF8] px-4 py-2 rounded-full border border-[#EBEBE6] text-xs text-[#5F5F5F] font-mono font-bold self-start md:self-auto">
            Showing: <span className="text-[#1A1A1A]">{currentStudent?.name}</span> ({currentStudent?.rollNumber})
          </div>
        </div>

        {/* PROMINENT SEARCH BAR INPUT */}
        <div className="relative">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-[#8E8E8E] absolute left-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search all students by name, roll number, email, or department..."
              value={studentSearch}
              onChange={e => setStudentSearch(e.target.value)}
              className="w-full antigravity-pill-input pl-14 pr-6 py-4 text-sm text-[#1A1A1A] placeholder:text-[#8E8E8E] shadow-md"
            />
          </div>

          {/* Search Dropdown Results / All Student Selector */}
          {studentSearch.trim() !== '' && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#EBEBE6] rounded-3xl overflow-hidden shadow-2xl z-30 max-h-60 overflow-y-auto">
              {filteredStudents.length === 0 ? (
                <div className="p-4 text-xs text-center text-[#8E8E8E]">No students match your query</div>
              ) : (
                filteredStudents.map(s => {
                  const sProg = programs.find(p => p.id === s.programId);
                  return (
                    <div
                      key={s.id}
                      onClick={() => { setSelectedStudentId(s.id); setStudentSearch(''); }}
                      className="p-3.5 px-5 hover:bg-[#FAFAF8] cursor-pointer flex items-center justify-between border-b border-[#EBEBE6] last:border-0 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <img src={s.avatar} alt={s.name} className="w-7 h-7 rounded-full object-cover border border-[#EBEBE6]" />
                        <div>
                          <div className="text-xs font-bold text-[#1A1A1A]">{s.name}</div>
                          <div className="text-[10px] text-[#5F5F5F] font-mono">{sProg?.name}</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#1A1A1A] text-white">
                        {s.rollNumber}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* ALL STUDENTS QUICK CHIPS (FACULTY ADMIN BROWSER) */}
        {isFaculty && (
          <div className="pt-2 border-t border-[#EBEBE6]">
            <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#8E8E8E] mb-2">
              Browse All Students ({students.length}):
            </div>
            <div className="flex flex-wrap gap-2">
              {students.map(s => {
                const isSelected = s.id === currentStudent?.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedStudentId(s.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all flex items-center space-x-2 ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-white shadow-md'
                        : 'bg-[#FAFAF8] text-[#5F5F5F] border border-[#EBEBE6] hover:text-[#1A1A1A] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <img src={s.avatar} alt={s.name} className="w-4 h-4 rounded-full object-cover" />
                    <span>{s.name}</span>
                    <span className="font-mono text-[10px] opacity-75">({s.rollNumber})</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* SELECTED STUDENT PROFILE CARD */}
      <div className="card-antigravity-light rounded-[2.5rem] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          
          <div className="flex items-center space-x-4">
            <img
              src={currentStudent?.avatar}
              alt={currentStudent?.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#1A1A1A] shadow-md"
            />
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-extrabold text-[#1A1A1A]">{currentStudent?.name}</h2>
                <span className="font-mono text-xs font-bold px-3 py-0.5 rounded-full bg-[#1A1A1A] text-white">
                  {currentStudent?.rollNumber}
                </span>
              </div>
              <p className="text-xs text-[#5F5F5F] font-mono">
                {program?.name} • {dept?.name}
              </p>
              <p className="text-[11px] text-[#8E8E8E] font-mono">
                Batch: {currentStudent?.batchYear} • Email: {currentStudent?.email}
              </p>
            </div>
          </div>

          {/* Credit Metrics */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6] min-w-[120px] text-center flex-1 sm:flex-initial">
              <span className="text-xs text-[#5F5F5F] font-mono uppercase block font-bold">Total Hours</span>
              <span className="text-2xl font-black text-[#1A1A1A]">{totalHours} <span className="text-xs font-normal text-[#8E8E8E]">Hrs</span></span>
            </div>
            <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6] min-w-[120px] text-center flex-1 sm:flex-initial">
              <span className="text-xs text-[#5F5F5F] font-mono uppercase block font-bold">Certificates</span>
              <span className="text-2xl font-black text-[#1A1A1A]">{completedCerts.length} <span className="text-xs font-normal text-[#8E8E8E]">Issued</span></span>
            </div>
            <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6] min-w-[120px] text-center flex-1 sm:flex-initial">
              <span className="text-xs text-[#5F5F5F] font-mono uppercase block font-bold">Events</span>
              <span className="text-2xl font-black text-[#1A1A1A]">{studentRecords.length} <span className="text-xs font-normal text-[#8E8E8E]">Attended</span></span>
            </div>
          </div>

        </div>
      </div>

      {/* PARTICIPATION TIMELINE */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-[#1A1A1A] flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-[#1A1A1A]" />
          <span>Participation History & Accredited Evidence ({studentRecords.length})</span>
        </h3>

        {studentRecords.length === 0 ? (
          <div className="card-antigravity-light rounded-3xl p-12 text-center border border-[#EBEBE6]">
            <UserCheck className="w-12 h-12 text-[#8E8E8E] mx-auto mb-3" />
            <h4 className="text-base font-bold text-[#1A1A1A]">No participation records found</h4>
            <p className="text-xs text-[#5F5F5F] mt-1">Enroll in upcoming workshops or seminars from the Events Catalog.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {studentRecords.map(rec => {
              const event = events.find(e => e.id === rec.eventId);
              return (
                <div
                  key={rec.id}
                  className="card-antigravity-light p-6 rounded-3xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 card-3d-tilt"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-mono font-bold px-3 py-0.5 rounded-full bg-[#1A1A1A] text-white">
                        {event?.code}
                      </span>
                      <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-[#FAFAF8] text-[#1A1A1A] border border-[#EBEBE6]">
                        {event?.eventType}
                      </span>
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-emerald-300 bg-emerald-50 text-emerald-800">
                        {rec.attendanceStatus}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-[#1A1A1A]">{event?.title}</h4>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#5F5F5F] font-mono">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5 text-[#1A1A1A]" />
                        <span>{formatDate(event?.startDate || '')} • {rec.creditsHours} Hours</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Building2 className="w-3.5 h-3.5 text-[#8E8E8E]" />
                        <span>{event?.organizer}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <UserCheck className="w-3.5 h-3.5 text-[#8E8E8E]" />
                        <span>Role: <strong className="text-[#1A1A1A]">{rec.role}</strong></span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 self-end md:self-center">
                    <button
                      onClick={() => onOpenQRPass(rec)}
                      className="btn-antigravity-secondary px-4 py-2 text-xs flex items-center space-x-1.5"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>View Pass</span>
                    </button>

                    {rec.attendanceStatus === 'Completed' && (
                      <button
                        onClick={() => onViewEvidence(rec)}
                        className="btn-antigravity-primary px-5 py-2 text-xs flex items-center space-x-1.5"
                      >
                        <Award className="w-4 h-4" />
                        <span>View Certificate</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
