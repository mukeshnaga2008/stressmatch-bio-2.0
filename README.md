# StressMatch Bio 2.0

> **“From stressed soil to evidence-based farming decisions.”**

An integrated soil-to-profit intelligence and microbial-resilience decision-support platform designed for stressed soils, with initial scientific demonstration in rice (*Oryza sativa* L.) salinity mitigation.

Developed by **Team VITALSYNC** (Team ID: 10)  
Team Members:
- **MUKESH M**
- **KANISHA M**
- **MUGIL P S**

---

## 💡 Problem Statement & Solution

**Problem Statement:** Farmers and researchers tackling soil salinity and drought often rely on generic microbial inoculants whose laboratory test conditions do not match field soil parameters, leading to inconsistent crop performance and poor economic visibility.

**Solution:** **StressMatch Bio 2.0** connects soil diagnostics (`SoilSense`), crop suitability (`CropMatch`), farm profitability (`FarmProfit`), peer-reviewed microbial evidence with an automated **Stress-Mismatch Detector**, consortium antagonism screening, and controlled validation planning in a single decision-support platform.

---

## 🌾 Scientific Core & Target Demonstration

- **Target Crop:** Rice (*Oryza sativa* L.)
- **Target Abiotic Stress:** Soil Salinity (Electrical Conductivity, ECe) & Drought
- **Core Research Capabilities:**
  - Screen traceable microbial candidates from peer-reviewed literature (e.g. *Bacillus amyloliquefaciens RWL-1*, *Pseudomonas putida GAP-P45*).
  - Automated **Stress-Mismatch Detector** contrasting candidate study parameters with farm conditions.
  - Transparent **Prototype Evidence-Priority Score**:  
    $$S = 0.30T + 0.25G + 0.20C + 0.15R + 0.10F$$
  - Multi-strain **Consortium Design Studio** with biological antagonism risk flags.
  - Guided **Controlled Validation Planner** for seedling hydro-box & pot assays.
  - Unified **Decision Dossier** with CSV export and print-ready layout.

---

## 🛠️ Technology Stack

- **Frontend:** React 19 + TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide Icons
- **State & Local Persistence:** Reactive `AppStore` with auto-saving `localStorage`, event broadcasting, and multi-farm isolation.
- **Backend Schema:** Complete PostgreSQL relational schema with Row-Level Security (RLS) in `supabase/schema.sql`.
- **Build Tool:** Vite 8

---

## 🚀 Quick Start & Development

1. **Clone and navigate to the project directory:**
   ```bash
   git clone https://github.com/mukeshnaga2008/stressmatch-bio-2.0.git
   cd stressmatch-bio-2.0
   ```

2. **Install dependencies & configure environment (optional):**
   ```bash
   pnpm install
   # or npm install
   cp .env.example .env
   ```

3. **Run the development server:**
   ```bash
   pnpm run dev
   # or npm run dev
   ```
   Open your browser at `http://localhost:5173`.

3. **Instant Demo Access:**
   Click **"Explore Demo"** on the landing page or login screen to immediately load pre-seeded Cauvery Delta rice salinity data and peer-reviewed microbial candidates (*Khan et al. 2020*, *Kumar et al. 2020*, *Kibret et al. 2024*).

4. **Run Automated Test Suite:**
   ```bash
   node scripts/test-runner.js
   ```

---

## 🗺️ Routes & Modules

### Public Pages:
- `/` — Home Landing Page (Hero, Biological Flow, Connected Problem, Solutions, Stepper, Vision, Mission, Personas, Impact, Team VITALSYNC, Literature References, Footer)
- `/solution` — Our Solution Modules & Technical Architecture
- `/how-it-works` — Five-stage interactive visual workflow stepper
- `/scientific-approach` — Traceable screening & candidate scoring methodology
- `/impact` — Potential agricultural and research contributions
- `/about` — Team VITALSYNC identity (Team ID: 10) & member profile roles
- `/references` — Peer-reviewed literature repository with direct DOIs
- `/login` — Secure email authentication & 1-click Demo Account access
- `/signup` — Account registration with role selection (Farmer, Researcher, Student, Agronomist)
- `/forgot-password` — Password reset dispatch flow

### Authenticated Application Shell (`/app/...`):
1. `/app/dashboard` — Welcome panel, active farm metrics, summary cards, Decision Readiness Indicator.
2. `/app/farms` — My Farms CRUD, plots manager, area unit converter (acre, ha, m²).
3. `/app/soil` — SoilSense diagnostics (pH, EC units & 1:2.5 vs ECe extraction methods, texture, NPK, drainage, irrigation water EC, constraint detection).
4. `/app/crops` — CropMatch explainable suitability engine (Rice baseline, finger millet, green gram, cotton, wheat, side-by-side comparison).
5. `/app/profit` — FarmProfit economics (revenue, customizable itemized costs, net return, break-even price, break-even yield, 3 scenarios, CSV export).
6. `/app/microbial-evidence` — Evidence engine with candidate database, Stress-Mismatch Detector, and $S=0.30T+0.25G+0.20C+0.15R+0.10F$ scoring.
7. `/app/consortium` — Consortium Design Studio (trait complementarity matrix, biological antagonism warnings, compatibility assay planner).
8. `/app/validation` — Controlled experiment architect (rice salinity seedling treatments, controls, measurement schedule, ANOVA framework, biosafety checklist).
9. `/app/environment` — Climate, water, and stress risk context with transparent user-assumptions tagging.
10. `/app/decision-reports` — Unified Decision Dossier with prioritized next actions, CSV download, and print layout.
11. `/app/research-library` — Literature citations repository with manual paper entry.
12. `/app/settings` — Profile, regional units, currency ($ / ₹ / € / £), JSON data backup, and demo reset.

---

## 🔒 Scientific Integrity & Transparency Rules

- **No Hallucinated Claims:** The platform does not claim to have discovered new microbes, proven synergy without testing, or guaranteed crop yields.
- **Mandatory Hypothesis Notice:** Untested microbial consortia carry the explicit label:  
  *“Proposed consortium hypothesis — biological compatibility and plant benefit have not yet been established.”*
- **Saturated Paste Distinction:** Dilution suspensions (1:2.5 or 1:5) are explicitly identified as underestimating saturated paste ECe.
- **Independent Completeness Indicator:** Evidence completeness is computed and displayed separately from evidence scores so sparse data cannot appear falsely validated.

---

## 📄 License & Attribution

Developed for scientific decision-support by Team VITALSYNC.  
Team Members: MUKESH M, KANISHA M, MUGIL P S.

---

## Limitations & Development Roadmap

- **Limitations:** Untested multi-strain microbial consortia remain hypothesis-only until verified via seedling hydro-box and pot assays; dilution-based soil EC readings require saturated-paste conversion awareness.
- **Roadmap:**
  - [x] SoilSense, CropMatch, FarmProfit, Stress-Mismatch Detector, Consortium Studio, Supabase RLS schema, and 5-suite calculation tests.
  - [ ] Connect live Supabase Auth & Postgres persistence to replace local-first demo fallback where hosted.
  - [ ] Expand crop stress baselines beyond rice (*Oryza sativa* L.) salinity mitigation.

## Scientific References

- **Maas-Hoffman Crop Salinity Response Model:** Threshold-slope yield reduction modeling under electrical conductivity ($EC_e$) stress.
- **Peer-Reviewed Microbial Literature:** Curated strain entries (*Bacillus amyloliquefaciens* RWL-1, *Pseudomonas putida* GAP-P45) linked with DOIs inside `/references`.

Licensed under the [MIT License](./LICENSE).
