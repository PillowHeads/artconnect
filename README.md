<div align="center">

# 🎨 ArtConnect

**Escrow-Protected Art Commission Marketplace Platform**

[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)

*Connecting clients and visual artists with structured briefs, transparent milestones, and 1-order-1-escrow payment protection.*

[Live Demo](https://artconnect.vercel.app) · [Report Bug](https://github.com/PillowHeads/artconnect/issues) · [Request Feature](https://github.com/PillowHeads/artconnect/issues)

</div>

---

## 📖 Overview

**ArtConnect** solves the most common pain points in digital art commissions—unclear briefs, payment disputes, and artist burnout—by enforcing a structured **"1 Order = 1 Escrow"** workflow. Client funds are securely held in escrow upon checkout and released to the artist only after milestone deliveries (Sketch → Lineart → Coloring → Final) are reviewed and confirmed.

---

## ✨ Key Features

### 🛍️ For Clients
- **Curated Artist Discovery (`/explore`):** Filter commission packages by art style, price range, and turnaround time.
- **Structured Commission Briefs (`/artist/[id]`):** Submit detailed character concepts, pose descriptions, and visual references directly on the artist's profile.
- **Escrow Order Tracking (`/orders`):** Monitor live production stages, review work-in-progress uploads, request revisions within package limits, and confirm final delivery.

### 🎨 For Artists
- **Artist Workspace (`/dashboard/artist`):** Manage incoming commission queues, update progress stages, and showcase portfolio works.
- **Slot Queue Protection:** Automatic workload control limits active orders per artist to prevent overbooking and missed deadlines.
- **Custom Commission Packages:** Define pricing tiers, turnaround estimates, revision quotas, and usage rights.

### 🛡️ For Administrators
- **3-Pane Admin Center (`/dashboard/admin`):** Audit held escrow funds, review platform metrics, manage registered artists, moderate AI-free portfolio compliance, and access an interactive Admin Assistant drawer.

---

## 🏗️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js (App Router), React, TypeScript |
| **Styling & UI** | Tailwind CSS, Lucide Icons, Responsive Mobile-First Layout |
| **Database & ORM** | PostgreSQL, Prisma ORM |
| **Authentication** | JWT (JSON Web Tokens) & Role-Based Access Control (`Client`, `Artist`, `Admin`) |
| **Deployment** | Vercel & Cloud PostgreSQL |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL database (local or cloud via Neon / Prisma Postgres)

### Local Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/PillowHeads/artconnect.git](https://github.com/PillowHeads/artconnect.git)
   cd artconnect