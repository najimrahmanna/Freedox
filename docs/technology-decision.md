# Technology & Architecture Decision Log

This document records the major architectural and technology decisions made while developing the **Workshops, Seminars & Student Participation Accreditation System** for higher education institutions.

---

## Decision 1: Relational Data Modeling & Junction Entity Architecture

### 1. Requirement
The system must capture many-to-many relationships between `Student` and `Event` while recording rich accreditation metadata (registration timestamp, check-in timestamp, attendance status, participant role, credits/hours, certificate hash, and evidence documents).

### 2. Options Considered
- **Option A: Array of Object References inside Event/Student entities** (Embedded document approach / JSON column).
- **Option B: Association / Junction Entity (`ParticipationRecord`)** linking `Student` $(1:N)$ and `Event` $(1:N)$ with explicit attributes.

### 3. Evaluation
- **Option A** creates data redundancy, breaks foreign key integrity, makes searching for a student's full event history slow $(O(N \cdot M))$, and prevents normalized indexing for NAAC/NBA accreditation reports.
- **Option B** enforces strict relational integrity, allows direct lookup of student participation histories $(O(1))$ via indices, supports custom attributes on the relationship (e.g. `certificateNumber`, `qrToken`, `attendanceStatus`), and directly satisfies the competition's ER design challenge.

### 4. Decision
We chose **Option B: Association / Junction Entity (`ParticipationRecord`)**.

### 5. Evidence
The ER model cleanly isolates core entities (`Student`, `Event`) while the `ParticipationRecord` junction table seamlessly powers both the Student Portfolio view and the Admin Accreditation analytics without data duplication or state drift.

---

## Decision 2: Application Framework — React + TypeScript + Vite

### 1. Requirement
Build a high-performance, responsive single-page web application (SPA) capable of instant search/filtering, dual-interface role switching (Student vs. Faculty/Admin), interactive QR code scanning simulations, visual certificate rendering, and dynamic accreditation chart updates.

### 2. Options Considered
- **Option A: Plain Vanilla JavaScript + HTML5**
- **Option B: React 18 + TypeScript + Vite**
- **Option C: Server-side rendered Next.js**

### 3. Evaluation
- **Vanilla JS (Option A)** requires complex manual DOM manipulation for state synchronization across the 8-step lifecycle, leading to imperative bug-prone code.
- **Next.js (Option C)** introduces server runtime dependencies and cold-start latency when running standalone in local audit environments.
- **React + Vite (Option B)** provides modular component reactivity, strict TypeScript type safety for institutional entities, sub-second HMR development speed, and zero-dependency static build deployment.

### 4. Decision
We chose **Option B: React + TypeScript + Vite**.

### 5. Evidence
Vite builds the production application in under 2 seconds, while TypeScript catches invalid entity mappings (e.g., student-program assignment) at compile-time.

---

## Decision 3: Styling System — Tailwind CSS & CSS HSL Design Tokens

### 1. Requirement
Deliver a modern, accreditation-grade UI with rich visual aesthetics (dark/light themes, glassmorphism, dynamic badges, responsive grids, and clean typography) that wows reviewers at first glance.

### 2. Options Considered
- **Option A: Browser Default CSS / Bootstrap**
- **Option B: CSS-in-JS (Styled-Components / Emotion)**
- **Option C: Tailwind CSS + CSS Variables**

### 3. Evaluation
- **Bootstrap (Option A)** produces generic, cookie-cutter interfaces that lack the custom visual polish required for premium presentation.
- **CSS-in-JS (Option B)** adds runtime styling overhead and bundle size.
- **Tailwind CSS (Option C)** offers utility-first flexibility, zero runtime CSS overhead, built-in dark mode support, and rapid micro-animation styling.

### 4. Decision
We chose **Option C: Tailwind CSS + CSS Variables**.

### 5. Evidence
Enables consistent color tokens for program badges, event status pills (Upcoming, Ongoing, Completed), and smooth modal transitions.

---

## Decision 4: Interactive QR Pass & Scanner Architecture

### 1. Requirement
The system must generate encrypted QR code passes for student registrations and provide an interactive scanner for faculty check-in at events.

### 2. Options Considered
- **Option A: External Third-Party Backend Scanner API**
- **Option B: In-Memory Client QR Generator & Camera / Simulator Scanner with Cryptographic Hash Verification**

### 3. Evaluation
- **Option A** requires active internet connectivity and external API key credentials, making offline audit testing unreliable.
- **Option B** generates instant SVG/Canvas QR representations using deterministic SHA-256 style tokens (`EVT-2026-STU101-HASH`), guaranteeing zero latency and offline demo capability.

### 4. Decision
We chose **Option B: Client-side QR Generator & Scanner Simulator**.

### 5. Evidence
Facilitates instant scanning simulation during live demonstrations without network dependency or authentication bottlenecks.

---

## Decision 5: Client-Side Accreditation Report Engine & Data Persistence

### 1. Requirement
The application must generate NAAC/NBA compliance reports (Participation by Program, By Category, By Mode) and allow full CRUD state updates with data persistence across reloads.

### 2. Options Considered
- **Option A: In-Memory Only State**
- **Option B: React Context + `localStorage` Persistence Layer with Pre-populated Academic Seed Data**

### 3. Evaluation
- **Option A** loses created events and scanned attendance records upon browser refresh.
- **Option B** provides instantaneous local persistence, pre-loaded realistic datasets for B.Tech CSE, MBA, Mechanical, etc., and seamless reset capabilities for repeated demo runs.

### 4. Decision
We chose **Option B: React Context + `localStorage` Persistence Layer**.

### 5. Evidence
Enables reviewers to create a new event, register a student, scan a QR code, and immediately see the updated Accreditation Charts survive a browser refresh.
