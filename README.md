<img src=".github/astifo/banner.svg" alt="SocioSolve · Astifo" title="Scout with the Astifo butterfly clasp" width="100%">

<div align="center">

# 🏛️ SocioSolve

### A Next-Generation Collaborative Civic Problem Solving & Consortium Platform

[![Smart India Hackathon](https://img.shields.io/badge/Smart%20India%20Hackathon-2024%20%2F%202026-orange.svg?style=for-the-badge)](#)
[![Organization: Govt of Jharkhand](https://img.shields.io/badge/Organization-Govt.%20of%20Jharkhand-138808.svg?style=for-the-badge)](#)
[![Branch: main](https://img.shields.io/badge/Branch-main-blue.svg?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/License-See%20terms-805ad5.svg?style=for-the-badge)](LICENSE)

<p align="center">
  <b>Bridging the gap between 35+ million citizens and premier academic institutions & industries across all 24 districts of Jharkhand.</b>
</p>

</div>

---

## Problem and scope

Repeated reports of the same local issue can leave residents without a clear outcome. SocioSolve connects civic reports in Jharkhand with government review, university project teams and industry support. It tracks evidence from intake through outcome verification.

## Features, implementation and technology stack

| Capability | Technology and source | Behavior |
| --- | --- | --- |
| Report and track | citizen-portal, Next.js, TypeScript and Zustand | Residents submit an issue and follow its status. A sample location differs from a device fix. |
| Mobile access | Customer_App, Flutter and Dart | Demonstrates onboarding and reporting. Demo login is enabled by default. |
| Coordinate | client, React Query and Next.js | Officials review challenges, universities manage projects and partners review opportunities. |
| Persist and authorize | server, FastAPI, SQLAlchemy and PostgreSQL | Controls access to reports, roles, milestones and outcome records. |
| Suggest related work | ml, Python and vector search | Supports human review of potentially related reports and themes. |

### Workflow

```mermaid
flowchart LR
    A["Citizen report"] --> B["Official review"] --> C["Group related reports"] --> D["Project milestones"] --> E["Verify outcomes"]
```

### Usage and verification

Use the quick start and verification sections below. A useful end-to-end check is to submit a synthetic report, retrieve its tracking code, review it under an authorized role and confirm an unrelated user cannot modify it. Use disposable test databases.

### Limitations and next steps

This workflow does not guarantee resolution or payment. Device authentication, external SMS and mobile builds require separate verification. Remove personal details from sample data and screenshots.

Validate the real mobile sign-in path and record separate results for device permissions, SMS delivery and the web workflow.

## 📋 Problem Statement Reference

| Field | Detail |
|:---|:---|
| **S.No.** | **43** |
| **Organization** | **Government of Jharkhand** *(Department of Higher & Technical Education)* |
| **Problem Statement Title** | **A digital platform to crowdsource societal challenges and facilitate collaborative problem solving through universities and industry partnerships** |
| **Category** | **Software / Civic Tech / Smart Governance & AI** |
| **Theme** | **Citizen Engagement, Academic-Industry Collaboration & Public Innovation** |

---

## 🌟 The Vision & Core Differentiators

In traditional grievance systems, citizen complaints hit bureaucratic bottlenecks, duplicate reports waste manpower, and root systemic issues remain unsolved. 

**SocioSolve** transforms passive grievances into active community R&D and solution engineering:

1. **Citizen reporting.** The English and Hindi web interface accepts a title, description, administrative area and optional PIN. GPS and media previews stay in the browser. The portal labels sample coordinates when device location is unavailable.
2. **Human review.** Workers generate 384-dimensional embeddings, classify reports and suggest duplicate candidates. Validators or superadmins record decisions and corrections.
3. **University projects.** Teams organize related reports into projects, track participants and milestones, submit deliverables and document outcomes for review.
4. **Industry collaboration.** Organizations propose funding, mentoring or equipment commitments. The platform records decisions and fulfillment.
5. **Solution reuse.** Published solutions can be matched with related clusters for review. A match is a recommendation.

---

## 🏛️ End-to-End Civic Life Cycle

```
[ Citizen Report ] ──> [ Area and PIN   ] ──> [ AI Embedding & Domain Routing ]
                                                            │
                                                            ▼
                                           [ AI Duplicate Scoring Queue ]
                                                            │
                                             (Government Validator Decision)
                                            ┌───────────────┴───────────────┐
                                      [ DUPLICATE ]                   [ VALIDATED ]
                                     (Linked to Parent)                     │
                                                                            ▼
                                                                  [ Problem Cluster ]
                                                                            │
                                                       ┌────────────────────┴────────────────────┐
                                                       ▼                                         ▼
                                             [ Academic Consortium ]                   [ Industry Sponsorship ]
                                          (Faculty & Student Projects)              (CSR Capital & Pilot Testing)
                                                       │                                         │
                                                       └────────────────────┬────────────────────┘
                                                                            ▼
                                                               [ Verified Civic Solution ]
                                                              (Published & Field Deployed)
```

---

## 🏗️ System Architecture

The SocioSolve ecosystem is structured with strict network boundaries, stateless machine learning services, and asynchronous worker queues:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                                      CLIENT TIER                                       │
│                                                                                        │
│   📱 Customer_App           🌐 citizen-portal                      🏢 client           │
│   (Flutter Mobile App)      (Next.js 16 / React 19)                (Next.js 16 Web)    │
│   Citizen Android/iOS       Public Reporting & Tracking            Govt / Univ / Ind   │
└──────────────────────────────────────────┬─────────────────────────────────────────────┘
                                           │
                                           │ HTTPS / REST (Opaque Keyset Pagination)
                                           ▼
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                              FASTAPI CORE SERVER (:8000)                               │
│  - JWT Authentication & MSG91 OTP Widget Gateway                                       │
│  - Strict 5-Domain RBAC (Citizen, Government, University, Industry, Superadmin)        │
│  - Keyset Pagination (created_at DESC, id DESC) · Zero SQL OFFSET bottlenecks          │
│  - Transactional Service Layer & Immutable Audit Logger                                │
└──────────────────────┬───────────────────────────────────────────┬─────────────────────┘
                       │ (SQLAlchemy 2.0 Async / asyncpg)          │ (Internal HTTP)
                       ▼                                           ▼
┌──────────────────────────────────────────────┐       ┌─────────────────────────────────┐
│          PostgreSQL 16 + pgvector            │       │      ML INFERENCE SERVICE       │
│  - 384-dim HNSW Vector Cosine Indexes        │       │             (:8001)             │
│  - Hierarchical Administrative Areas         │       │  - all-MiniLM-L6-v2 Embeddings  │
│  - Database-enforced Append-only Triggers    │       │  - Duplicate Candidate Ranker   │
└──────────────────────────────────────────────┘       │  - Domain & Field Classifiers   │
                       ▲                               │  - Consortium Matcher Engine    │
                       │                               └─────────────────────────────────┘
┌──────────────────────┴───────────────────────┐
│             REDIS 7 + ARQ WORKER             │
│  - Async Cluster Centroid Computation        │
│  - Background Matching Notifications         │
└──────────────────────────────────────────────┘
```

---

## 📦 Directory Map

```text
SocioSolve/
├── citizen-portal/       # Next.js 16 + React 19 + Tailwind CSS v4 Citizen Web Application
├── Customer_App/         # Flutter Mobile App for Android & iOS (Dart 3.11+, Secure Storage)
├── client/               # Next.js 16 Institutional Web Portal (Govt, Univ, Industry, Admin)
├── server/               # FastAPI Async Backend, SQLAlchemy 2, ARQ Worker, Domain RBAC
│   ├── app/
│   │   ├── api/v1/       # Modular API routers (auth, challenges, clusters, matching...)
│   │   ├── models/       # Relational models with pgvector fields & immutable triggers
│   │   ├── services/     # Business logic, OTP provider integrations & audit logging
│   │   └── workers/      # ARQ Redis background jobs
│   └── tests/            # Unit and async integration test suites
├── ml/                   # Stateless Machine Learning Microservice (Sentence-Transformers)
│   ├── ai/               # Model weights, datasets, training scripts & evaluation benchmarks
│   ├── app/              # FastAPI endpoints for embeddings, classification & ranking
│   └── seed/             # Capability taxonomies & Jharkhand institution registries
├── database/             # Alembic migration source of truth & pgvector schema evolution
├── tests/                # Full-stack end-to-end live container test suite
├── docker-compose.yml    # Complete stack deployment orchestration
└── .env.example          # Environment blueprint with MSG91 DLT configuration notes
```

---

## 👥 Multi-Domain Roles & Permissions

Every account belongs to a designated **Domain** governed by strict database constraints:

| Domain | Allowed Roles | Primary Responsibilities |
|:---|:---|:---|
| **Citizen** | `citizen` | Submit and track reports, search by tracking code and view report details. |
| **Government** | `validator`<br>`field_assistant` | Assist with reporting, review duplicates and verify impact claims according to role. |
| **University** | `coordinator`<br>`faculty` | Review civic clusters, assemble student teams, manage milestones, submit deliverables. |
| **Industry** | `industry` | Allocate CSR funding, provide specialized lab equipment, sponsor technical mentors, pilot prototypes. |
| **Superadmin** | `superadmin` | Onboard verified institutions, manage user accounts, monitor state-level analytics. |

---

## ⚡ Quick Start Guide

### 1. Prerequisites
- **Docker & Docker Compose** (v20+)
- **Node.js 24 LTS** and npm 11 for both web apps
- **Python** (3.11 or 3.12)
- **Flutter SDK** with Dart 3.11 or a compatible later Dart 3 release for mobile

### 2. Environment Configuration
Copy the template and generate a local secret:
```powershell
Copy-Item .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"
```
Set the generated key in `.env` under `SECRET_KEY`.

### 3. Launch Full Backend Stack via Docker
```powershell
docker compose up --build
```
This starts:
- **FastAPI Core**: `http://localhost:8000` (API Docs at `/api/v1/docs`)
- **ML Engine**: `http://localhost:8001` (Health check at `/health`)
- **PostgreSQL 16 + pgvector**: port `5433` (isolated network)
- **Redis 7 & ARQ Worker**: background job processing

### 4. Apply Database Migrations
In a second terminal:
```powershell
cd database
..\server\.venv\Scripts\python -m alembic -c alembic.ini upgrade head
```

---

## 💻 Running the Frontends

### Option A: Citizen Web Portal (Port 3000)
```powershell
cd citizen-portal
npm.cmd ci
npm.cmd run dev
```
👉 Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Option B: Institutional Web Portal (Port 3001)
```powershell
cd client
npm.cmd ci
npm.cmd run dev -- -p 3001
```
👉 Open **[http://localhost:3001](http://localhost:3001)** in your browser.

### Option C: Customer Mobile App (Android / iOS)

The [Flutter app](Customer_App/README.md) currently selects demo login in source. Use an isolated demo environment. Production sign-in requires a client change and device testing.
```powershell
cd Customer_App
flutter pub get
flutter run
```
*(On physical Android devices, bridge localhost port via `adb reverse tcp:8000 tcp:8000`)*

---

## 🧪 Verification

Use a disposable PostgreSQL database with pgvector, a dedicated Redis instance and a local ML service. Set `TEST_DATABASE_URL` and `DATABASE_URL` to the same test database before migrations and tests. Set `REDIS_URL`, `ML_SERVICE_URL` and a fresh test-only `SECRET_KEY`. Never run these tests against production data. The ML suite needs the multilingual MiniLM model cached or available on first use.

Create separate Python environments in `ml/.venv` and `server/.venv`, then install each service's `requirements.txt` in its own environment. The commands below run from the repository root in PowerShell.

```powershell
Push-Location database
..\server\.venv\Scripts\python -m alembic upgrade head
Pop-Location

Push-Location ml
.\.venv\Scripts\python -m pytest -q
Pop-Location

# Start the ML service before running server integration tests.
Push-Location server
.\.venv\Scripts\python -m pytest -q
Pop-Location
```

Run the [live workflow test](tests/e2e/README.md) with the API, worker and ML service on the same test stack. Each web app has its own lockfile. Run `npm ci`, `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` and `npm audit` in each directory.

## 🔒 Security and deployment

- Treat this repository as a development project. For deployment set `ENVIRONMENT=production`, disable demo mode in the API and both web clients, configure authentication and restrict allowed origins. Development OTP helpers and demo identities must stay out of production.
- Keep secrets in an external secret store or ignored local configuration. Review staged files and scan history before changing visibility. Ignore rules cannot protect credentials already in history.
- Review the [dependency and release checklist](SECURITY.md) before publishing. Keep the source credits and confirm permissions for imported code, data and model files.

---

<div align="center">
  <b>SocioSolve — Empowering Jharkhand Through Technology, Transparency & Collaboration</b><br>
  <i>Built for Smart India Hackathon · Maintained on branch <code>main</code></i>
</div>

## Source and credits

Imported from the SocioSolve-hehe fork at [upstream revision b581d0dc](https://github.com/lucario-1-7/sih26/tree/b581d0dc934ed933e3e4c9b5bde7d27b605f779c) of [lucario-1-7/sih26](https://github.com/lucario-1-7/sih26). The [source history](https://github.com/lucario-1-7/sih26/commits/b581d0dc934ed933e3e4c9b5bde7d27b605f779c/) credits GryffinX, lucario-1-7 and astifo.

The original README displays an MIT badge. The source snapshot includes no standalone license file. The Astifo notice below covers Astifo’s own original work and does not replace third-party rights or terms.

<details><summary>Project journal</summary>

On the owner's configured device, the local journal tool records milestones in the ignored Astifo_archive/astifo_project.md file and maintains a separate private backup. See [AGENTS.md](AGENTS.md). No project workflow receives access to the archive.

</details>

## License

Copyright © 2026 Rajesh B (Astifo). All rights reserved. See [LICENSE](LICENSE) for terms and permissions.

---

<p align="center"><a href="https://github.com/astifo"><img src=".github/astifo/signoff.svg" width="300" alt="Made with 🤍 by Astifo"></a></p>
