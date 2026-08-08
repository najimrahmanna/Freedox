import React from 'react';
import { useApp } from '../context/AppContext';
import { ProgramParticipationSummary, CategoryParticipationSummary, EventType } from '../types';
import {
  BarChart3,
  Download,
  Award,
  Users,
  Building2,
  PieChart,
  FileSpreadsheet,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Globe,
  School
} from 'lucide-react';
import { exportToCSV } from '../utils/utils';

export const AnalyticsDashboard: React.FC = () => {
  const {
    events,
    records,
    students,
    programs,
    departments,
    mockInstitution
  } = useApp();

  const programSummaries: ProgramParticipationSummary[] = programs.map(program => {
    const programStudents = students.filter(s => s.programId === program.id);
    const studentIds = programStudents.map(s => s.id);
    
    const programRecords = records.filter(r => studentIds.includes(r.studentId));
    const completedRecords = programRecords.filter(r => r.attendanceStatus === 'Completed');
    const totalHours = programRecords
      .filter(r => r.attendanceStatus === 'Completed' || r.attendanceStatus === 'Attended')
      .reduce((acc, r) => acc + r.creditsHours, 0);

    return {
      programId: program.id,
      programName: program.name,
      programCode: program.code,
      totalStudents: programStudents.length,
      totalParticipations: programRecords.length,
      completedCertifications: completedRecords.length,
      totalHoursEarned: totalHours
    };
  });

  const categories: EventType[] = ['Workshop', 'Seminar', 'Conference', 'Training Event', 'Certification'];
  
  const categorySummaries: CategoryParticipationSummary[] = categories.map(cat => {
    const categoryEvents = events.filter(e => e.eventType === cat);
    const catEventIds = categoryEvents.map(e => e.id);
    const catRecords = records.filter(r => catEventIds.includes(r.eventId));
    const completed = catRecords.filter(r => r.attendanceStatus === 'Completed');

    return {
      category: cat,
      totalEvents: categoryEvents.length,
      totalParticipants: catRecords.length,
      completedCount: completed.length
    };
  });

  const offlineEvents = events.filter(e => e.mode === 'Offline').length;
  const onlineEvents = events.filter(e => e.mode === 'Online').length;
  const hybridEvents = events.filter(e => e.mode === 'Hybrid').length;

  const handleExportCSV = () => {
    const csvRows = records.map(r => {
      const student = students.find(s => s.id === r.studentId);
      const event = events.find(e => e.id === r.eventId);
      const program = programs.find(p => p.id === student?.programId);
      
      return {
        'Record ID': r.id,
        'Student Name': student?.name || '',
        'Roll Number': student?.rollNumber || '',
        'Program': program?.name || '',
        'Event Code': event?.code || '',
        'Event Title': event?.title || '',
        'Event Category': event?.eventType || '',
        'Organizer': event?.organizer || '',
        'Mode': event?.mode || '',
        'Date': event?.startDate || '',
        'Role': r.role,
        'Credit Hours': r.creditsHours,
        'Attendance Status': r.attendanceStatus,
        'Certificate Number': r.certificateNumber || 'N/A',
        'Verification Hash': r.verificationHash || 'N/A'
      };
    });

    exportToCSV(`FreeDox_St_Aloysius_NAAC_Report_2026`, csvRows);
  };

  const maxProgramParticipations = Math.max(...programSummaries.map(p => p.totalParticipations), 1);

  return (
    <div className="space-y-8 pb-12 font-sans">
      
      {/* Dashboard Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-antigravity-light p-6 sm:p-8 rounded-[2.5rem] relative overflow-hidden">
        
        {/* Particle Accent */}
        <div className="absolute top-4 right-10 w-2.5 h-2.5 rounded-full bg-red-400 animate-particle-drift-1"></div>
        <div className="absolute top-10 right-28 w-2 h-2 rounded-full bg-amber-400 animate-particle-drift-2"></div>

        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center font-black shadow-md">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A1A] tracking-tight">
                NAAC & NBA Accreditation Reports
              </h1>
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest px-3 py-0.5 rounded-full bg-[#1A1A1A] text-white">
                Audited
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5F5F5F]">FreeDox St Aloysius Institutional Analytics Suite</p>
          </div>
        </div>

        <button
          onClick={handleExportCSV}
          className="btn-antigravity-primary px-6 py-3.5 text-xs flex items-center space-x-2"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export NAAC Compliance Report (CSV)</span>
        </button>
      </div>

      {/* Program Participation Summary */}
      <div className="card-antigravity-light rounded-[2.5rem] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#1A1A1A] flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-[#1A1A1A]" />
            <span>Participation by Program (Minimum Expected Output)</span>
          </h2>
          <p className="text-xs text-[#5F5F5F] mt-1">Student enrollments, completion rates, and credit hours across academic programs.</p>
        </div>

        {/* Bar Visualizer */}
        <div className="space-y-4 pt-2">
          {programSummaries.map(prog => {
            const percentage = Math.round((prog.totalParticipations / maxProgramParticipations) * 100);
            return (
              <div key={prog.programId} className="space-y-1.5 bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
                <div className="flex justify-between text-xs font-bold font-mono text-[#1A1A1A]">
                  <span>{prog.programName} ({prog.programCode})</span>
                  <span>{prog.totalParticipations} Participations • {prog.totalHoursEarned} Hrs</span>
                </div>

                <div className="w-full h-3 bg-[#EBEBE6] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1A1A1A] rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(percentage, 8)}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-[11px] text-[#5F5F5F] font-mono pt-1">
                  <span>Enrolled Students: {prog.totalStudents}</span>
                  <span className="text-[#1A1A1A] font-bold">{prog.completedCertifications} Verified Certificates Issued</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Program Table */}
        <div className="border border-[#EBEBE6] rounded-2xl overflow-hidden mt-6">
          <table className="w-full text-left text-xs text-[#5F5F5F] font-mono">
            <thead className="bg-[#FAFAF8] text-[#1A1A1A] font-bold uppercase tracking-wider border-b border-[#EBEBE6]">
              <tr>
                <th className="px-4 py-3.5">Academic Program</th>
                <th className="px-4 py-3.5">Total Students</th>
                <th className="px-4 py-3.5">Total Participations</th>
                <th className="px-4 py-3.5">Certifications Issued</th>
                <th className="px-4 py-3.5 text-right">Credit Hours Earned</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBEBE6]">
              {programSummaries.map(prog => (
                <tr key={prog.programId} className="hover:bg-[#FAFAF8]">
                  <td className="px-4 py-3.5 font-bold text-[#1A1A1A] font-sans">{prog.programName}</td>
                  <td className="px-4 py-3.5">{prog.totalStudents}</td>
                  <td className="px-4 py-3.5 font-bold text-[#1A1A1A]">{prog.totalParticipations}</td>
                  <td className="px-4 py-3.5 text-[#1A1A1A] font-bold">{prog.completedCertifications}</td>
                  <td className="px-4 py-3.5 text-right font-mono font-bold text-[#1A1A1A]">{prog.totalHoursEarned} Hrs</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grid Section 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Category Breakdown */}
        <div className="card-antigravity-light rounded-[2.5rem] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#1A1A1A] flex items-center space-x-2">
              <PieChart className="w-5 h-5 text-[#1A1A1A]" />
              <span>Participation by Category</span>
            </h2>
            <p className="text-xs text-[#5F5F5F] mt-1">Distribution across Workshops, Seminars, Conferences, and Certifications.</p>
          </div>

          <div className="space-y-3">
            {categorySummaries.map(cat => (
              <div key={cat.category} className="flex items-center justify-between p-4 rounded-2xl bg-[#FAFAF8] border border-[#EBEBE6]">
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-[#1A1A1A]">{cat.category}</span>
                  <span className="text-xs text-[#5F5F5F] block font-mono">{cat.totalEvents} Events Conducted</span>
                </div>
                <div className="text-right font-mono">
                  <span className="text-sm font-black text-[#1A1A1A] block">{cat.totalParticipants} Participants</span>
                  <span className="text-[11px] text-emerald-700 font-bold">{cat.completedCount} Completed</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event Mode Breakdown */}
        <div className="card-antigravity-light rounded-[2.5rem] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#1A1A1A] flex items-center space-x-2">
              <Globe className="w-5 h-5 text-[#1A1A1A]" />
              <span>Event Mode Distribution</span>
            </h2>
            <p className="text-xs text-[#5F5F5F] mt-1">Breakdown of virtual vs physical campus events.</p>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
              <span className="text-xs text-[#5F5F5F] block font-mono uppercase font-bold">Offline</span>
              <span className="text-3xl font-black text-[#1A1A1A] mt-1 block">{offlineEvents}</span>
              <span className="text-[10px] text-[#8E8E8E] block">Events</span>
            </div>
            <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
              <span className="text-xs text-[#5F5F5F] block font-mono uppercase font-bold">Online</span>
              <span className="text-3xl font-black text-[#1A1A1A] mt-1 block">{onlineEvents}</span>
              <span className="text-[10px] text-[#8E8E8E] block">Events</span>
            </div>
            <div className="bg-[#FAFAF8] p-4 rounded-2xl border border-[#EBEBE6]">
              <span className="text-xs text-[#5F5F5F] block font-mono uppercase font-bold">Hybrid</span>
              <span className="text-3xl font-black text-[#1A1A1A] mt-1 block">{hybridEvents}</span>
              <span className="text-[10px] text-[#8E8E8E] block">Events</span>
            </div>
          </div>

          <div className="bg-[#1A1A1A] text-white rounded-2xl p-5 flex items-start space-x-3 text-xs">
            <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-white font-bold uppercase tracking-wider">NAAC Criterion 5 & NBA Compliance Ready</strong>
              <p className="mt-0.5 text-white/70 font-mono text-[11px]">
                Relational entity integrity with SHA-256 certificate hashes and exportable CSV evidence.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
