# Fixest - Doorstep Gadget Repair Service 📱💻

Fixest is a modern, responsive React web application for a tech startup offering premium, fast, and reliable doorstep mobile and laptop repairs across India.

![Fixest Hero](public/favicon.svg) <!-- Replace with an actual screenshot if available -->

## 🌟 Live Demo / Repository
- **Repository:** [https://github.com/Vivekkumarmaht0/Fixest-frontend](https://github.com/Vivekkumarmaht0/Fixest-frontend)

## 🚀 Features

- **Modern UI/UX:** A stunning, premium "Glassmorphism" and clean responsive design built using Tailwind CSS. 
- **Pincode Checker:** Instantly allows users to check if Fixest provides repair services in their local area.
- **Transparent Pricing Segment:** Clear upfront pricing tiers (Diagnosis, Repair, Doorstep Pickup) with zero hidden fees. 
- **Feature Comparison:** An interactive expanding comparison matrix highlighting why Fixest is better than local unverified shops.
- **Interactive Testimonials:** A smooth, auto-playing horizontal slider featuring customer reviews and starry ratings.
- **Floating Action Button:** A quick-access expanding menu providing instant "WhatsApp" and "Call Us" contact options.
- **Dynamic Navigation:** A smart top navigation bar that intuitively hides when scrolling down and reveals when scrolling up.

## 🛠️ Technology Stack

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment:** Ready for Vercel, Netlify, or standard static hosting.

## 📦 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
Make sure you have Node.js installed on your machine.
* npm
  ```sh
  npm install npm@latest -g
  ```

### Installation

1. Clone the repository
   ```sh
   git clone https://github.com/Vivekkumarmaht0/Fixest-frontend.git
   ```
2. Navigate to the project directory
   ```sh
   cd "new repair" # or Fixest-frontend
   ```
3. Install NPM packages
   ```sh
   npm install
   ```
4. Start the development server
   ```sh
   npm run dev
   ```
5. Open your browser and visit `http://localhost:5173`

## 🗂️ Project Structure
```text
src/
├── components/          # Reusable UI components
│   ├── FloatingButton.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── HowItWorks.jsx
│   ├── Logo.jsx
│   ├── PincodeChecker.jsx
│   ├── PricingSection.jsx
│   ├── Services.jsx
│   ├── Testimonials.jsx
│   └── WhyChooseUs.jsx
├── App.jsx              # Main Application Layout & Routing
├── index.css            # Global Tailwind styling
└── main.jsx             # React DOM rendering entrypoint
```

## 📄 License
Distributed under the MIT License. See `LICENSE.txt` for more information.
