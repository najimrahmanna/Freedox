import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Event, EventType, EventMode, EventStatus } from '../types';
import { X, Calendar, Clock, MapPin, Building2, Tag, Plus, Sparkles } from 'lucide-react';

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEvent?: Event | null;
}

export const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  initialEvent
}) => {
  const { addEvent, updateEvent, departments, currentPersona } = useApp();

  const [title, setTitle] = useState(initialEvent?.title || '');
  const [eventType, setEventType] = useState<EventType>(initialEvent?.eventType || 'Workshop');
  const [organizer, setOrganizer] = useState(initialEvent?.organizer || currentPersona.name);
  const [startDate, setStartDate] = useState(initialEvent?.startDate || '2026-08-25');
  const [endDate, setEndDate] = useState(initialEvent?.endDate || '2026-08-27');
  const [time, setTime] = useState(initialEvent?.time || '09:30 AM - 04:30 PM');
  const [durationHours, setDurationHours] = useState(initialEvent?.durationHours || 18);
  const [mode, setMode] = useState<EventMode>(initialEvent?.mode || 'Online');
  const [venue, setVenue] = useState(initialEvent?.venue || 'Google Meet & Virtual Lab');
  const [departmentId, setDepartmentId] = useState(initialEvent?.departmentId || 'DEPT-CSE');
  const [capacity, setCapacity] = useState(initialEvent?.capacity || 100);
  const [status, setStatus] = useState<EventStatus>(initialEvent?.status || 'Upcoming');
  const [description, setDescription] = useState(initialEvent?.description || '');
  const [tagsInput, setTagsInput] = useState(initialEvent?.tags ? initialEvent.tags.join(', ') : 'Hands-on, Accredited');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tagArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);

    if (initialEvent) {
      updateEvent({
        ...initialEvent,
        title,
        eventType,
        organizer,
        startDate,
        endDate,
        time,
        durationHours: Number(durationHours),
        mode,
        venue,
        departmentId,
        capacity: Number(capacity),
        status,
        description,
        tags: tagArray
      });
    } else {
      addEvent({
        title,
        eventType,
        organizer,
        organizerType: 'Faculty',
        startDate,
        endDate,
        time,
        durationHours: Number(durationHours),
        mode,
        venue,
        description,
        academicYearId: 'AY-2025-26',
        departmentId,
        capacity: Number(capacity),
        status,
        tags: tagArray
      });
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/50"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-brand-600/15 text-brand-400 border border-brand-500/20 flex items-center justify-center font-bold">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">
              {initialEvent ? 'Edit Event Details' : 'Create New Event'}
            </h2>
            <p className="text-xs text-slate-400">Record a workshop, seminar, conference or training event.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Title */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Event Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. AI & Deep Learning Hands-on Workshop 2026"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Row 1: Category & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Event Category *</label>
              <select
                value={eventType}
                onChange={e => setEventType(e.target.value as EventType)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Workshop">Workshop</option>
                <option value="Seminar">Seminar</option>
                <option value="Conference">Conference</option>
                <option value="Training Event">Training Event</option>
                <option value="Certification">Certification</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Status *</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as EventStatus)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Upcoming">Upcoming (Registration Open)</option>
                <option value="Ongoing">Ongoing (Live Today)</option>
                <option value="Completed">Completed (Archived)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Organizer & Dept */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Organizer (Faculty / Dept) *</label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Sarah Jenkins"
                value={organizer}
                onChange={e => setOrganizer(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Department *</label>
              <select
                value={departmentId}
                onChange={e => setDepartmentId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                {departments.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 3: Dates & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Start Date *</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">End Date *</label>
              <input
                type="date"
                required
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Duration (Hours) *</label>
              <input
                type="number"
                min="1"
                required
                value={durationHours}
                onChange={e => setDurationHours(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          {/* Row 4: Mode, Capacity & Venue */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Mode *</label>
              <select
                value={mode}
                onChange={e => setMode(e.target.value as EventMode)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Max Student Seats *</label>
              <input
                type="number"
                min="10"
                required
                value={capacity}
                onChange={e => setCapacity(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Venue / Link *</label>
              <input
                type="text"
                required
                placeholder="e.g. Auditorium B / Meet Link"
                value={venue}
                onChange={e => setVenue(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Description & Learning Outcomes</label>
            <textarea
              rows={3}
              placeholder="Detail the event agenda, topics covered, and target learning outcomes..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Tags (Comma-separated)</label>
            <input
              type="text"
              placeholder="e.g. AI, Hands-on, NAAC Accredited"
              value={tagsInput}
              onChange={e => setTagsInput(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          {/* Submit */}
          <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-600/25"
            >
              {initialEvent ? 'Save Changes' : 'Create & Publish Event'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
