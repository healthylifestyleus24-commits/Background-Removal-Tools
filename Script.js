/* ═══════════════════════════════════════════════════════
   BgEraser AI — style.css
   Modern Glassmorphism UI with Dark/Light Mode
   ═══════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1. CSS CUSTOM PROPERTIES (Design Tokens)
───────────────────────────────────────── */
:root {
  /* Brand colours */
  --clr-primary:       #6366f1;   /* Indigo */
  --clr-primary-light: #818cf8;
  --clr-primary-dark:  #4f46e5;
  --clr-secondary:     #8b5cf6;   /* Violet */
  --clr-accent:        #06b6d4;   /* Cyan */
  --clr-success:       #10b981;
  --clr-warning:       #f59e0b;
  --clr-danger:        #ef4444;

  /* Gradient */
  --gradient-primary:  linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%);
  --gradient-hero:     linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  --gradient-card:     linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.1) 100%);

  /* Typography */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'JetBrains Mono', 'Fira Code', Consolas, monospace;

  /* Spacing */
  --space-xs:  0.25rem;
  --space-sm:  0.5rem;
  --space-md:  1rem;
  --space-lg:  1.5rem;
  --space-xl:  2rem;
  --space-2xl: 3rem;
  --space-3xl: 4rem;
  --space-4xl: 6rem;

  /* Border Radius */
  --radius-sm:   0.375rem;
  --radius-md:   0.75rem;
  --radius-lg:   1rem;
  --radius-xl:   1.5rem;
  --radius-2xl:  2rem;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast:   150ms ease;
  --transition-base:   250ms ease;
  --transition-slow:   400ms ease;
  --transition-spring: 350ms cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Z-index layers */
  --z-base:    1;
  --z-above:   10;
  --z-modal:   100;
  --z-nav:     200;
  --z-toast:   300;
  --z-tooltip: 400;
}

/* ── DARK THEME (default) ── */
[data-theme="dark"] {
  --bg-primary:    #0a0a0f;
  --bg-secondary:  #111118;
  --bg-tertiary:   #1a1a2e;
  --bg-card:       rgba(255, 255, 255, 0.04);
  --bg-card-hover: rgba(255, 255, 255, 0.07);
  --bg-glass:      rgba(255, 255, 255, 0.05);
  --bg-glass-border: rgba(255, 255, 255, 0.1);
  --bg-input:      rgba(255, 255, 255, 0.06);

  --text-primary:   #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted:     #64748b;
  --text-inverse:   #0a0a0f;

  --border-subtle:  rgba(255, 255, 255, 0.08);
  --border-default: rgba(255, 255, 255, 0.12);
  --border-strong:  rgba(255, 255, 255, 0.2);

  --shadow-sm:  0 1px 3px rgba(0,0,0,0.4);
  --shadow-md:  0 4px 16px rgba(0,0,0,0.5);
  --shadow-lg:  0 8px 32px rgba(0,0,0,0.6);
  --shadow-glow: 0 0 40px rgba(99,102,241,0.3);

  --navbar-bg: rgba(10, 10, 15, 0.85);
}

/* ── LIGHT THEME ── */
[data-theme="light"] {
  --bg-primary:    #f8fafc;
  --bg-secondary:  #ffffff;
  --bg-tertiary:   #f1f5f9;
  --bg-card:       rgba(255, 255, 255, 0.8);
  --bg-card-hover: rgba(255, 255, 255, 0.95);
  --bg-glass:      rgba(255, 255, 255, 0.7);
  --bg-glass-border: rgba(255, 255, 255, 0.9);
  --bg-input:      rgba(0, 0, 0, 0.04);

  --text-primary:   #0f172a;
  --text-secondary: #475569;
  --text-muted:     #94a3b8;
  --text-inverse:   #ffffff;

  --border-subtle:  rgba(0, 0, 0, 0.06);
  --border-default: rgba(0, 0, 0, 0.1);
  --border-strong:  rgba(0, 0, 0, 0.2);

  --shadow-sm:  0 1px 3px rgba(0,0,0,0.08);
  --shadow-md:  0 4px 16px rgba(0,0,0,0.1);
  --shadow-lg:  0 8px 32px rgba(0,0,0,0.15);
  --shadow-glow: 0 0 40px rgba(99,102,241,0.15);

  --navbar-bg: rgba(248, 250, 252, 0.9);
}

/* ─────────────────────────────────────────
   2. RESET & BASE STYLES
───────────────────────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

body {
  font-family: var(--font-sans);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
  overflow-x: hidden;
  transition: background-color var(--transition-slow), color var(--transition-slow);
  min-height: 100vh;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

ul {
  list-style: none;
}

button {
  cursor: pointer;
  font-family: inherit;
  border: none;
  background: none;
}

input {
  font-family: inherit;
}

/* Focus Styles */
:focus-visible {
  outline: 2px solid var(--clr-primary);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}

/* Custom scrollbar */
::-webkit-scrollbar { width: 8px; }
::-webkit-scrollbar-track { background: var(--bg-primary); }
::-webkit-scrollbar-thumb {
  background: var(--clr-primary);
  border-radius: var(--radius-full);
}
::-webkit-scrollbar-thumb:hover { background: var(--clr-primary-dark); }

/* ─────────────────────────────────────────
   3. TYPOGRAPHY UTILITIES
───────────────────────────────────────── */
.text-gradient {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* ─────────────────────────────────────────
   4. LAYOUT UTILITIES
───────────────────────────────────────── */
.section-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
}

/* ─────────────────────────────────────────
   5. GLASS CARD
───────────────────────────────────────── */
.glass-card {
  background: var(--bg-glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--bg-glass-border);
  border-radius: var(--radius-2xl);
  box-shadow: var(--shadow-lg);
}

/* ─────────────────────────────────────────
   6. BUTTONS
───────────────────────────────────────── */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: 0.625rem 1.25rem;
  border-radius: var(--radius-full);
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  transition:
    transform var(--transition-fast),
    box-shadow var(--transition-fast),
    background var(--transition-base),
    opacity var(--transition-fast);
  position: relative;
  overflow: hidden;
  white-space: nowrap;
  border: none;
  cursor: pointer;
}

.btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.1);
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.btn:hover::after { opacity: 1; }
.btn:active { transform: scale(0.97); }

/* Primary */
.btn-primary {
  background: var(--gradient-primary);
  color: #fff;
  box-shadow: 0 4px 20px rgba(99,102,241,0.4);
}
.btn-primary:hover {
  box-shadow: 0 6px 30px rgba(99,102,241,0.6);
  transform: translateY(-1px);
}

/* Secondary */
.btn-secondary {
  background: rgba(139,92,246,0.15);
  color: var(--clr-secondary);
  border: 1px solid rgba(139,92,246,0.3);
}
.btn-secondary:hover {
  background: rgba(139,92,246,0.25);
  transform: translateY(-1px);
}

/* Ghost */
.btn-ghost {
  background: var(--bg-input);
  color: var(--text-secondary);
  border: 1px solid var(--border-default);
}
.btn-ghost:hover {
  background: var(--bg-card-hover);
  color: var(--text-primary);
  transform: translateY(-1px);
}

/* White (for dark backgrounds) */
.btn-white {
  background: #fff;
  color: var(--clr-primary-dark);
  box-shadow: 0 4px 20px rgba(0,0,0,0.2);
}
.btn-white:hover {
  box-shadow: 0 6px 30px rgba(0,0,0,0.3);
  transform: translateY(-2px);
}

/* Sizes */
.btn-sm  { padding: 0.4rem 0.875rem; font-size: 0.8125rem; }
.btn-lg  { padding: 0.875rem 1.75rem; font-size: 1rem; }
.btn-full { width: 100%; }

/* Disabled */
.btn:disabled,
.btn[aria-disabled="true"] {
  opacity: 0.5;
  pointer-events: none;
  cursor: not-allowed;
}

/* ─────────────────────────────────────────
   7. SECTION HEADERS (Reusable)
───────────────────────────────────────── */
.section-header {
  text-align: center;
  margin-bottom: var(--space-3xl);
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: rgba(99,102,241,0.12);
  border: 1px solid rgba(99,102,241,0.25);
  color: var(--clr-primary-light);
  padding: 0.375rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin-bottom: var(--space-lg);
}

.section-title {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  margin-bottom: var(--space-md);
}

.section-subtitle {
  font-size: 1.0625rem;
  color: var(--text-secondary);
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.7;
}

/* ─────────────────────────────────────────
   8. NAVBAR
───────────────────────────────────────── */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-nav);
  background: var(--navbar-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border-subtle);
  transition: background var(--transition-slow), border-color var(--transition-slow);
}

.nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
}

/* Logo */
.nav-logo {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  text-decoration: none;
  flex-shrink: 0;
}

.logo-icon {
  width: 38px;
  height: 38px;
  background: var(--gradient-primary);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1rem;
  box-shadow: 0 2px 12px rgba(99,102,241,0.4);
  flex-shrink: 0;
}

.logo-text {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.03em;
}

.logo-accent { color: var(--clr-primary-light); }
.logo-ai {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 0.75rem;
  font-weight: 700;
  background-color: rgba(99,102,241,0.1);
  border: 1px solid rgba(99,102,241,0.3);
  padding: 0.1rem 0.4rem;
  border-radius: var(--radius-sm);
  -webkit-text-fill-color: var(--clr-primary-light);
  vertical-align: middle;
}

/* Nav Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-xl);
}

.nav-link {
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-primary);
  border-radius: var(--radius-full);
  transform: scaleX(0);
  transition: transform var(--transition-fast);
}

.nav-link:hover { color: var(--text-primary); }
.nav-link:hover::after { transform: scaleX(1); }

/* Nav Controls */
.nav-controls {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

/* Theme Toggle */
.theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9375rem;
  transition: all var(--transition-base);
  cursor: pointer;
}

.theme-toggle:hover {
  background: rgba(99,102,241,0.15);
  color: var(--clr-primary-light);
  border-color: rgba(99,102,241,0.3);
  transform: rotate(20deg);
}

/* Mobile Menu Button */
.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  cursor: pointer;
  padding: 8px;
}

.hamburger-line {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-secondary);
  border-radius: 2px;
  transition: all var(--transition-fast);
}

.mobile-menu-btn.is-open .hamburger-line:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}
.mobile-menu-btn.is-open .hamburger-line:nth-child(2) {
  opacity: 0;
  transform: scaleX(0);
}
.mobile-menu-btn.is-open .hamburger-line:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

/* Mobile Menu Dropdown */
.mobile-menu {
  display: none;
  background: var(--navbar-bg);
  border-top: 1px solid var(--border-subtle);
  padding: var(--space-md) var(--space-lg);
  backdrop-filter: blur(20px);
}

.mobile-menu.is-open { display: block; }

.mobile-nav-link {
  display: block;
  padding: var(--space-sm) 0;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border-subtle);
  transition: color var(--transition-fast);
}
.mobile-nav-link:last-child { border-bottom: none; }
.mobile-nav-link:hover { color: var(--clr-primary-light); }

/* ─────────────────────────────────────────
   9. HERO SECTION
───────────────────────────────────────── */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: calc(68px + var(--space-3xl)) var(--space-lg) var(--space-4xl);
  gap: var(--space-3xl);
  flex-wrap: wrap;
}

/* Animated Background */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

[data-theme="dark"] .hero-bg {
  background: linear-gradient(135deg, #050510 0%, #0d0d2b 50%, #080820 100%);
}

[data-theme="light"] .hero-bg {
  background: linear-gradient(135deg, #f0f0ff 0%, #e8e8ff 50%, #f0f8ff 100%);
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.35;
  animation: blobFloat 8s ease-in-out infinite alternate;
}

[data-theme="light"] .blob { opacity: 0.2; }

.blob-1 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, #6366f1, transparent 70%);
  top: -200px;
  left: -200px;
  animation-delay: 0s;
}

.blob-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #8b5cf6, transparent 70%);
  bottom: -100px;
  right: -100px;
  animation-delay: -3s;
}

.blob-3 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #06b6d4, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -6s;
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px);
  background-size: 60px 60px;
}

@keyframes blobFloat {
  0%   { transform: translate(0, 0) scale(1); }
  33%  { transform: translate(30px, -20px) scale(1.05); }
  66%  { transform: translate(-20px, 30px) scale(0.95); }
  100% { transform: translate(20px, 10px) scale(1.02); }
}

/* Hero Content */
.hero-content {
  position: relative;
  z-index: var(--z-base);
  max-width: 660px;
  text-align: center;
  animation: fadeSlideUp 0.8s ease forwards;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: rgba(99,102,241,0.12);
  border: 1px solid rgba(99,102,241,0.3);
  color: var(--clr-primary-light);
  padding: 0.4rem 1rem;
  border-radius: var(--radius-full);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: var(--space-xl);
  animation: pulse-glow 3s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(99,102,241,0.3); }
  50%       { box-shadow: 0 0 0 8px rgba(99,102,241,0); }
}

.hero-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.04em;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
}

.hero-title-gradient {
  display: block;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: clamp(1rem, 2vw, 1.175rem);
  color: var(--text-secondary);
  line-height: 1.75;
  margin-bottom: var(--space-xl);
  max-width: 520px;
  margin-left: auto;
  margin-right: auto;
}

/* CTA Group */
.hero-cta-group {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-2xl);
}

/* Stats */
.hero-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xl);
  flex-wrap: wrap;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 1.625rem;
  font-weight: 800;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.8125rem;
  color: var(--text-muted);
  font-weight: 500;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: var(--border-default);
}

/* Hero Illustration */
.hero-illustration {
  position: relative;
  z-index: var(--z-base);
  flex-shrink: 0;
  animation: fadeSlideUp 0.8s 0.2s ease both;
}

.hero-card-stack {
  position: relative;
  width: 280px;
  height: 300px;
}

.hero-img-card {
  position: absolute;
  width: 200px;
  height: 220px;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-default);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
}

.hero-img-before {
  top: 0;
  left: 0;
  background: var(--bg-card);
  z-index: 1;
  transform: rotate(-5deg);
}

.hero-img-after {
  bottom: 0;
  right: 0;
  background: var(--bg-card);
  z-index: 2;
  transform: rotate(3deg);
  animation: heroCardFloat 4s ease-in-out infinite;
}

@keyframes heroCardFloat {
  0%, 100% { transform: rotate(3deg) translateY(0); }
  50%       { transform: rotate(3deg) translateY(-10px); }
}

.card-label {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(0,0,0,0.5);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: var(--radius-full);
  z-index: 2;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.card-label-after {
  background: rgba(99,102,241,0.8);
}

.hero-img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: var(--text-muted);
  position: relative;
}

.checker-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(45deg, #ccc 25%, transparent 25%),
    linear-gradient(-45deg, #ccc 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #ccc 75%),
    linear-gradient(-45deg, transparent 75%, #ccc 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0px;
  opacity: 0;
}

.checker-bg.visible { opacity: 0.15; }

.hero-arrow-badge {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  background: var(--gradient-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.1rem;
  box-shadow: 0 4px 20px rgba(99,102,241,0.5);
  z-index: 3;
  animation: spin-slow 6s linear infinite;
}

@keyframes spin-slow {
  0%   { transform: translate(-50%,-50%) rotate(0deg); }
  100% { transform: translate(-50%,-50%) rotate(360deg); }
}

/* Scroll Indicator */
.scroll-indicator {
  position: absolute;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  width: 28px;
  height: 48px;
  border: 2px solid var(--border-default);
  border-radius: var(--radius-full);
  display: flex;
  justify-content: center;
  padding-top: 8px;
  z-index: var(--z-base);
}

.scroll-dot {
  width: 5px;
  height: 12px;
  background: var(--clr-primary);
  border-radius: var(--radius-full);
  animation: scrollBounce 2s ease-in-out infinite;
}

@keyframes scrollBounce {
  0%, 100% { transform: translateY(0); opacity: 1; }
  50%       { transform: translateY(12px); opacity: 0.3; }
}

/* ─────────────────────────────────────────
   10. FEATURES SECTION
───────────────────────────────────────── */
.features-section {
  padding: var(--space-4xl) 0;
  background: var(--bg-secondary);
  position: relative;
}

[data-theme="dark"] .features-section {
  background: var(--bg-secondary);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--space-xl);
}

.feature-card {
  padding: var(--space-xl);
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--gradient-primary);
  opacity: 0;
  transition: opacity var(--transition-base);
}

.feature-card:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-md);
}

.feature-card:hover::before { opacity: 1; }

.feature-icon {
  width: 54px;
  height: 54px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.375rem;
  margin-bottom: var(--space-lg);
}

.feature-icon-purple { background: rgba(139,92,246,0.15); color: #a78bfa; }
.feature-icon-blue   { background: rgba(59,130,246,0.15); color: #60a5fa; }
.feature-icon-green  { background: rgba(16,185,129,0.15); color: #34d399; }
.feature-icon-orange { background: rgba(245,158,11,0.15); color: #fbbf24; }
.feature-icon-pink   { background: rgba(236,72,153,0.15); color: #f472b6; }
.feature-icon-cyan   { background: rgba(6,182,212,0.15);  color: #22d3ee; }

.feature-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--space-sm);
}

.feature-desc {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* ─────────────────────────────────────────
   11. HOW IT WORKS
───────────────────────────────────────── */
.how-section {
  padding: var(--space-4xl) 0;
  background: var(--bg-primary);
}

.steps-row {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: var(--space-lg);
  flex-wrap: wrap;
}

.step-card {
  flex: 1;
  min-width: 220px;
  max-width: 300px;
  text-align: center;
  padding: var(--space-xl);
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-xl);
  position: relative;
  transition: transform var(--transition-base);
}

.step-card:hover { transform: translateY(-4px); }

.step-number {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  color: var(--clr-primary-light);
  background: var(--bg-primary);
  border: 1px solid rgba(99,102,241,0.3);
  padding: 3px 10px;
  border-radius: var(--radius-full);
}

.step-icon {
  width: 64px;
  height: 64px;
  background: rgba(99,102,241,0.12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: var(--clr-primary-light);
  margin: 0 auto var(--space-lg);
  border: 1px solid rgba(99,102,241,0.2);
}

.step-title {
  font-size: 1.0625rem;
  font-weight: 700;
  margin-bottom: var(--space-sm);
  color: var(--text-primary);
}

.step-desc {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

.step-connector {
  display: flex;
  align-items: center;
  color: var(--text-muted);
  font-size: 1.25rem;
  padding-top: var(--space-xl);
  flex-shrink: 0;
}

/* ─────────────────────────────────────────
   12. UPLOAD / TOOL SECTION
───────────────────────────────────────── */
.upload-section {
  padding: var(--space-4xl) 0;
  background: var(--bg-secondary);
  position: relative;
}

[data-theme="dark"] .upload-section {
  background: linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%);
}

.tool-card {
  max-width: 860px;
  margin: 0 auto;
  padding: var(--space-2xl);
  min-height: 480px;
  display: flex;
  flex-direction: column;
}

.tool-state { width: 100%; flex: 1; }

/* ── Drop Zone ── */
.drop-zone {
  border: 2px dashed var(--border-default);
  border-radius: var(--radius-xl);
  padding: var(--space-3xl) var(--space-xl);
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-base);
  position: relative;
  background: var(--bg-input);
}

.drop-zone:hover,
.drop-zone.drag-over {
  border-color: var(--clr-primary);
  background: rgba(99,102,241,0.06);
  box-shadow: 0 0 0 4px rgba(99,102,241,0.1);
  transform: scale(1.005);
}

.drop-zone.drag-over {
  border-style: solid;
  transform: scale(1.02);
}

#fileInput {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
  z-index: var(--z-above);
}

.drop-zone-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  pointer-events: none;
}

/* Drop Icon Animation */
.drop-icon-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-sm);
}

.drop-icon-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(99,102,241,0.25);
  animation: ringExpand 3s ease-in-out infinite;
}

.drop-icon-ring { width: 80px; height: 80px; }
.drop-icon-ring.ring-2 {
  width: 100px;
  height: 100px;
  animation-delay: 1s;
  border-color: rgba(99,102,241,0.15);
}

@keyframes ringExpand {
  0%   { transform: scale(0.8); opacity: 0.8; }
  50%  { transform: scale(1.1); opacity: 0.3; }
  100% { transform: scale(0.8); opacity: 0.8; }
}

.drop-icon-center {
  position: relative;
  z-index: 1;
  width: 60px;
  height: 60px;
  background: var(--gradient-primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(99,102,241,0.4);
}

.drop-icon {
  font-size: 1.5rem;
  color: #fff;
  animation: iconFloat 2s ease-in-out infinite;
}

@keyframes iconFloat {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-4px); }
}

.drop-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
}

.drop-subtitle {
  font-size: 0.9375rem;
  color: var(--text-secondary);
}

.drop-formats {
  display: flex;
  gap: var(--space-sm);
  flex-wrap: wrap;
  justify-content: center;
}

.format-badge {
  background: rgba(99,102,241,0.1);
  border: 1px solid rgba(99,102,241,0.2);
  color: var(--clr-primary-light);
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.drop-limit {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.btn-upload {
  pointer-events: none;
  margin-top: var(--space-sm);
}

/* ── Error Message ── */
.error-message {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  background: rgba(239,68,68,0.1);
  border: 1px solid rgba(239,68,68,0.3);
  color: #f87171;
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-lg);
  margin-top: var(--space-lg);
  font-size: 0.9375rem;
  animation: shake 0.5s ease;
}

.error-message i { flex-shrink: 0; font-size: 1.1rem; }
.error-message span { flex: 1; }
.error-close {
  background: none;
  border: none;
  color: #f87171;
  font-size: 1.25rem;
  cursor: pointer;
  line-height: 1;
  padding: 0 4px;
  opacity: 0.7;
  transition: opacity var(--transition-fast);
}
.error-close:hover { opacity: 1; }

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%       { transform: translateX(-8px); }
  40%       { transform: translateX(8px); }
  60%       { transform: translateX(-5px); }
  80%       { transform: translateX(5px); }
}

/* ── Preview State ── */
.preview-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
  align-items: center;
}

.preview-img-wrapper {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid var(--border-default);
  background: var(--bg-input);
}

.preview-label {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(0,0,0,0.6);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  z-index: 2;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.preview-img {
  width: 100%;
  max-height: 320px;
  object-fit: contain;
  display: block;
}

.preview-info {
  padding: var(--space-sm) var(--space-md);
  font-size: 0.8125rem;
  color: var(--text-muted);
  background: var(--bg-input);
  border-top: 1px solid var(--border-subtle);
}

.preview-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.preview-actions-header {
  text-align: center;
}

.preview-actions-icon {
  font-size: 2.5rem;
  color: var(--clr-success);
  margin-bottom: var(--space-sm);
}

.preview-actions-header h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--space-sm);
}

.preview-actions-header p {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* Progress Bar */
.progress-wrapper {
  margin-top: var(--space-sm);
}

.progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-bottom: var(--space-sm);
}

.progress-bar {
  height: 6px;
  background: var(--bg-input);
  border-radius: var(--radius-full);
  overflow: hidden;
  border: 1px solid var(--border-subtle);
}

.progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: var(--radius-full);
  width: 0%;
  transition: width 0.3s ease;
}

/* ── Loading State ── */
.loading-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: var(--space-lg);
  text-align: center;
}

/* AI Loader */
.ai-loader {
  position: relative;
  width: 100px;
  height: 100px;
  margin-bottom: var(--space-md);
}

.ai-loader-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid transparent;
}

.ring-a {
  inset: 0;
  border-top-color: #6366f1;
  border-right-color: rgba(99,102,241,0.3);
  animation: spinCW 1.2s linear infinite;
}

.ring-b {
  inset: 12px;
  border-top-color: #8b5cf6;
  border-left-color: rgba(139,92,246,0.3);
  animation: spinCCW 1.8s linear infinite;
}

.ring-c {
  inset: 24px;
  border-top-color: #06b6d4;
  border-right-color: rgba(6,182,212,0.3);
  animation: spinCW 1.5s linear infinite;
}

.ai-loader-core {
  position: absolute;
  inset: 36px;
  background: rgba(99,102,241,0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--clr-primary-light);
  font-size: 0.9rem;
}

@keyframes spinCW  { to { transform: rotate(360deg);  } }
@keyframes spinCCW { to { transform: rotate(-360deg); } }

.loading-title {
  font-size: 1.5rem;
  font-weight: 700;
}

.loading-subtitle {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

/* Loading Steps */
.loading-steps {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  text-align: left;
  min-width: 220px;
  margin-top: var(--space-md);
}

.loading-step {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: 0.9rem;
  color: var(--text-muted);
  padding: 6px 12px;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.loading-step i { width: 16px; text-align: center; font-size: 0.85rem; }

.loading-step.active {
  color: var(--clr-success);
  background: rgba(16,185,129,0.08);
}

.loading-step.current {
  color: var(--clr-primary-light);
  background: rgba(99,102,241,0.08);
}

/* ── Result State ── */
.result-header {
  text-align: center;
  margin-bottom: var(--space-xl);
}

.result-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  background: rgba(16,185,129,0.12);
  border: 1px solid rgba(16,185,129,0.3);
  color: #34d399;
  padding: 0.5rem 1.25rem;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.9375rem;
}

/* Comparison Slider */
.comparison-section {
  margin-bottom: var(--space-xl);
}

.comparison-title {
  text-align: center;
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: var(--space-sm);
}

.comparison-hint {
  text-align: center;
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-bottom: var(--space-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
}

.comparison-slider-wrapper {
  position: relative;
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
  border-radius: var(--radius-xl);
  overflow: hidden;
  cursor: ew-resize;
  user-select: none;
  aspect-ratio: 16 / 10;
  border: 1px solid var(--border-default);
  box-shadow: var(--shadow-md);
}

.comparison-img-container {
  position: absolute;
  inset: 0;
}

.comparison-after { z-index: 1; }
.comparison-before {
  z-index: 2;
  clip-path: inset(0 50% 0 0);
  transition: clip-path 0s;
}

/* Checkered pattern for transparency */
.checker-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(45deg, #888 25%, transparent 25%),
    linear-gradient(-45deg, #888 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #888 75%),
    linear-gradient(-45deg, transparent 75%, #888 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
  opacity: 0.15;
  z-index: 0;
}

.comparison-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  position: relative;
  z-index: 1;
}

/* Slider Handle */
.slider-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  pointer-events: none;
}

.slider-line {
  flex: 1;
  width: 2px;
  background: #fff;
  box-shadow: 0 0 8px rgba(0,0,0,0.5);
}

.slider-btn {
  width: 42px;
  height: 42px;
  background: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--clr-primary-dark);
  font-size: 0.9rem;
  box-shadow: 0 2px 16px rgba(0,0,0,0.3);
  flex-shrink: 0;
}

.slider-label {
  position: absolute;
  top: 12px;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  color: #fff;
  z-index: 3;
}

.slider-label-left  { left: 12px;  background: rgba(0,0,0,0.55); }
.slider-label-right { right: 12px; background: rgba(99,102,241,0.75); }

/* Download Section */
.download-section {
  text-align: center;
  padding-top: var(--space-xl);
  border-top: 1px solid var(--border-subtle);
  margin-top: var(--space-xl);
}

.download-title {
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: var(--space-lg);
}

.download-buttons {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: var(--space-md);
}

.download-note {
  font-size: 0.8125rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.result-reset {
  margin-top: var(--space-lg);
  max-width: 320px;
  margin-left: auto;
  margin-right: auto;
}

/* ─────────────────────────────────────────
   13. TRUST SECTION
───────────────────────────────────────── */
.trust-section {
  padding: var(--space-3xl) 0;
  background: var(--bg-primary);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.trust-heading {
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: var(--space-xl);
}

.trust-logos {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2xl);
  flex-wrap: wrap;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  color: var(--text-muted);
  font-size: 0.9375rem;
  font-weight: 500;
  transition: color var(--transition-fast);
}

.trust-item i { font-size: 1.25rem; }
.trust-item:hover { color: var(--text-secondary); }

/* ─────────────────────────────────────────
   14. FAQ SECTION
───────────────────────────────────────── */
.faq-section {
  padding: var(--space-4xl) 0;
  background: var(--bg-secondary);
}

.faq-container { max-width: 800px !important; }

.faq-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.faq-item {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--bg-card);
  transition: border-color var(--transition-fast);
}

.faq-item:hover { border-color: var(--border-default); }

.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: var(--space-lg) var(--space-xl);
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: color var(--transition-fast);
}

.faq-question:hover { color: var(--clr-primary-light); }

.faq-chevron {
  flex-shrink: 0;
  color: var(--text-muted);
  transition: transform var(--transition-base);
  font-size: 0.875rem;
}

.faq-item.is-open .faq-chevron {
  transform: rotate(180deg);
  color: var(--clr-primary-light);
}

.faq-answer {
  padding: 0 var(--space-xl) var(--space-lg);
  border-top: 1px solid var(--border-subtle);
}

.faq-answer p {
  font-size: 0.9375rem;
  color: var(--text-secondary);
  line-height: 1.75;
  padding-top: var(--space-md);
}

.faq-answer a {
  color: var(--clr-primary-light);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.faq-answer code {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  background: rgba(99,102,241,0.1);
  color: var(--clr-primary-light);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}

/* ─────────────────────────────────────────
   15. CTA SECTION
───────────────────────────────────────── */
.cta-section {
  padding: var(--space-4xl) 0;
  background: var(--bg-primary);
}

.cta-card {
  position: relative;
  padding: var(--space-3xl) var(--space-2xl);
  text-align: center;
  overflow: hidden;
  background: var(--gradient-primary) !important;
  border: none !important;
}

.cta-content { position: relative; z-index: 2; }

.cta-title {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  color: #fff;
  margin-bottom: var(--space-md);
  letter-spacing: -0.03em;
}

.cta-subtitle {
  font-size: 1.0625rem;
  color: rgba(255,255,255,0.8);
  margin-bottom: var(--space-xl);
}

.cta-decoration { position: absolute; inset: 0; pointer-events: none; }

.cta-blob {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.08);
}
.cta-blob-1 { width: 300px; height: 300px; top: -100px; right: -80px; }
.cta-blob-2 { width: 200px; height: 200px; bottom: -60px; left: -40px; }

/* ─────────────────────────────────────────
   16. FOOTER
───────────────────────────────────────── */
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-subtle);
  padding-top: var(--space-3xl);
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1.5fr;
  gap: var(--space-2xl);
  padding-bottom: var(--space-2xl);
}

.footer-logo { margin-bottom: var(--space-md); }

.footer-tagline {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.65;
  margin-bottom: var(--space-lg);
  max-width: 260px;
}

.footer-socials {
  display: flex;
  gap: var(--space-sm);
}

.social-link {
  width: 36px;
  height: 36px;
  background: var(--bg-input);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  font-size: 0.9rem;
  transition: all var(--transition-fast);
}

.social-link:hover {
  background: rgba(99,102,241,0.15);
  color: var(--clr-primary-light);
  border-color: rgba(99,102,241,0.3);
  transform: translateY(-2px);
}

.footer-col-title {
  font-size: 0.8125rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-primary);
  margin-bottom: var(--space-lg);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.footer-link {
  font-size: 0.9rem;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
  line-height: 1.5;
}

.footer-link:hover { color: var(--clr-primary-light); }

.footer-api-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-md);
}

.footer-api-btn { width: 100%; justify-content: center; }

/* Footer Bottom */
.footer-bottom {
  border-top: 1px solid var(--border-subtle);
  padding: var(--space-lg) 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.footer-copy {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.footer-link-inline {
  color: var(--clr-primary-light);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.footer-bottom-links {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.footer-link-sm {
  font-size: 0.8125rem;
  color: var(--text-muted);
  transition: color var(--transition-fast);
}
.footer-link-sm:hover { color: var(--clr-primary-light); }

/* ─────────────────────────────────────────
   17. TOAST NOTIFICATIONS
───────────────────────────────────────── */
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 360px;
}

.toast {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(16px);
  border: 1px solid;
  box-shadow: var(--shadow-lg);
  animation: toastIn 0.4s var(--transition-spring) forwards;
  min-width: 280px;
  font-size: 0.9rem;
  font-weight: 500;
}

.toast.toast-out { animation: toastOut 0.3s ease forwards; }

.toast-success {
  background: rgba(16,185,129,0.15);
  border-color: rgba(16,185,129,0.3);
  color: #34d399;
}
.toast-error {
  background: rgba(239,68,68,0.15);
  border-color: rgba(239,68,68,0.3);
  color: #f87171;
}
.toast-info {
  background: rgba(99,102,241,0.15);
  border-color: rgba(99,102,241,0.3);
  color: var(--clr-primary-light);
}
.toast-warning {
  background: rgba(245,158,11,0.15);
  border-color: rgba(245,158,11,0.3);
  color: #fbbf24;
}

@keyframes toastIn  {
  from { transform: translateX(110%); opacity: 0; }
  to   { transform: translateX(0);   opacity: 1; }
}
@keyframes toastOut {
  from { transform: translateX(0);   opacity: 1; }
  to   { transform: translateX(110%); opacity: 0; }
}

/* ─────────────────────────────────────────
   18. BACK TO TOP BUTTON
───────────────────────────────────────── */
.back-to-top {
  position: fixed;
  bottom: 90px;
  right: 24px;
  width: 44px;
  height: 44px;
  background: var(--gradient-primary);
  color: #fff;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  box-shadow: 0 4px 16px rgba(99,102,241,0.4);
  cursor: pointer;
  z-index: var(--z-above);
  transition: all var(--transition-base);
  opacity: 0;
  transform: translateY(10px);
}

.back-to-top.visible {
  opacity: 1;
  transform: translateY(0);
}

.back-to-top:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 24px rgba(99,102,241,0.6);
}

/* ─────────────────────────────────────────
   19. GENERIC ANIMATIONS
───────────────────────────────────────── */
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0);    }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

/* Intersection Observer animation classes */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.animate-on-scroll.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ─────────────────────────────────────────
   20. RESPONSIVE — TABLET (max 1024px)
───────────────────────────────────────── */
@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-xl);
  }

  .footer-brand { grid-column: 1 / -1; }

  .hero-illustration { display: none; }

  .preview-layout {
    grid-template-columns: 1fr;
  }
}

/* ─────────────────────────────────────────
   21. RESPONSIVE — MOBILE (max 768px)
───────────────────────────────────────── */
@media (max-width: 768px) {
  /* Navbar */
  .nav-links { display: none; }
  .nav-cta   { display: none; }
  .mobile-menu-btn { display: flex; }

  /* Hero */
  .hero {
    padding: calc(68px + var(--space-xl)) var(--space-md) var(--space-3xl);
    text-align: center;
  }

  .hero-cta-group { flex-direction: column; align-items: center; }

  .hero-stats {
    gap: var(--space-lg);
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }

  .stat-divider { display: none; }

  /* Sections */
  .section-container { padding: 0 var(--space-md); }

  .features-grid { grid-template-columns: 1fr; gap: var(--space-md); }

  .steps-row { flex-direction: column; align-items: center; }
  .step-connector {
    transform: rotate(90deg);
    padding: 0;
  }

  /* Tool */
  .tool-card { padding: var(--space-lg); }

  /* Footer */
  .footer-grid { grid-template-columns: 1fr; }
  .footer-brand { grid-column: auto; }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
    gap: var(--space-sm);
  }

  /* Toast */
  .toast-container {
    left: 16px;
    right: 16px;
    bottom: 16px;
    max-width: none;
  }

  /* Slider labels */
  .comparison-slider-wrapper { aspect-ratio: 4/3; }
}

/* ─────────────────────────────────────────
   22. RESPONSIVE — SMALL MOBILE (max 480px)
───────────────────────────────────────── */
@media (max-width: 480px) {
  .hero-title { font-size: 2.25rem; }
  .drop-zone  { padding: var(--space-xl) var(--space-md); }
  .download-buttons { flex-direction: column; align-items: stretch; }
  .download-buttons .btn { width: 100%; }
  .trust-logos { gap: var(--space-lg); }

  .loading-steps { min-width: 100%; }
}

/* ─────────────────────────────────────────
   23. REDUCED MOTION
───────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ─────────────────────────────────────────
   24. PRINT STYLES
───────────────────────────────────────── */
@media print {
  .navbar, .hero-bg, .scroll-indicator,
  .back-to-top, .toast-container { display: none !important; }
  body { background: #fff; color: #000; }
}

