# 🎓 Room Scholars

Room Scholars is a pixel-perfect, premium, and fully responsive student accommodation discovery and booking platform inspired by industry leaders like [AmberStudent](https://amberstudent.com/) and [University Living](https://www.universityliving.com/).

Built using **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, the platform delivers a stellar first impression with a dynamic modern design, curated color palettes, elegant glassmorphism, smooth micro-animations, and a highly responsive mobile-first UI.

⚡ **Live Demo on Vercel:** [https://roomscholars.vercel.app](https://roomscholars.vercel.app)

---

## ✨ Features

### 🌟 Hero & Discovery
- **Offer Strip Banner:** Top dynamic banner notifying students of active promotions (e.g., *"Book before June 30 — get 1 week free!"*).
- **Sticky Smart Navbar:** Glassmorphic navigation header that transitions smoothly on scroll with "List a Property" secondary CTAs and mobile drawer.
- **Advanced Search Panel:** Integrated autocomplete tabs for searching by city, university, or specific properties, with direct CTA action.
- **Trust & Value Badges:** Highly styled Trustpilot (4.8★) and Google (4.9★) trust ratings, highlighting "10K+ students served" across "80+ countries".
- **Trust-building Policy Pills:** Trust pills highlighting key student policies: *No Hidden Fees*, *Free Cancellation*, *Price Match Guarantee*, *Verified Properties*.

### 🏙️ Destination Explorer & Filter Tabs
- **Country Tabbed Destinations:** A responsive filter hub where users can switch between major study destinations: **United Kingdom (UK)**, **Ireland**, **Germany**, **Australia**, and **Canada**.
- **City Card Grid:** Visually rich city cards showing student hot-spots (e.g., London, Birmingham, Manchester) with active property counters.

### 🏨 Premium Accommodations & Interactive Cards
- **Curated Property Showcase:** Responsive grids featuring premium accommodation listings with badge styling (*"Free Wifi"*, *"Great Value"*, etc.).
- **Interactive Property Cards:** Beautiful cards detailing:
  - Price per week (GBP / regional currency)
  - Distance/walk-time to nearby universities
  - Crucial room statistics (beds, baths, room types like *En-suite*, *Studio*, *Shared*)
  - Interactive amenities tags and direct "Enquire Now" action.

### 💬 Engagement & Support Widgets
- **Live AI Support Chatbot:** A fully interactive, responsive floating chat assistant widget located in the bottom-right. Features customizable predefined FAQ questions, natural message submission, and immediate contextual chatbot answers.
- **Interactive Accordion FAQs:** Expanding and collapsing frequent student queries, featuring dynamic numbered circles that animate and turn amber when expanded.
- **Detailed Inquiry Form:** High-conversion contact form with selective student preference fields (e.g., Room Type preference, Intake month) and a privacy trust note.

---

## 🛠️ Tech Stack & Architecture

- **Core Framework:** [Next.js 16.2 (App Router)](https://nextjs.org/)
- **Runtime & UI Library:** [React 19.2](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS
- **Icons:** [Lucide React](https://lucide.dev/) for crisp, uniform iconography
- **Hosting & Deployment:** [Vercel](https://vercel.com/) (Edge Network CDN)

---

## 📁 Project Structure

```bash
roomscholars/
├── public/                 # Static assets (images, icons, logos)
├── src/
│   └── app/
│       ├── globals.css     # Global Tailwind styles & variables
│       ├── layout.tsx      # Main application layout, metadata & SEO setup
│       └── page.tsx        # High-fidelity single-page implementation of Room Scholars
├── package.json            # Dependencies & build scripts
├── tsconfig.json           # TypeScript configuration
└── next.config.ts          # Next.js configurations
```

---

## 🚀 Getting Started

Follow these instructions to run the project locally on your machine.

### 📋 Prerequisites

Make sure you have Node.js (version 18.x or above) installed on your system.

### ⚙️ Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/ianurag2004/RoomScholars.git
   cd RoomScholars/roomscholars
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   The local development server will start at `http://localhost:3000`.

4. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 🌐 Deployment

The platform is deployed and fully optimized on Vercel. 

### Manual Deployments
To trigger manual deployment previews, run:
```bash
# Preview deployment
vercel

# Production deployment
vercel --prod --yes
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to open a Pull Request or create an Issue.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
