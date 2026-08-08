import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Event,
  Student,
  Faculty,
  Department,
  Program,
  ParticipationRecord,
  UserPersona,
  EventStatus,
  ParticipantRole,
  EvidenceType
} from '../types';
import {
  mockEvents,
  mockStudents,
  mockFaculty,
  mockDepartments,
  mockPrograms,
  mockParticipationRecords,
  mockPersonas,
  mockInstitution
} from '../data/mockData';
import { generateQRToken, generateCertificateHash } from '../utils/utils';
import confetti from 'canvas-confetti';

export type NavigationTab = 'events' | 'my-passes' | 'student-history' | 'analytics' | 'my-certificates';

interface AppContextType {
  currentPersona: UserPersona;
  personas: UserPersona[];
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  eventStatusFilter: 'all' | EventStatus;
  setEventStatusFilter: (status: 'all' | EventStatus) => void;
  selectedEventId: string | null;
  setSelectedEventId: (id: string | null) => void;
  selectedStudentId: string | null;
  setSelectedStudentId: (id: string | null) => void;
  
  events: Event[];
  students: Student[];
  faculty: Faculty[];
  departments: Department[];
  programs: Program[];
  records: ParticipationRecord[];
  mockInstitution: typeof mockInstitution;
  
  switchPersona: (personaId: string) => void;
  addEvent: (eventData: Omit<Event, 'id' | 'code'>) => Event;
  updateEvent: (event: Event) => void;
  registerStudentForEvent: (eventId: string, studentId: string, role?: ParticipantRole) => { success: boolean; message: string; record?: ParticipationRecord };
  checkInByQR: (qrToken: string) => { success: boolean; message: string; record?: ParticipationRecord; student?: Student; event?: Event };
  updateRecord: (recordId: string, updates: Partial<ParticipationRecord>) => void;
  issueCertificate: (recordId: string, evidenceType?: EvidenceType, evidenceUrl?: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'freedox_accreditation_app_v2';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [personas] = useState<UserPersona[]>(mockPersonas);
  const [currentPersona, setCurrentPersona] = useState<UserPersona>(mockPersonas[0]); // Faculty default
  const [activeTab, setActiveTab] = useState<NavigationTab>('events');
  const [eventStatusFilter, setEventStatusFilter] = useState<'all' | EventStatus>('all');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>('STU-101'); // Aarav Sharma default

  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_events`);
    return saved ? JSON.parse(saved) : mockEvents;
  });

  const [records, setRecords] = useState<ParticipationRecord[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_records`);
    return saved ? JSON.parse(saved) : mockParticipationRecords;
  });

  const [students] = useState<Student[]>(mockStudents);
  const [faculty] = useState<Faculty[]>(mockFaculty);
  const [departments] = useState<Department[]>(mockDepartments);
  const [programs] = useState<Program[]>(mockPrograms);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_events`, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_records`, JSON.stringify(records));
  }, [records]);

  const switchPersona = (personaId: string) => {
    const target = personas.find(p => p.id === personaId);
    if (target) {
      setCurrentPersona(target);
      if (target.role === 'student' && target.studentId) {
        setSelectedStudentId(target.studentId);
      }
    }
  };

  const addEvent = (eventData: Omit<Event, 'id' | 'code'>): Event => {
    const newId = `EVT-${Date.now().toString().slice(-4)}`;
    const newCode = `${eventData.eventType.slice(0, 4).toUpperCase()}-${eventData.departmentId.replace('DEPT-', '')}-2026-${Math.floor(Math.random() * 90 + 10)}`;
    
    const newEvent: Event = {
      ...eventData,
      id: newId,
      code: newCode
    };

    setEvents(prev => [newEvent, ...prev]);
    return newEvent;
  };

  const updateEvent = (updatedEvent: Event) => {
    setEvents(prev => prev.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };

  const registerStudentForEvent = (eventId: string, studentId: string, role: ParticipantRole = 'Participant') => {
    const targetEvent = events.find(e => e.id === eventId);
    if (!targetEvent) return { success: false, message: 'Event not found.' };

    // Check duplicate
    const existing = records.find(r => r.eventId === eventId && r.studentId === studentId);
    if (existing) {
      return { success: false, message: `Student is already registered for this event (Status: ${existing.attendanceStatus}).` };
    }

    // Check capacity
    const currentEnrolled = records.filter(r => r.eventId === eventId).length;
    if (currentEnrolled >= targetEvent.capacity) {
      return { success: false, message: 'Event registration capacity is full!' };
    }

    const newRecordId = `REC-${Date.now().toString().slice(-6)}`;
    const newRecord: ParticipationRecord = {
      id: newRecordId,
      eventId,
      studentId,
      registrationDate: new Date().toISOString(),
      attendanceStatus: 'Registered',
      qrToken: generateQRToken(eventId, studentId),
      role,
      creditsHours: targetEvent.durationHours,
      remarks: 'Self-registered online pass'
    };

    setRecords(prev => [newRecord, ...prev]);

    return {
      success: true,
      message: `Successfully registered for "${targetEvent.title}"! Digital QR Pass generated.`,
      record: newRecord
    };
  };

  const checkInByQR = (qrToken: string) => {
    const cleanToken = qrToken.trim().toUpperCase();
    const recordIndex = records.findIndex(r => r.qrToken.toUpperCase() === cleanToken);

    if (recordIndex === -1) {
      return { success: false, message: 'Invalid or unrecognized QR Code pass token!' };
    }

    const rec = records[recordIndex];
    const student = students.find(s => s.id === rec.studentId);
    const event = events.find(e => e.id === rec.eventId);

    if (rec.attendanceStatus === 'Completed' || rec.attendanceStatus === 'Attended') {
      return {
        success: true,
        message: `Already checked in! (${student?.name || 'Student'} checked in at ${rec.checkInTime ? new Date(rec.checkInTime).toLocaleTimeString() : 'earlier'})`,
        record: rec,
        student,
        event
      };
    }

    // Update status to Attended
    const updatedRecord: ParticipationRecord = {
      ...rec,
      attendanceStatus: 'Attended',
      checkInTime: new Date().toISOString()
    };

    const updatedRecords = [...records];
    updatedRecords[recordIndex] = updatedRecord;
    setRecords(updatedRecords);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // ignore if canvas confetti fails
    }

    return {
      success: true,
      message: `Attendance Verified! Checked in ${student?.name} (${student?.rollNumber}) for "${event?.title}".`,
      record: updatedRecord,
      student,
      event
    };
  };

  const updateRecord = (recordId: string, updates: Partial<ParticipationRecord>) => {
    setRecords(prev => prev.map(r => r.id === recordId ? { ...r, ...updates } : r));
  };

  const issueCertificate = (recordId: string, evidenceType: EvidenceType = 'Certificate PDF', evidenceUrl?: string) => {
    const rec = records.find(r => r.id === recordId);
    if (!rec) return;

    const certNo = rec.certificateNumber || `CERT-2026-${rec.eventId.replace('EVT-', '')}-${rec.studentId.replace('STU-', '')}`;
    const hash = rec.verificationHash || generateCertificateHash(recordId);
    const defaultEvidence = evidenceUrl || 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=600&auto=format&fit=crop&q=80';

    updateRecord(recordId, {
      attendanceStatus: 'Completed',
      certificateNumber: certNo,
      verificationHash: hash,
      evidenceType,
      evidenceUrl: defaultEvidence,
      issuedDate: new Date().toISOString().split('T')[0]
    });

    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 }
      });
    } catch (e) {
      // ignore
    }
  };

  const resetDemoData = () => {
    localStorage.removeItem(`${STORAGE_KEY}_events`);
    localStorage.removeItem(`${STORAGE_KEY}_records`);
    setEvents(mockEvents);
    setRecords(mockParticipationRecords);
    setCurrentPersona(mockPersonas[0]);
    setSelectedStudentId('STU-101');
    setSelectedEventId(null);
  };

  return (
    <AppContext.Provider value={{
      currentPersona,
      personas,
      activeTab,
      setActiveTab,
      eventStatusFilter,
      setEventStatusFilter,
      selectedEventId,
      setSelectedEventId,
      selectedStudentId,
      setSelectedStudentId,
      events,
      students,
      faculty,
      departments,
      programs,
      records,
      mockInstitution,
      switchPersona,
      addEvent,
      updateEvent,
      registerStudentForEvent,
      checkInByQR,
      updateRecord,
      issueCertificate,
      resetDemoData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
