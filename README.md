# Premium Cyber Security Portfolio (Nanthish S)

A world-class, premium cybersecurity and full-stack portfolio website built for **Nanthish S** (CSE Cyber Security Student, III Year) using **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 🛠️ Features Implemented

1. **Interactive Signature Terminal:** Boot scans, network ports checks, custom commands (`help`, `about`, `skills`, `projects`, `matrix`, `sudo`, `clear`), and type-sound synthesizers.
2. **Interactive Particles Background:** Custom Canvas-based node system connecting dots dynamically with mouse coordinate shifts.
3. **Matrix Rain Easter Egg:** Visual override screen simulating digital rain, toggled from the command menu or terminal commands.
4. **Command Palette (⌘K / Ctrl+K):** Centered search layout to jump between sections, toggle audio synthesizers, or trigger overrides.
5. **AI ChatBot Assistant Widget:** Floating chatbot answering questions about projects, internships, and security profiles.
6. **Web Audio API Synth Sounds:** retro cyber clicking sound feedback synthesized directly client-side with zero external media loading delays.
7. **Featured Deep-Dive Page:** Project study page for the *AI-based Career & Guidance Advisor* with SVG architecture flows and security posture reports.
8. **Security & Tech Blogs:** Publications list and rendering pipeline mapping markdown files to custom layouts.
9. **Analytics:** Analytical meters for LeetCode problem solving, GitHub contribution matrices, and filterable certifications.

---

## 🚀 Resolving the "NPM is not recognized" Error

The error `npm : The term 'npm' is not recognized...` occurs because **Node.js** (which includes npm) is either not installed on your computer, or its path has not been added to your system environment variables.

### Step-by-Step Fix for Windows:

1. **Download Node.js:**
   - Go to the official website: [https://nodejs.org/](https://nodejs.org/)
   - Download the installer labeled **LTS (Long Term Support)** (e.g., v20.x or v22.x).

2. **Run the Installer:**
   - Double-click the downloaded `.msi` file.
   - Follow the installation prompt.
   - **CRITICAL:** Make sure the option **"Add to PATH"** is checked (this is enabled by default).

3. **Restart Your Editor/Terminal:**
   - **Close all open VS Code windows** and terminal windows.
   - Re-open VS Code. This forces VS Code to load the newly added environment variables.

4. **Verify Installation:**
   - Open a terminal in VS Code (Ctrl+\`) and run:
     ```powershell
     node -v
     npm -v
     ```
   - These commands should output version numbers (e.g., `v20.12.0` and `10.5.0`), indicating success!

---

## 💻 Local Development Setup

Once Node.js is verified, execute these commands to launch the portfolio locally:

1. **Navigate to the website directory:**
   ```powershell
   cd "E:\Website's"
   ```

2. **Install all dependencies:**
   ```powershell
   npm install
   ```

3. **Start the local development server:**
   ```powershell
   npm run dev
   ```

4. **Open the website:**
   - Open your browser and navigate to: `http://localhost:3000`

---

## 📝 Setup Assets (Optional)
- **Resume:** Place your professional resume PDF in `E:\Website's\public\resume.pdf`. The download buttons in the Hero, Contact, and footer sections point directly to this file.

---

## 🌐 Deployment to Vercel

The portfolio is fully optimized for one-click Vercel deployments:

1. Push your code files to a public or private repository on your GitHub account (`nanthishvaran17`).
2. Go to the [Vercel Dashboard](https://vercel.com/) and click **Add New Project**.
3. Import your repository, configure environment variables if using EmailJS, and click **Deploy**.
4. Vercel will automatically compile, optimize, and launch your premium website with a production-ready URL!
