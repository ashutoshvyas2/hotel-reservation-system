# Hotel Room Reservation System (`Grand Horizon Resort & Suites`)

Interactive browser-based hotel property management simulator and automated 36-page PDF technical report generator built with HTML, CSS, JavaScript, Python, and ReportLab.

---

## Overview

This repository contains two deliverables:

1. **Interactive Web Simulator (`website/`):** A client-side hotel reservation and property management simulator deployed via GitHub Pages. Covers room search & booking, front-desk check-in/check-out, housekeeping status board, folio & incidental billing, a concurrency & locking simulator, manager KPI analytics (`Available`, `Occupancy`, `ADR`, `RevPAR`), and an interactive **How It Works** software engineering guide.
2. **Technical Report Generator (`generate_pdf.py`, `diagrams.py`):** Python scripts using ReportLab to programmatically generate the 36-page `Hotel_Room_Reservation_System_Technical_Report.pdf`, complete with custom vector diagrams (DFDs, flowcharts, and system architecture figures).

---

## Tech Stack (Implemented vs. Reference Design)

| Scope | Technologies |
| --- | --- |
| **Interactive Web Simulator (Built)** | HTML5, CSS3, Vanilla JavaScript (in-memory state, no backend required) |
| **PDF Report Generator (Built)** | Python 3, ReportLab (`platypus`, `pdfgen`, `graphics.shapes`) |
| **Deployment** | GitHub Actions & GitHub Pages (`.github/workflows/pages.yml`) |
| **Proposed Production Architecture (Report & Guide Only)** | React, TypeScript, Django REST Framework, Redis, PostgreSQL |

> **Important Note:** The **How It Works** tab in the demo and the PDF technical report illustrate a proposed three-tier production architecture (React, TypeScript, Django, Redis, PostgreSQL) as a software engineering design study. Those backend/database services are **not** bundled into or executed by the browser simulator—the live demo simulates booking flows and locking behavior purely in client-side JavaScript.

---

## Repository Structure

```text
hotel-reservation-system/
├── .github/workflows/pages.yml                          # GitHub Pages deployment workflow
├── diagrams.py                                          # Custom ReportLab vector diagram builders
├── generate_pdf.py                                      # 36-page PDF report generator script
├── Hotel_Room_Reservation_System_Technical_Report.pdf   # Generated technical report
└── website/                                             # Static interactive simulator (GitHub Pages root)
    ├── index.html
    ├── styles.css
    ├── app.js
    └── Hotel_Room_Reservation_System_Technical_Report.pdf
```

---

## Getting Started

### Run the Web Simulator Locally
Open [`website/index.html`](website/index.html) directly in your browser, or serve it with Python:

```bash
cd website
python -m http.server 8000
```

Then visit `http://localhost:8000`.

### Regenerate the PDF Technical Report
```bash
pip install reportlab
python generate_pdf.py
```

This writes `Hotel_Room_Reservation_System_Technical_Report.pdf` in the repository root.
