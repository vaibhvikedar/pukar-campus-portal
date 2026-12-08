# Pukar — Campus Grievances & Compartment Portal

**Chosen Vertical:** Campus (`Campus & Industries: Building Smarter Ecosystems` — Hack2skill)  
**Live Deployment:** [https://pukar-campus-portal.netlify.app](https://pukar-campus-portal.netlify.app)  
**GitHub Repository:** [https://github.com/vaibhvikedar/pukar-campus-portal](https://github.com/vaibhvikedar/pukar-campus-portal)

---

## 1. Problem Identified
Students across college campuses often hesitate to report broken infrastructure, unhygienic dining facilities, or safety hazards because traditional complaint boxes lack anonymity, provide zero visibility into resolution progress, and fail to prioritize urgent hazards over minor requests.

## 2. Target Audience
- **Undergraduate & Postgraduate Campus Students:** Need a safe, anonymous, mobile-friendly way to rate facilities, suggest improvements, and upload photo evidence of issues.
- **College Administration & Maintenance Staff:** Need a unified priority queue that automatically separates urgent safety/medical hazards from routine feedback and tracks compartment-level satisfaction scores.

## 3. Proposed Solution
**Pukar** is a role-separated campus grievance, facility rating, and anonymous student feedback portal designed around **14 Campus Compartments** (*Mess, Canteen, Hostel, Library, Computer lab, Classroom, Sports ground, Gym, Medical room, Transport, Washroom, Drinking water, WiFi,* and *Study room*). Each compartment provides a live `/10` community scorecard, an anonymous suggestion board, and a photo-supported complaint tracker connected to an **Admin Command Center**.

## 4. Approach & Core Logic
- **Explainable NLP Auto-Triage:** Incoming complaints are analyzed in real time against 10 domain keyword dictionaries (*Mess & Food, Hostel, Faculty, Management, Infrastructure, Harassment/Safety, Sports, Medical, Library/Academics, Transport*) with compartment-aware fallback routing.
- **4-Tier Urgency Scoring (`0–100`):** Deterministic safety and hazard rules classify tickets into **Critical** (`>= 90`, e.g., short circuit, fire, medical emergency), **High** (`75–89`, e.g., unsafe broken equipment, no water), **Medium** (`50–74`, e.g., leaking pipes, stale food), and **Low** (`< 50`, e.g., general requests).
- **Session-Based Anonymity:** Students receive a randomized session handle (e.g., `Anon Owl #402`) so all ratings, suggestions, upvotes, and photo complaints remain anonymous while allowing students to track responses under *My Grievances*.
- **Client-Side Image Compression & Sanitization:** Live camera snapshots and uploaded photos are compressed via HTML5 `<canvas>` (`<= 800px` width, JPEG quality `0.72`), while all user text and image URIs pass through `escapeHtml()` and `sanitizeImageSrc()`.

## 5. Technology Stack
- **Frontend:** Semantic HTML5, Tailwind CSS, Vanilla JavaScript (ES6+), Lucide Icons
- **Media & Storage:** HTML5 `MediaDevices.getUserMedia()` Camera API, HTML5 Canvas Compression, Browser `localStorage`
- **Testing & CI:** Node.js built-in `assert` & `vm` modules (`npm test`), GitHub Actions CI

## 6. How It Works
1. **Role Selection Gateway:** Users sign in via the **Student Portal** (anonymous handle assigned automatically) or the **Admin Console** (using demo credentials `staff@nmiet` / `staff123`).
2. **Student Workflow:** Select any of the 14 compartments → view amenities & submit a `1–10` rating → post or upvote improvement suggestions → report issues with live/uploaded photos and track status updates.
3. **Admin Workflow:** View all 14 departments sorted by lowest `/10` rating, filter top-upvoted suggestions, and update complaint statuses (`Open` → `In Progress` → `Resolved`) with official replies.

## 7. Repository Structure
```text
pukar-campus-portal/
├── index.html                   # Complete Student & Admin web application
├── package.json                 # Project metadata and npm test script
├── tests/
│   └── pukar.test.js            # Automated unit test suite (NLP, urgency, edge cases, XSS)
├── .github/
│   └── workflows/
│       └── test.yml             # GitHub Actions CI workflow running npm test
├── .gitignore                   # Standard Node/OS ignore rules
└── README.md                    # Complete project documentation
