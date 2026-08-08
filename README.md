🎓 V04 — Workshops, Seminars & Student Participation

A web-based platform for managing workshops, seminars, conferences, training events, student participation, certificates and achievements.

---

✨ Website Features

👨‍🏫 Faculty Portal

- Create and manage events
- Create upcoming events
- Add and manage participants
- Confirm student participation
- Select students who received certificates
- View student achievements
- Track participation records

👨‍🎓 Student Portal

- View upcoming events
- Select/register for events
- View participation history
- View achievements
- Download certificates
- Share certificates

---

🔄 Input Flow

Login
  │
  ├── Faculty
  │     ↓
  │  Create Event
  │     ↓
  │  Add Event Details
  │     ↓
  │  Add Participants
  │     ↓
  │  Confirm Participation
  │     ↓
  │  Select Certificate Recipients
  │     ↓
  │  Store Evidence
  │
  └── Student
        ↓
     View Events
        ↓
     Select Event
        ↓
     Participate
        ↓
     View Certificate
        ↓
     Download / Share

---

🛠️ Implementation

Core Data Flow

Event
  ↓
Event Details
  ↓
Participants
  ↓
Participation Record
  ↓
Certificate / Evidence
  ↓
Student Achievement

Database Relationship

Student
   │
   │ 1 : N
   ▼
Participation
   ▲
   │ N : 1
   │
 Event

"Participation" acts as the junction entity between Student and Event, correctly handling the many-to-many relationship.

---

📊 Main Outputs

- 📅 Events conducted
- 🎓 Participation by program
- 🏷️ Participation by category
- 👤 Complete participation history of a student
- 🏆 Student achievements
- 📜 Certificate records

---

👥 Development Team

Developer| Register No.| GitHub
Muhammed Hisham M H| —| "@Hisham-Muhammed" (https://github.com/Hisham-Muhammed)
Naji| 25191133| "@najimrahmanna" (https://github.com/najimrahmanna)
Anandhu| 25191101| "@anandhucsai-glitch" (https://github.com/anandhucsai-glitch)
Vishnu| 25191114| "@evishnuvijayan" (https://github.com/evishnuvijayan)
Jerald| 25191119| "@je-svj" (https://github.com/je-svj)

---

🎓 V04 — Create → Participate → Verify → Certify → Achieve
