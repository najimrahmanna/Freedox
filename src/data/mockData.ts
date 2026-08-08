import {
  Institution,
  Department,
  Program,
  AcademicYear,
  Semester,
  Faculty,
  Student,
  Event,
  ParticipationRecord,
  UserPersona
} from '../types';
import { generateQRToken, generateCertificateHash } from '../utils/utils';

// Basic Contacts Silhouette Avatar Data URL (Universal Neutral Contact Profile Image)
export const BASIC_CONTACT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23EBEBE6"/><circle cx="50" cy="38" r="20" fill="%231A1A1A"/><path d="M50 62c-22 0-35 12-35 26v4h70v-4c0-14-13-26-35-26z" fill="%231A1A1A"/></svg>`;

export const mockInstitution: Institution = {
  id: 'INST-01',
  code: 'ST-ALOYSIUS',
  name: 'FreeDox St Aloysius Institute of Technology & Management',
  accreditationGrade: 'NAAC A++ Grade (CGPA 3.78/4.00)'
};

export const mockDepartments: Department[] = [
  { id: 'DEPT-CSE', code: 'CSE', name: 'Computer Science & Engineering', headOfDepartment: 'Melbin & E Vishnu Vijayan' },
  { id: 'DEPT-ECE', code: 'ECE', name: 'Electronics & Communication Engineering', headOfDepartment: 'Rishy & Hisham' },
  { id: 'DEPT-MBA', code: 'MBA', name: 'Department of Management Studies', headOfDepartment: 'Prof. Robert Vance' },
  { id: 'DEPT-MECH', code: 'MECH', name: 'Mechanical & Automation Engineering', headOfDepartment: 'Dr. Marcus Brody' }
];

export const mockPrograms: Program[] = [
  { id: 'PRG-CSE', code: 'BTECH-CSE', name: 'B.Tech Computer Science & Engineering', departmentId: 'DEPT-CSE', degreeLevel: 'B.Tech', durationYears: 4 },
  { id: 'PRG-ECE', code: 'BTECH-ECE', name: 'B.Tech Electronics & Communication', departmentId: 'DEPT-ECE', degreeLevel: 'B.Tech', durationYears: 4 },
  { id: 'PRG-MBA', code: 'MBA-GEN', name: 'Master of Business Administration', departmentId: 'DEPT-MBA', degreeLevel: 'MBA', durationYears: 2 },
  { id: 'PRG-MECH', code: 'BTECH-MECH', name: 'B.Tech Mechanical Engineering', departmentId: 'DEPT-MECH', degreeLevel: 'B.Tech', durationYears: 4 }
];

export const mockAcademicYears: AcademicYear[] = [
  { id: 'AY-2025-26', label: '2025 - 2026', isCurrent: true },
  { id: 'AY-2024-25', label: '2024 - 2025', isCurrent: false }
];

export const mockSemesters: Semester[] = [
  { id: 'SEM-05', termNumber: 5, label: 'Semester V (Fall 2026)', academicYearId: 'AY-2025-26' },
  { id: 'SEM-03', termNumber: 3, label: 'Semester III (Fall 2026)', academicYearId: 'AY-2025-26' },
  { id: 'SEM-07', termNumber: 7, label: 'Semester VII (Fall 2026)', academicYearId: 'AY-2025-26' }
];

export const mockFaculty: Faculty[] = [
  {
    id: 'FAC-101',
    facultyIdNumber: '25191105',
    name: 'Melbin',
    designation: 'Professor & HOD (CSE)',
    departmentId: 'DEPT-CSE',
    email: 'melbin@staloysius.edu',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'FAC-102',
    facultyIdNumber: '25191106',
    name: 'Rishy',
    designation: 'Associate Professor & Event Coordinator',
    departmentId: 'DEPT-ECE',
    email: 'rishy@staloysius.edu',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'FAC-103',
    facultyIdNumber: '25191114',
    name: 'E Vishnu Vijayan',
    designation: 'Professor & Dean of Student Affairs',
    departmentId: 'DEPT-CSE',
    email: 'vishnu.vijayan@staloysius.edu',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'FAC-104',
    facultyIdNumber: '25190130',
    name: 'Hisham',
    designation: 'Associate Professor & Technical Convener',
    departmentId: 'DEPT-ECE',
    email: 'hisham@staloysius.edu',
    avatar: BASIC_CONTACT_AVATAR
  }
];

export const mockStudents: Student[] = [
  {
    id: 'STU-101',
    rollNumber: '25191103',
    name: 'Thejes',
    email: 'thejes@student.staloysius.edu',
    programId: 'PRG-CSE',
    departmentId: 'DEPT-CSE',
    currentSemesterId: 'SEM-05',
    batchYear: '2023-2027',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'STU-102',
    rollNumber: '25191102',
    name: 'Nithin',
    email: 'nithin@student.staloysius.edu',
    programId: 'PRG-MBA',
    departmentId: 'DEPT-MBA',
    currentSemesterId: 'SEM-03',
    batchYear: '2024-2026',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'STU-103',
    rollNumber: '25191104',
    name: 'Shashi',
    email: 'shashi@student.staloysius.edu',
    programId: 'PRG-ECE',
    departmentId: 'DEPT-ECE',
    currentSemesterId: 'SEM-05',
    batchYear: '2023-2027',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'STU-104',
    rollNumber: '25191119',
    name: 'Jerald',
    email: 'jerald@student.staloysius.edu',
    programId: 'PRG-CSE',
    departmentId: 'DEPT-CSE',
    currentSemesterId: 'SEM-05',
    batchYear: '2023-2027',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'STU-105',
    rollNumber: '25191133',
    name: 'Najim',
    email: 'najim@student.staloysius.edu',
    programId: 'PRG-MBA',
    departmentId: 'DEPT-MBA',
    currentSemesterId: 'SEM-03',
    batchYear: '2024-2026',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'STU-106',
    rollNumber: '25191101',
    name: 'Anandhu',
    email: 'anandhu@student.staloysius.edu',
    programId: 'PRG-ECE',
    departmentId: 'DEPT-ECE',
    currentSemesterId: 'SEM-05',
    batchYear: '2023-2027',
    avatar: BASIC_CONTACT_AVATAR
  }
];

// COMPLETE CREDENTIALS DATASET FOR ALL USER ACCOUNTS (UNIFIED BASIC CONTACT AVATAR)
export const mockPersonas: UserPersona[] = [
  // Student Portal Accounts
  {
    id: 'PER-STU-THEJES',
    username: 'Thejes',
    password: '25191103',
    name: 'Thejes',
    role: 'student',
    title: 'Student — B.Tech CSE (Roll: 25191103)',
    email: 'thejes@student.staloysius.edu',
    studentId: 'STU-101',
    departmentId: 'DEPT-CSE',
    programId: 'PRG-CSE',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-STU-NITHIN',
    username: 'Nithin',
    password: '25191102',
    name: 'Nithin',
    role: 'student',
    title: 'Student — MBA (Roll: 25191102)',
    email: 'nithin@student.staloysius.edu',
    studentId: 'STU-102',
    departmentId: 'DEPT-MBA',
    programId: 'PRG-MBA',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-STU-SHASHI',
    username: 'Shashi',
    password: '25191104',
    name: 'Shashi',
    role: 'student',
    title: 'Student — B.Tech ECE (Roll: 25191104)',
    email: 'shashi@student.staloysius.edu',
    studentId: 'STU-103',
    departmentId: 'DEPT-ECE',
    programId: 'PRG-ECE',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-STU-JERALD',
    username: 'Jerald',
    password: '25191119',
    name: 'Jerald',
    role: 'student',
    title: 'Student — B.Tech CSE (Roll: 25191119)',
    email: 'jerald@student.staloysius.edu',
    studentId: 'STU-104',
    departmentId: 'DEPT-CSE',
    programId: 'PRG-CSE',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-STU-NAJIM',
    username: 'Najim',
    password: '25191133',
    name: 'Najim',
    role: 'student',
    title: 'Student — MBA (Roll: 25191133)',
    email: 'najim@student.staloysius.edu',
    studentId: 'STU-105',
    departmentId: 'DEPT-MBA',
    programId: 'PRG-MBA',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-STU-ANANDHU',
    username: 'Anandhu',
    password: '25191101',
    name: 'Anandhu',
    role: 'student',
    title: 'Student — B.Tech ECE (Roll: 25191101)',
    email: 'anandhu@student.staloysius.edu',
    studentId: 'STU-106',
    departmentId: 'DEPT-ECE',
    programId: 'PRG-ECE',
    avatar: BASIC_CONTACT_AVATAR
  },

  // Faculty Admin Accounts
  {
    id: 'PER-FAC-MELBIN',
    username: 'Melbin',
    password: '25191105',
    name: 'Melbin',
    role: 'faculty',
    title: 'HOD Computer Science & Event Director',
    email: 'melbin@staloysius.edu',
    facultyId: 'FAC-101',
    departmentId: 'DEPT-CSE',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-FAC-RISHY',
    username: 'Rishy',
    password: '25191106',
    name: 'Rishy',
    role: 'faculty',
    title: 'Associate Professor & Event Coordinator',
    email: 'rishy@staloysius.edu',
    facultyId: 'FAC-102',
    departmentId: 'DEPT-ECE',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-FAC-VISHNU',
    username: 'E Vishnu Vijayan',
    password: '25191114',
    name: 'E Vishnu Vijayan',
    role: 'faculty',
    title: 'Professor & Dean of Student Affairs',
    email: 'vishnu.vijayan@staloysius.edu',
    facultyId: 'FAC-103',
    departmentId: 'DEPT-CSE',
    avatar: BASIC_CONTACT_AVATAR
  },
  {
    id: 'PER-FAC-HISHAM',
    username: 'Hisham',
    password: '25190130',
    name: 'Hisham',
    role: 'faculty',
    title: 'Associate Professor & Technical Convener',
    email: 'hisham@staloysius.edu',
    facultyId: 'FAC-104',
    departmentId: 'DEPT-ECE',
    avatar: BASIC_CONTACT_AVATAR
  }
];

export const mockEvents: Event[] = [
  {
    id: 'EVT-101',
    code: 'WKSP-CSE-2026-01',
    title: 'AI & Deep Learning Hands-on Workshop 2026',
    eventType: 'Workshop',
    organizer: 'Melbin & E Vishnu Vijayan (Dept of CSE)',
    organizerId: 'FAC-101',
    organizerType: 'Faculty',
    startDate: '2026-08-25',
    endDate: '2026-08-27',
    time: '09:30 AM - 04:30 PM',
    durationHours: 18,
    mode: 'Online',
    venue: 'Google Meet & Colab Virtual Lab',
    description: 'Comprehensive 3-day workshop on Neural Networks, Transformer Architectures, PyTorch Model Training, and Edge Deployment for CS/IT students.',
    academicYearId: 'AY-2025-26',
    departmentId: 'DEPT-CSE',
    capacity: 120,
    status: 'Upcoming',
    tags: ['Artificial Intelligence', 'PyTorch', 'Deep Learning', 'NAAC Accredited']
  },
  {
    id: 'EVT-102',
    code: 'TRN-CSE-2026-04',
    title: 'Cloud Architecture & DevOps Masterclass',
    eventType: 'Training Event',
    organizer: 'Dept of CSE & AWS Academy Cell',
    organizerType: 'Department',
    startDate: '2026-09-10',
    endDate: '2026-09-12',
    time: '10:00 AM - 05:00 PM',
    durationHours: 20,
    mode: 'Offline',
    venue: 'Auditorium Block B, Room 302',
    description: 'Hands-on training session covering Kubernetes clusters, Docker containerization, AWS Cloud Infrastructure, and CI/CD pipelines.',
    academicYearId: 'AY-2025-26',
    departmentId: 'DEPT-CSE',
    capacity: 75,
    status: 'Upcoming',
    tags: ['AWS', 'Docker', 'Kubernetes', 'DevOps']
  },
  {
    id: 'EVT-103',
    code: 'CONF-ECE-2026-02',
    title: 'International Conference on Sustainable Tech (ICST 2026)',
    eventType: 'Conference',
    organizer: 'Rishy & Hisham (IEEE Student Branch)',
    organizerType: 'Faculty',
    startDate: '2026-10-05',
    endDate: '2026-10-07',
    time: '09:00 AM - 05:30 PM',
    durationHours: 24,
    mode: 'Hybrid',
    venue: 'Main Convention Center & Zoom Live',
    description: 'Premier academic conference presenting peer-reviewed research papers on Green Energy Systems, VLSI Design, Smart Sensors, and 6G Communications.',
    academicYearId: 'AY-2025-26',
    departmentId: 'DEPT-ECE',
    capacity: 250,
    status: 'Upcoming',
    tags: ['IEEE Conference', 'Green Electronics', 'Research Papers', 'VLSI']
  },
  {
    id: 'EVT-104',
    code: 'WKSP-CSE-2026-08',
    title: 'National Cyber Security & Ethical Hacking Bootcamp',
    eventType: 'Workshop',
    organizer: 'Melbin',
    organizerId: 'FAC-101',
    organizerType: 'Faculty',
    startDate: '2026-08-08',
    endDate: '2026-08-09',
    time: '09:00 AM - 04:00 PM',
    durationHours: 14,
    mode: 'Offline',
    venue: 'Advanced Cybersecurity Lab 401',
    description: 'Interactive bootcamp on penetration testing, network forensics, threat intelligence analysis, and OWASP security vulnerability auditing.',
    academicYearId: 'AY-2025-26',
    departmentId: 'DEPT-CSE',
    capacity: 60,
    status: 'Ongoing',
    tags: ['Cybersecurity', 'Ethical Hacking', 'OWASP', 'Hands-on']
  },
  {
    id: 'EVT-105',
    code: 'SEM-MBA-2026-01',
    title: 'Strategic Financial Modeling & Analytics Seminar',
    eventType: 'Seminar',
    organizer: 'Prof. Robert Vance (Dept of MBA)',
    organizerId: 'FAC-102',
    organizerType: 'Faculty',
    startDate: '2026-07-15',
    endDate: '2026-07-15',
    time: '10:00 AM - 04:00 PM',
    durationHours: 6,
    mode: 'Offline',
    venue: 'MBA Executive Seminar Hall',
    description: 'Industry expert seminar focusing on corporate valuation, venture capital deal structuring, financial risk assessment, and Excel analytics.',
    academicYearId: 'AY-2025-26',
    departmentId: 'DEPT-MBA',
    capacity: 50,
    status: 'Completed',
    tags: ['Finance', 'Valuation', 'Corporate Strategy', 'MBA']
  }
];

export const mockParticipationRecords: ParticipationRecord[] = [
  // Thejes (STU-101)
  {
    id: 'REC-101-01',
    eventId: 'EVT-101',
    studentId: 'STU-101',
    registrationDate: '2026-08-01T10:15:00Z',
    attendanceStatus: 'Registered',
    qrToken: generateQRToken('EVT-101', 'STU-101'),
    role: 'Participant',
    creditsHours: 18,
    remarks: 'Registered for AI Workshop'
  },
  {
    id: 'REC-101-04',
    eventId: 'EVT-104',
    studentId: 'STU-101',
    registrationDate: '2026-08-05T14:20:00Z',
    checkInTime: '2026-08-08T09:12:00Z',
    attendanceStatus: 'Completed',
    qrToken: generateQRToken('EVT-104', 'STU-101'),
    role: 'Student Coordinator',
    creditsHours: 14,
    certificateNumber: 'CERT-2026-SEC-8821',
    verificationHash: generateCertificateHash('REC-101-04'),
    evidenceType: 'Certificate PDF',
    evidenceUrl: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=600&auto=format&fit=crop&q=80',
    issuedDate: '2026-08-09',
    feedbackRating: 5
  },

  // Nithin (STU-102)
  {
    id: 'REC-102-05',
    eventId: 'EVT-105',
    studentId: 'STU-102',
    registrationDate: '2026-07-02T09:30:00Z',
    checkInTime: '2026-07-15T09:55:00Z',
    attendanceStatus: 'Completed',
    qrToken: generateQRToken('EVT-105', 'STU-102'),
    role: 'Participant',
    creditsHours: 6,
    certificateNumber: 'CERT-2026-FIN-4412',
    verificationHash: generateCertificateHash('REC-102-05'),
    evidenceType: 'Certificate PDF',
    evidenceUrl: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=600&auto=format&fit=crop&q=80',
    issuedDate: '2026-07-15',
    feedbackRating: 5
  },

  // Shashi (STU-103)
  {
    id: 'REC-103-03',
    eventId: 'EVT-103',
    studentId: 'STU-103',
    registrationDate: '2026-08-03T10:00:00Z',
    attendanceStatus: 'Registered',
    qrToken: generateQRToken('EVT-103', 'STU-103'),
    role: 'Presenter',
    creditsHours: 24
  },

  // Jerald (STU-104)
  {
    id: 'REC-104-01',
    eventId: 'EVT-101',
    studentId: 'STU-104',
    registrationDate: '2026-08-02T11:00:00Z',
    attendanceStatus: 'Registered',
    qrToken: generateQRToken('EVT-101', 'STU-104'),
    role: 'Participant',
    creditsHours: 18
  },
  {
    id: 'REC-104-05',
    eventId: 'EVT-105',
    studentId: 'STU-104',
    registrationDate: '2026-07-05T10:00:00Z',
    checkInTime: '2026-07-15T09:45:00Z',
    attendanceStatus: 'Completed',
    qrToken: generateQRToken('EVT-105', 'STU-104'),
    role: 'Participant',
    creditsHours: 6,
    certificateNumber: 'CERT-2026-FIN-8891',
    verificationHash: generateCertificateHash('REC-104-05'),
    evidenceType: 'Certificate PDF',
    evidenceUrl: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=600&auto=format&fit=crop&q=80',
    issuedDate: '2026-07-15',
    feedbackRating: 5
  },

  // Najim (STU-105)
  {
    id: 'REC-105-05',
    eventId: 'EVT-105',
    studentId: 'STU-105',
    registrationDate: '2026-07-06T12:00:00Z',
    checkInTime: '2026-07-15T10:00:00Z',
    attendanceStatus: 'Completed',
    qrToken: generateQRToken('EVT-105', 'STU-105'),
    role: 'Participant',
    creditsHours: 6,
    certificateNumber: 'CERT-2026-FIN-9902',
    verificationHash: generateCertificateHash('REC-105-05'),
    evidenceType: 'Certificate PDF',
    evidenceUrl: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=600&auto=format&fit=crop&q=80',
    issuedDate: '2026-07-15'
  },

  // Anandhu (STU-106)
  {
    id: 'REC-106-03',
    eventId: 'EVT-103',
    studentId: 'STU-106',
    registrationDate: '2026-08-04T09:00:00Z',
    attendanceStatus: 'Registered',
    qrToken: generateQRToken('EVT-103', 'STU-106'),
    role: 'Participant',
    creditsHours: 24
  }
];
