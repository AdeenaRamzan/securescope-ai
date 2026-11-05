import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDir = path.resolve(__dirname, '..');
const rootDir = path.resolve(frontendDir, '..');

const width = 1200;
const height = 630;

const svgContent = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background Gradients -->
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#07090e" />
      <stop offset="50%" stop-color="#0a0f1d" />
      <stop offset="100%" stop-color="#060810" />
    </linearGradient>

    <!-- Ambient Glows -->
    <radialGradient id="cyanGlow" cx="0.15" cy="0.15" r="0.6">
      <stop offset="0%" stop-color="#00d5ff" stop-opacity="0.22" />
      <stop offset="60%" stop-color="#00d5ff" stop-opacity="0.03" />
      <stop offset="100%" stop-color="#00d5ff" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="pinkGlow" cx="0.85" cy="0.8" r="0.55">
      <stop offset="0%" stop-color="#ff3ea5" stop-opacity="0.18" />
      <stop offset="60%" stop-color="#ff3ea5" stop-opacity="0.02" />
      <stop offset="100%" stop-color="#ff3ea5" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="purpleGlow" cx="0.6" cy="0.3" r="0.5">
      <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.16" />
      <stop offset="60%" stop-color="#7c3aed" stop-opacity="0.02" />
      <stop offset="100%" stop-color="#7c3aed" stop-opacity="0" />
    </radialGradient>

    <!-- Text Gradients -->
    <linearGradient id="cyanPinkGrad" x1="0" y1="0" x2="100%" y2="0">
      <stop offset="0%" stop-color="#00d5ff" />
      <stop offset="50%" stop-color="#a855f7" />
      <stop offset="100%" stop-color="#ff3ea5" />
    </linearGradient>

    <linearGradient id="titleGrad" x1="0" y1="0" x2="100%" y2="0">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="70%" stop-color="#e2f5ff" />
      <stop offset="100%" stop-color="#00d5ff" />
    </linearGradient>

    <!-- Card Background & Border Gradients -->
    <linearGradient id="cardBg" x1="0" y1="0" x2="480" y2="490" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0d1424" stop-opacity="0.95" />
      <stop offset="100%" stop-color="#090d18" stop-opacity="0.92" />
    </linearGradient>

    <linearGradient id="cardBorder" x1="0" y1="0" x2="480" y2="490" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#00d5ff" stop-opacity="0.5" />
      <stop offset="50%" stop-color="#7c3aed" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#ff3ea5" stop-opacity="0.4" />
    </linearGradient>

    <!-- Grid Pattern -->
    <pattern id="cyberGrid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.025)" stroke-width="1" />
      <circle cx="0" cy="0" r="1" fill="rgba(0, 213, 255, 0.12)" />
    </pattern>

    <!-- Code Highlight Underlay -->
    <linearGradient id="codeHighlight" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0.05" />
    </linearGradient>
  </defs>

  <style>
    .font-sans { font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, 'Inter', Roboto, sans-serif; }
    .font-mono { font-family: 'Cascadia Code', 'Fira Code', 'Consolas', 'Courier New', monospace; }
  </style>

  <!-- 1. Background Layers -->
  <rect width="1200" height="630" fill="url(#bgGrad)" />
  <rect width="1200" height="630" fill="url(#cyberGrid)" />
  <rect width="1200" height="630" fill="url(#cyanGlow)" />
  <rect width="1200" height="630" fill="url(#pinkGlow)" />
  <rect width="1200" height="630" fill="url(#purpleGlow)" />

  <!-- Outer frame border with glowing edges -->
  <rect x="1" y="1" width="1198" height="628" fill="none" stroke="rgba(0, 213, 255, 0.15)" stroke-width="2" />
  <line x1="0" y1="0" x2="180" y2="0" stroke="#00d5ff" stroke-width="4" stroke-opacity="0.8" />
  <line x1="0" y1="0" x2="0" y2="180" stroke="#00d5ff" stroke-width="4" stroke-opacity="0.8" />
  <line x1="1200" y1="630" x2="1020" y2="630" stroke="#ff3ea5" stroke-width="4" stroke-opacity="0.8" />
  <line x1="1200" y1="630" x2="1200" y2="450" stroke="#ff3ea5" stroke-width="4" stroke-opacity="0.8" />

  <!-- ==================== LEFT COLUMN: BRANDING & HEADLINE ==================== -->
  <g transform="translate(70, 65)">
    <!-- Top Pill Badge -->
    <g>
      <rect x="0" y="0" width="345" height="36" rx="18" fill="rgba(0, 213, 255, 0.08)" stroke="rgba(0, 213, 255, 0.4)" stroke-width="1.2" />
      <!-- Mini Shield Icon -->
      <path d="M18 10 L25 13 V20 C25 24 21 27 18 28 C15 27 11 24 11 20 V13 Z" fill="none" stroke="#00d5ff" stroke-width="1.8" stroke-linejoin="round" />
      <text x="36" y="23" class="font-sans" font-size="12" font-weight="700" fill="#00d5ff" letter-spacing="1.2">AI-POWERED VULNERABILITY SCANNER</text>
    </g>

    <!-- Main Title -->
    <g transform="translate(0, 82)">
      <text x="0" y="0" class="font-sans" font-size="52" font-weight="900" fill="url(#titleGrad)" letter-spacing="-0.5">SecureScope AI</text>
    </g>

    <!-- Punchline -->
    <g transform="translate(0, 134)">
      <text x="0" y="0" class="font-sans" font-size="32" font-weight="700" fill="#e2e8f0" letter-spacing="-0.3">Detect Vulnerabilities</text>
      <text x="0" y="42" class="font-sans" font-size="32" font-weight="800" fill="url(#cyanPinkGrad)" letter-spacing="-0.3">Before They Strike.</text>
    </g>

    <!-- Subtitle / Value Prop -->
    <g transform="translate(0, 222)">
      <text x="0" y="0" class="font-sans" font-size="16.5" font-weight="400" fill="#94a3b8" line-height="24">Deep Python code analysis combining ensemble ML,</text>
      <text x="0" y="26" class="font-sans" font-size="16.5" font-weight="400" fill="#94a3b8" line-height="24">BiLSTM sequence models, and CodeBERT with RAG.</text>
    </g>

    <!-- Feature Pill Badges -->
    <g transform="translate(0, 290)">
      <!-- Badge 1: CodeBERT -->
      <rect x="0" y="0" width="145" height="32" rx="16" fill="rgba(0, 213, 255, 0.1)" stroke="rgba(0, 213, 255, 0.35)" />
      <text x="72" y="20" class="font-sans" font-size="12" font-weight="600" fill="#00d5ff" text-anchor="middle">⚡ CodeBERT F1 0.95</text>

      <!-- Badge 2: BiLSTM -->
      <rect x="155" y="0" width="138" height="32" rx="16" fill="rgba(124, 58, 237, 0.1)" stroke="rgba(124, 58, 237, 0.4)" />
      <text x="224" y="20" class="font-sans" font-size="12" font-weight="600" fill="#c084fc" text-anchor="middle">🧠 BiLSTM Model</text>

      <!-- Badge 3: OWASP -->
      <rect x="303" y="0" width="160" height="32" rx="16" fill="rgba(255, 62, 165, 0.1)" stroke="rgba(255, 62, 165, 0.4)" />
      <text x="383" y="20" class="font-sans" font-size="12" font-weight="600" fill="#f472b6" text-anchor="middle">🛡️ OWASP Remediation</text>

      <!-- Badge 4: Ensemble -->
      <rect x="0" y="40" width="170" height="32" rx="16" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.35)" />
      <text x="85" y="60" class="font-sans" font-size="12" font-weight="600" fill="#34d399" text-anchor="middle">📊 3-Phase ML Cascade</text>

      <!-- Badge 5: Real-Time Scoring -->
      <rect x="180" y="40" width="168" height="32" rx="16" fill="rgba(245, 158, 11, 0.1)" stroke="rgba(245, 158, 11, 0.35)" />
      <text x="264" y="60" class="font-sans" font-size="12" font-weight="600" fill="#fbbf24" text-anchor="middle">⚡ Real-Time Scoring</text>
    </g>

    <!-- Bottom URL & Status -->
    <g transform="translate(0, 420)">
      <!-- Live Indicator Dot with Pulse Ring -->
      <circle cx="10" cy="10" r="10" fill="rgba(16, 185, 129, 0.2)" />
      <circle cx="10" cy="10" r="5" fill="#10b981" />
      <text x="30" y="16" class="font-sans" font-size="18" font-weight="700" fill="#00d5ff">securescope-ai.vercel.app</text>
      <text x="280" y="16" class="font-sans" font-size="14" font-weight="500" fill="#64748b">|  Live Demo &amp; API Docs</text>
    </g>
  </g>

  <!-- ==================== RIGHT COLUMN: CYBER SCAN INSPECTOR CARD ==================== -->
  <g transform="translate(630, 60)">
    <!-- Main Card Body -->
    <rect x="0" y="0" width="500" height="495" rx="18" fill="url(#cardBg)" stroke="url(#cardBorder)" stroke-width="1.8" />

    <!-- Card Top Header / Window Controls -->
    <g transform="translate(24, 20)">
      <!-- 3 macOS Style Dots -->
      <circle cx="8" cy="8" r="6" fill="#ef4444" />
      <circle cx="28" cy="8" r="6" fill="#f59e0b" />
      <circle cx="48" cy="8" r="6" fill="#10b981" />
      
      <!-- File title -->
      <text x="76" y="12" class="font-mono" font-size="13" font-weight="500" fill="#94a3b8">vulnerability_scan.py</text>
      
      <!-- Right mode pill -->
      <rect x="340" y="-3" width="112" height="24" rx="12" fill="rgba(124, 58, 237, 0.2)" stroke="rgba(124, 58, 237, 0.6)" stroke-width="1" />
      <text x="396" y="13" class="font-sans" font-size="10.5" font-weight="700" fill="#c084fc" text-anchor="middle">DEEP SCAN ACTIVE</text>
    </g>

    <!-- Divider Line -->
    <line x1="0" y1="52" x2="500" y2="52" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />

    <!-- Risk Alert Banner -->
    <g transform="translate(24, 68)">
      <rect x="0" y="0" width="452" height="64" rx="10" fill="rgba(239, 68, 68, 0.12)" stroke="rgba(239, 68, 68, 0.45)" stroke-width="1.2" />
      
      <!-- Warning Icon Badge -->
      <rect x="14" y="14" width="36" height="36" rx="8" fill="rgba(239, 68, 68, 0.2)" />
      <text x="32" y="38" font-size="18" text-anchor="middle">⚠️</text>
      
      <!-- Alert Text -->
      <text x="62" y="30" class="font-sans" font-size="15" font-weight="800" fill="#f87171" letter-spacing="0.5">CRITICAL VULNERABILITY DETECTED</text>
      <text x="62" y="49" class="font-sans" font-size="12.5" font-weight="600" fill="#fca5a5">SQL Injection · CWE-89 · OWASP A03:2021</text>

      <!-- Risk Score Tag on Right -->
      <rect x="360" y="16" width="78" height="32" rx="6" fill="#ef4444" />
      <text x="399" y="37" class="font-sans" font-size="13" font-weight="800" fill="#ffffff" text-anchor="middle">HIGH</text>
    </g>

    <!-- Code Block with Highlight -->
    <g transform="translate(24, 148)">
      <!-- Code Container -->
      <rect x="0" y="0" width="452" height="185" rx="10" fill="#060913" stroke="rgba(255, 255, 255, 0.08)" stroke-width="1" />

      <!-- Highlight band behind vulnerable line (Line 3) -->
      <rect x="1" y="66" width="450" height="34" fill="url(#codeHighlight)" />
      <line x1="0" y1="66" x2="0" y2="100" stroke="#ef4444" stroke-width="4" />

      <!-- Line Numbers -->
      <g class="font-mono" font-size="12.5" fill="#475569">
        <text x="18" y="30">01</text>
        <text x="18" y="58">02</text>
        <text x="18" y="86">03</text>
        <text x="18" y="120">04</text>
        <text x="18" y="148">05</text>
      </g>

      <!-- Code Syntax -->
      <g class="font-mono" font-size="12.5">
        <!-- Line 1 -->
        <text x="50" y="30">
          <tspan fill="#c084fc">def</tspan> <tspan fill="#60a5fa">get_user_account</tspan><tspan fill="#cbd5e1">(user_id, token):</tspan>
        </text>

        <!-- Line 2 -->
        <text x="50" y="58">
          <tspan fill="#94a3b8">    # Validate session token</tspan>
        </text>

        <!-- Line 3 (VULNERABLE) -->
        <text x="50" y="86">
          <tspan fill="#f87171" font-weight="700">    query = </tspan><tspan fill="#fca5a5" font-weight="700">f"SELECT * FROM users WHERE id='{user_id}'"</tspan>
        </text>

        <!-- Line 4 (Detection Marker) -->
        <text x="50" y="120">
          <tspan fill="#ef4444">    # ➔ FLAGGED: String Interpolation Injection</tspan>
        </text>

        <!-- Line 5 -->
        <text x="50" y="148">
          <tspan fill="#c084fc">    return</tspan> <tspan fill="#cbd5e1">db.session.execute(query).fetchone()</tspan>
        </text>
      </g>
    </g>

    <!-- Bottom Metrics Grid (3 mini cards) -->
    <g transform="translate(24, 348)">
      <!-- Metric 1: Confidence -->
      <rect x="0" y="0" width="142" height="74" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="rgba(0, 213, 255, 0.25)" stroke-width="1" />
      <text x="14" y="25" class="font-sans" font-size="10.5" font-weight="700" fill="#64748b" letter-spacing="0.8">CONFIDENCE</text>
      <text x="14" y="55" class="font-sans" font-size="24" font-weight="800" fill="#00d5ff">98.9%</text>

      <!-- Metric 2: Cascade Agreement -->
      <rect x="155" y="0" width="142" height="74" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="rgba(168, 85, 247, 0.25)" stroke-width="1" />
      <text x="169" y="25" class="font-sans" font-size="10.5" font-weight="700" fill="#64748b" letter-spacing="0.8">ML CASCADE</text>
      <text x="169" y="55" class="font-sans" font-size="18" font-weight="800" fill="#c084fc">4/4 Agree</text>

      <!-- Metric 3: Fix Available -->
      <rect x="310" y="0" width="142" height="74" rx="8" fill="rgba(15, 23, 42, 0.7)" stroke="rgba(16, 185, 129, 0.25)" stroke-width="1" />
      <text x="324" y="25" class="font-sans" font-size="10.5" font-weight="700" fill="#64748b" letter-spacing="0.8">RAG EXPLANATION</text>
      <text x="324" y="55" class="font-sans" font-size="18" font-weight="800" fill="#34d399">Remediated</text>
    </g>

    <!-- Bottom Tagline in Card -->
    <g transform="translate(24, 442)">
      <rect x="0" y="0" width="452" height="34" rx="6" fill="rgba(0, 213, 255, 0.05)" stroke="rgba(0, 213, 255, 0.15)" />
      <text x="226" y="22" class="font-sans" font-size="11.5" font-weight="600" fill="#94a3b8" text-anchor="middle">
        🛡️ Trained on 20,000+ real-world functions &amp; CodeBERT LoRA
      </text>
    </g>
  </g>
</svg>
`;

async function generate() {
  const publicOgPath = path.join(frontendDir, 'public', 'og-image.png');
  const appOgPath = path.join(frontendDir, 'app', 'opengraph-image.png');

  // Also write to D: drive if accessible to keep both in sync
  const dPublicOgPath = 'D:\\Portfolio Project 2026\\securescope-ai\\frontend\\public\\og-image.png';
  const dAppOgPath = 'D:\\Portfolio Project 2026\\securescope-ai\\frontend\\app\\opengraph-image.png';

  console.log('Rendering 1200x630 Open Graph image with sharp...');

  const buffer = await sharp(Buffer.from(svgContent))
    .resize(width, height)
    .png({ quality: 95, compressionLevel: 8 })
    .toBuffer();

  fs.mkdirSync(path.dirname(publicOgPath), { recursive: true });
  fs.mkdirSync(path.dirname(appOgPath), { recursive: true });

  fs.writeFileSync(publicOgPath, buffer);
  console.log(`Saved public asset: ${publicOgPath} (${buffer.length} bytes)`);

  fs.writeFileSync(appOgPath, buffer);
  console.log(`Saved app asset: ${appOgPath} (${buffer.length} bytes)`);

  try {
    fs.mkdirSync(path.dirname(dPublicOgPath), { recursive: true });
    fs.writeFileSync(dPublicOgPath, buffer);
    console.log(`Synced to D drive public: ${dPublicOgPath}`);
  } catch (e) {
    console.log(`Note: could not write to D drive public: ${e.message}`);
  }

  try {
    fs.mkdirSync(path.dirname(dAppOgPath), { recursive: true });
    fs.writeFileSync(dAppOgPath, buffer);
    console.log(`Synced to D drive app: ${dAppOgPath}`);
  } catch (e) {
    console.log(`Note: could not write to D drive app: ${e.message}`);
  }

  // Also save the svg source for reference/future edits
  const svgPath = path.join(frontendDir, 'public', 'og-image.svg');
  fs.writeFileSync(svgPath, svgContent);
  console.log(`Saved SVG source: ${svgPath}`);
}

generate().catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
