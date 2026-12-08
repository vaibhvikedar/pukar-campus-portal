# Pukar — NMIET Campus Grievances & Compartment Portal

**Live Deployment:** [https://pukar-campus-portal.netlify.app](https://pukar-campus-portal.netlify.app)  
**Built for:** PROMPTWARS x ABC NMIET – Vibe Coding Hackathon 2026

## Overview
**Pukar** is a role-separated campus grievance, facility rating, and anonymous student feedback platform built for **Nutan Maharashtra Institute of Engineering & Technology (NMIET), Pune**. It enables students to rate campus facilities out of 10, propose improvement ideas, capture compressed photo evidence of infrastructure issues, and track official administrative resolutions while maintaining complete anonymity.

## Key Features
- **14 Campus Compartments:** Dedicated workspaces for *Mess, Canteen, Hostel, Library, Computer lab, Classroom, Sports ground, Gym, Medical room, Transport, Washroom, Drinking water, WiFi,* and *Study room*.
- **Combined `/10` Facility Scorecards:** Real-time community averages calculated across student ratings with duplicate-vote protection.
- **Explainable NLP Auto-Triage Engine:** Classifies complaints across 10 campus categories and assigns a 4-tier Urgency Score (`Critical`, `High`, `Medium`, `Low`) using deterministic keyword matching.
- **Anonymous Student Handles & Photo Compression:** Generates session-based anonymous handles (`Anon Owl #402`) and compresses camera/uploaded photos via HTML5 `<canvas>` (`<= 800px`, JPEG `0.72`).
- **Role-Separated Student & Admin Portals:** SHA-256 credential digest verification, role-guarded ticket updates, XSS escaping (`escapeHtml`), and image URI allowlisting (`sanitizeImageSrc`).

## Repository Structure
```text
pukar-campus-portal/
├── index.html          # Main application (Student Portal, Admin Command Center, NLP Engine)
├── package.json        # Project metadata & automated test runner script
├── tests/
│   └── pukar.test.js   # Unit tests for NLP classification, urgency scoring & XSS sanitization
└── README.md           # Architectural overview and setup instructions
