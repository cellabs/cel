# CyberForge — Ethical Hacking & Red Teaming Learning Platform (CEL)

> **CEL (The Collection for Ethical Learning)** — A modern, motion-rich educational platform, knowledge vault, and headless CMS for ethical hacking, penetration testing, red teaming, and offensive security research.

---

## 📖 Project Overview

**CyberForge** (powered by **CEL**) is designed to make cybersecurity, offensive research, and red team tradecraft accessible, structured, and practical for learners and administrators. 

The platform features a **public student frontend** and a completely separate, high-productivity **Admin CMS Dashboard** designed with an Offensive Security (OffSec) aesthetic for platform administrators.

---

## ✨ Key Features & Capabilities

### 1. 📚 Learning Hub & Interactive Courses
- **Structured Curriculum**: Level-based modules (Beginner 🛡️, Intermediate ⚔️, Advanced 🔥, Red Team 💀).
- **Interactive Lessons**: Rich markdown text lessons, video walkthroughs, timestamped notes, and self-assessment quizzes.
- **Hands-on Labs**: Simulated environments for network scanning, web exploitation, privilege escalation, and active directory attacks.

### 2. 🗄️ Knowledge Vault & Dual-View Explorer
- **Grid & List Views**: Fast filtering by category, difficulty, search query, and membership tier (Free vs. Premium).
- **Interactive File Explorer (Tree View)**: Real-time recursive directory browser (`cyberforge-vault://root/`) featuring:
  - Collapsible/Expandable directory tree nodes with live item counters.
  - File extension icon recognition (`.py`, `.sh`, `.ps1`, `.json`, `.md`).
  - Integrated code snippet inspector with instant copy functionality.
  - Quick filter input for instantaneous file path matching.

### 3. 🛡️ Headless Admin CMS & Control Center (`/admin`)
- **OffSec Command Aesthetic**: High-contrast, dark productivity interface with zero clutter and instant keyboard shortcuts (`⌘K` Command Palette).
- **Draft → Review → Published CMS Workflow**: Complete content lifecycle management for writeups, tools, shell scripts, cheat sheets, and payloads.
- **Version History & Rollbacks**: Resource versioning (`v1.0`, `v1.1`, `v2.0`) with one-click restore and revision comparison.
- **Rich Markdown Editor**: Split-screen live preview with terminal syntax highlighting, copy-pastable code blocks, and autosave.
- **Tools & Shell Scripts CMS**: Dedicated management pages for Go, Rust, Python, and PowerShell tools with installation command generators and dependency tracking.
- **User & Membership Management**: Monitor free vs. premium subscriptions, promote users to security editors, or issue security bans.
- **Analytics & Traffic Insights**: Monthly pageview trends, tool download velocity, category distribution, and conversion metrics.
- **Bulk JSON / Markdown Backup & Export**: One-click full CMS backup exports.

### 4. 🖥️ Interactive Cyber Terminal
- Simulated shell interface (`CyberForge OS Terminal`).
- Supports built-in commands: `help`, `nmap`, `gobuster`, `metasploit`, `clear`, `ls`, `cat`, `whoami`, `status`, `exit`.
- Command history navigation (Up/Down arrow keys) and auto-formatting.

### 5. 📊 Skill Radar & Activity Heatmap
- **Skill Radar Chart**: 6-axis visualization assessing expertise in *Web Application*, *Network Penetration*, *System Security*, *Cryptography*, *Digital Forensics*, and *Social Engineering*.
- **365-Day Activity Heatmap**: GitHub-style contribution and study streak tracker showing daily XP gains and lesson completions.

---

## 🛠️ Tech Stack & Architecture

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router architecture)
- **UI & React**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/) (Radar charts & custom heatmaps)
- **State & Theme**: Client-side state management with dark cyberpunk theme variables

---

## 📂 Complete Folder & File Structure

```text
cyberforge/
├── .env.example              # Sample environment variables configuration
├── components.json           # Component configuration settings
├── metadata.json             # Application metadata and permissions
├── next.config.js            # Next.js configuration
├── package.json              # Project dependencies and npm scripts
├── postcss.config.mjs        # PostCSS configuration for Tailwind CSS v4
├── README.md                 # Project documentation
└── src/
    ├── app/
    │   ├── admin/            # 🛡️ ADMIN CMS DASHBOARD
    │   │   ├── analytics/
    │   │   │   └── page.js   # Traffic & conversion analytics
    │   │   ├── categories/
    │   │   │   └── page.js   # Category taxonomy editor
    │   │   ├── layout.js     # Admin persistent layout (Sidebar, Topbar, Command Palette)
    │   │   ├── media/
    │   │   │   └── page.js   # File manager & media library
    │   │   ├── notifications/
    │   │   │   └── page.js   # Global banners & announcements
    │   │   ├── page.js       # Admin overview dashboard
    │   │   ├── scripts/
    │   │   │   └── page.js   # Shell scripts & one-liners CMS
    │   │   ├── settings/
    │   │   │   └── page.js   # System settings & JSON backup export
    │   │   ├── tags/
    │   │   │   └── page.js   # Tag manager
    │   │   ├── tools/
    │   │   │   └── page.js   # Tools arsenal CMS
    │   │   ├── users/
    │   │   │   └── page.js   # User & membership manager
    │   │   └── vault/
    │   │       ├── [id]/
    │   │       │   └── edit/
    │   │       │       └── page.js # Resource edit page with versioning
    │   │       ├── new/
    │   │       │   └── page.js     # Resource creation editor
    │   │       └── page.js         # Vault writeups data table
    │   │
    │   ├── auth/             # Public authentication pages
    │   │   ├── forgot-password/page.js
    │   │   ├── login/page.js
    │   │   └── signup/page.js
    │   ├── careers/page.js   # Career paths & certifications guide
    │   ├── categories/page.js# Category browsing index
    │   ├── courses/          # Courses & curriculum
    │   │   ├── [id]/page.js
    │   │   └── page.js
    │   ├── dashboard/page.js # Student user dashboard
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.js         # Root layout
    │   ├── page.js           # Public homepage / landing page
    │   ├── premium/page.js   # Premium subscription upgrade
    │   ├── pricing/page.js   # Pricing table
    │   ├── roadmaps/page.js  # Learning roadmaps
    │   ├── tools/page.js     # Public tools arsenal
    │   └── vault/            # Public knowledge vault
    │       ├── [id]/page.js
    │       └── page.js
    │
    ├── components/
    │   ├── admin/            # 🛠️ REUSABLE ADMIN CMS COMPONENTS
    │   │   ├── AdminSidebar.jsx        # OffSec collateral sidebar
    │   │   ├── AdminTopbar.jsx         # Command bar with search & status
    │   │   ├── CommandPaletteModal.jsx  # Global ⌘K command modal
    │   │   ├── ConfirmDialog.jsx        # Confirmation modal
    │   │   ├── DataTable.jsx            # Reusable table with sorting/filtering
    │   │   ├── QuickActionFAB.jsx       # Floating action button
    │   │   ├── RichMarkdownEditor.jsx   # Split-screen markdown editor
    │   │   └── StatsCard.jsx            # Metric highlight card
    │   ├── courses/CourseCard.jsx
    │   ├── home/                       # Landing page sections
    │   ├── layout/                     # Public layout components
    │   ├── ui/                         # UI primitives & interactive terminal
    │   └── vault/                      # File explorer & resource viewer
    │
    └── data/
        ├── adminMockData.js  # Central administrative mock dataset
        └── mockData.js       # Central public mock dataset
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/cyberforge.git
   cd cyberforge
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` for the public site, or navigate to `http://localhost:3000/admin` to access the **Admin CMS Dashboard**.

4. **Build for Production**:
   ```bash
   npm run build
   npm run start
   ```

---

## ⚠️ Disclaimer

This platform and its resources are created **strictly for educational and ethical research purposes**. All content, scripts, and methodologies are intended to promote defensive security, responsible disclosure, and authorized penetration testing. Unsanctioned testing against target systems without explicit authorization is illegal.

---

## 🤝 Support & Contribution

If you find **CyberForge** helpful:
- Give the repository a **⭐ Star**
- Share it with fellow security researchers and students
- Submit feedback and feature suggestions via issues

*Built with 🔐 for the cybersecurity community.*
