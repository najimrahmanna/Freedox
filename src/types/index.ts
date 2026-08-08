export type EventType = 'Workshop' | 'Seminar' | 'Conference' | 'Training Event' | 'Certification';
export type EventMode = 'Online' | 'Offline' | 'Hybrid';
export type EventStatus = 'Upcoming' | 'Ongoing' | 'Completed';
export type AttendanceStatus = 'Registered' | 'Attended' | 'Completed' | 'Absent';
export type ParticipantRole = 'Participant' | 'Speaker' | 'Student Coordinator' | 'Presenter';
export type EvidenceType = 'Certificate PDF' | 'Geo-tagged Photo' | 'Attendance Roster' | 'Registration Confirmation';

// Common Core Conceptual Entities
export interface Institution {
  id: string;
  code: string;
  name: string;
  accreditationGrade: string;
}

export interface Department {
  id: string;
  code: string;
  name: string;
  headOfDepartment: string;
}

export interface Program {
  id: string;
  code: string;
  name: string;
  departmentId: string;
  degreeLevel: string;
  durationYears: number;
}

export interface AcademicYear {
  id: string;
  label: string;
  isCurrent: boolean;
}

export interface Semester {
  id: string;
  termNumber: number;
  label: string;
  academicYearId: string;
}

export interface Faculty {
  id: string;
  facultyIdNumber: string;
  name: string;
  designation: string;
  departmentId: string;
  email: string;
  avatar: string;
}

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  programId: string;
  departmentId: string;
  currentSemesterId: string;
  batchYear: string;
  avatar: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  departmentId: string;
  credits: number;
}

// Vertical Extension Entities
export interface Event {
  id: string;
  code: string;
  title: string;
  eventType: EventType;
  organizer: string;
  organizerId?: string;
  organizerType: 'Faculty' | 'Department' | 'External Partner' | 'Student Cell';
  startDate: string;
  endDate: string;
  time: string;
  durationHours: number;
  mode: EventMode;
  venue: string;
  description: string;
  academicYearId: string;
  departmentId: string;
  capacity: number;
  status: EventStatus;
  tags: string[];
}

// Junction Entity: Association between Student and Event
export interface ParticipationRecord {
  id: string;
  eventId: string;
  studentId: string;
  registrationDate: string;
  checkInTime?: string;
  attendanceStatus: AttendanceStatus;
  qrToken: string;
  role: ParticipantRole;
  creditsHours: number;
  certificateNumber?: string;
  verificationHash?: string;
  evidenceType?: EvidenceType;
  evidenceUrl?: string;
  issuedDate?: string;
  feedbackRating?: number;
  remarks?: string;
}

// Authentication & Persona Types
export type UserRole = 'faculty' | 'student';

export interface UserPersona {
  id: string;
  username: string;
  password: string;
  name: string;
  role: UserRole;
  title: string;
  email: string;
  avatar: string;
  studentId?: string;
  facultyId?: string;
  departmentId?: string;
  programId?: string;
}

// Analytics Reports Summary
export interface ProgramParticipationSummary {
  programId: string;
  programName: string;
  programCode: string;
  totalStudents: number;
  totalParticipations: number;
  completedCertifications: number;
  totalHoursEarned: number;
}

export interface CategoryParticipationSummary {
  category: EventType;
  totalEvents: number;
  totalParticipants: number;
  completedCount: number;
}
