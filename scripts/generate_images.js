import fs from 'fs';
import path from 'path';

function buildProductSvg(title, subtitle, tag, iconType, bgGradStart, bgGradEnd, accentColor) {
  let iconContent = '';
  if (iconType === 'steel') {
    // Steel beams & coils
    iconContent = `
      <g stroke="${accentColor}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <rect x="220" y="140" width="360" height="50" rx="6" fill="rgba(255,255,255,0.08)"/>
        <rect x="250" y="210" width="300" height="50" rx="6" fill="rgba(255,255,255,0.08)"/>
        <rect x="280" y="280" width="240" height="50" rx="6" fill="rgba(255,255,255,0.08)"/>
        <line x1="180" y1="370" x2="620" y2="370" stroke-width="8"/>
        <circle cx="400" cy="240" r="140" stroke="rgba(201,162,75,0.25)" stroke-width="3" stroke-dasharray="10,10"/>
      </g>
    `;
  } else if (iconType === 'pipe') {
    // Steel pipes
    iconContent = `
      <g stroke="${accentColor}" stroke-width="5" fill="none" stroke-linecap="round">
        <ellipse cx="280" cy="240" rx="50" ry="90" fill="rgba(255,255,255,0.1)"/>
        <ellipse cx="280" cy="240" rx="25" ry="45"/>
        <line x1="280" y1="150" x2="580" y2="150" stroke-width="6"/>
        <line x1="280" y1="330" x2="580" y2="330" stroke-width="6"/>
        <ellipse cx="580" cy="240" rx="50" ry="90" fill="rgba(201,162,75,0.2)"/>
        <ellipse cx="580" cy="240" rx="25" ry="45"/>
      </g>
    `;
  } else if (iconType === 'metals') {
    // Non ferrous metals (aluminum & copper ingots)
    iconContent = `
      <g stroke="${accentColor}" stroke-width="4" fill="none" stroke-linejoin="round">
        <polygon points="240,280 340,170 560,170 460,280" fill="rgba(255,255,255,0.12)"/>
        <polygon points="240,280 460,280 460,350 240,350" fill="rgba(0,0,0,0.25)"/>
        <polygon points="460,280 560,170 560,240 460,350" fill="rgba(255,255,255,0.06)"/>
        <circle cx="400" cy="225" r="22" fill="${accentColor}" opacity="0.8"/>
      </g>
    `;
  } else if (iconType === 'chemical') {
    // Industrial Chemical flasks & molecular grid
    iconContent = `
      <g stroke="${accentColor}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M360,140 L440,140 M400,140 L400,210 L500,350 A24,24 0 0,1 480,380 L320,380 A24,24 0 0,1 300,350 Z" fill="rgba(201,162,75,0.15)"/>
        <line x1="330" y1="330" x2="470" y2="330" stroke-dasharray="6,6"/>
        <circle cx="360" cy="350" r="10" fill="${accentColor}"/>
        <circle cx="430" cy="320" r="8" fill="${accentColor}"/>
        <circle cx="400" cy="280" r="12" fill="none" stroke="${accentColor}"/>
      </g>
    `;
  } else if (iconType === 'coatings') {
    // Industrial Coatings / Paint & Spray
    iconContent = `
      <g stroke="${accentColor}" stroke-width="5" fill="none" stroke-linecap="round">
        <path d="M260,180 C340,130 460,130 540,180 C580,210 560,270 480,290 C400,310 330,340 380,390" fill="none" stroke-width="8"/>
        <circle cx="260" cy="180" r="30" fill="rgba(201,162,75,0.3)"/>
        <circle cx="540" cy="180" r="22" fill="rgba(255,255,255,0.15)"/>
        <path d="M220,370 L580,370" stroke-width="12" stroke="rgba(255,255,255,0.2)"/>
        <path d="M220,370 L440,370" stroke-width="12" stroke="${accentColor}"/>
      </g>
    `;
  } else if (iconType === 'adhesives') {
    // Adhesive films & tapes
    iconContent = `
      <g stroke="${accentColor}" stroke-width="5" fill="none">
        <circle cx="340" cy="240" r="85" fill="rgba(255,255,255,0.08)"/>
        <circle cx="340" cy="240" r="42" fill="rgba(11,30,54,0.85)"/>
        <path d="M340,155 L540,155 C570,155 580,180 580,210 L580,320" stroke-width="6" stroke-dasharray="12,6"/>
      </g>
    `;
  } else if (iconType === 'sourcing') {
    // Global Sourcing network map
    iconContent = `
      <g stroke="${accentColor}" stroke-width="4" fill="none">
        <circle cx="400" cy="240" r="115" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
        <ellipse cx="400" cy="240" rx="115" ry="48" stroke="rgba(255,255,255,0.25)"/>
        <ellipse cx="400" cy="240" rx="48" ry="115" stroke="rgba(255,255,255,0.25)"/>
        <line x1="285" y1="240" x2="515" y2="240"/>
        <circle cx="330" cy="205" r="10" fill="${accentColor}"/>
        <circle cx="470" cy="275" r="10" fill="#52b788"/>
        <path d="M330,205 Q400,155 470,275" stroke="${accentColor}" stroke-width="4" stroke-dasharray="8,5"/>
      </g>
    `;
  } else if (iconType === 'special') {
    // Specialized Precision Machining & Gear
    iconContent = `
      <g stroke="${accentColor}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="400" cy="240" r="75" fill="rgba(201,162,75,0.15)"/>
        <circle cx="400" cy="240" r="30"/>
        <path d="M400,140 L400,115 M400,340 L400,365 M300,240 L275,240 M500,240 L525,240 M329,169 L311,151 M471,311 L489,329 M329,311 L311,329 M471,169 L489,151" stroke-width="10"/>
      </g>
    `;
  } else if (iconType === 'factory') {
    // Industrial plant factory skyline
    iconContent = `
      <g stroke="${accentColor}" stroke-width="4" fill="none">
        <path d="M200,370 L200,200 L270,250 L270,200 L340,250 L340,170 L440,170 L440,370 Z" fill="rgba(255,255,255,0.1)"/>
        <line x1="480" y1="370" x2="480" y2="130" stroke-width="14" stroke="rgba(201,162,75,0.5)"/>
        <line x1="530" y1="370" x2="530" y2="110" stroke-width="18" stroke="rgba(201,162,75,0.7)"/>
        <line x1="160" y1="370" x2="640" y2="370" stroke-width="8"/>
      </g>
    `;
  } else {
    // Hero Industrial
    iconContent = `
      <g stroke="${accentColor}" stroke-width="4" fill="none">
        <rect x="200" y="140" width="400" height="230" rx="10" fill="rgba(255,255,255,0.06)"/>
        <circle cx="400" cy="255" r="70" stroke="#c9a24b" stroke-width="4"/>
        <path d="M280,370 L520,370 M400,100 L400,140" stroke-width="6"/>
      </g>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bgGradStart}" />
        <stop offset="60%" stop-color="${bgGradEnd}" />
        <stop offset="100%" stop-color="#071426" />
      </linearGradient>
      <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
        <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.04)" stroke-width="1" />
      </pattern>
      <linearGradient id="metalShine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="rgba(255,255,255,0)" />
        <stop offset="50%" stop-color="rgba(255,255,255,0.08)" />
        <stop offset="100%" stop-color="rgba(255,255,255,0)" />
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#bgGrad)" />
    <rect width="1200" height="800" fill="url(#grid)" />
    <rect width="1200" height="800" fill="url(#metalShine)" />
    
    <!-- Outer Frame Accents -->
    <rect x="40" y="40" width="1120" height="720" fill="none" stroke="rgba(201,162,75,0.25)" stroke-width="2" rx="8"/>
    <rect x="52" y="52" width="1096" height="696" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" rx="6"/>
    
    <!-- Center Graphic -->
    <g transform="translate(200, 90)">
      ${iconContent}
    </g>

    <!-- Category Tag Badge -->
    <rect x="80" y="80" width="180" height="42" rx="6" fill="${accentColor}" />
    <text x="170" y="106" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#0f2747" text-anchor="middle" letter-spacing="3">${tag}</text>

    <!-- Typography Bottom Panel -->
    <rect x="80" y="570" width="1040" height="150" rx="8" fill="rgba(11, 30, 54, 0.85)" stroke="rgba(255,255,255,0.12)" stroke-width="1.5" />
    <text x="120" y="628" font-family="system-ui, sans-serif" font-size="38" font-weight="700" fill="#ffffff">${title}</text>
    <text x="120" y="670" font-family="system-ui, sans-serif" font-size="19" font-weight="500" fill="${accentColor}">${subtitle}</text>
    <text x="1080" y="650" font-family="system-ui, sans-serif" font-size="15" font-weight="600" fill="rgba(255,255,255,0.5)" text-anchor="end" letter-spacing="2">HANYANG ENTERPRISE CO., LTD.</text>
  </svg>`;
}

const items = [
  { file: 'product_steel.jpg', title: 'Steel Materials & Coils', sub: 'Hot Rolled, Cold Rolled, Stainless Steel & Forging', tag: 'STEEL', icon: 'steel', start: '#0e243a', end: '#1a3a5c', accent: '#c9a24b' },
  { file: 'product_pipe.jpg', title: 'Steel Pipe & Tubes', sub: 'High-Pressure Seamless, ERW & Hydraulic Piping', tag: 'PIPE', icon: 'pipe', start: '#122b44', end: '#1f4368', accent: '#d4af37' },
  { file: 'product_nonferrous.jpg', title: 'Non-Ferrous Metals', sub: 'Aluminum Extrusions, Copper Alloys & Titanium', tag: 'METALS', icon: 'metals', start: '#0f2d3d', end: '#1a485e', accent: '#38bdf8' },
  { file: 'product_chemical.jpg', title: 'Industrial Chemicals', sub: 'Specialty Solvents, Resins & Process Reagents', tag: 'CHEMICAL', icon: 'chemical', start: '#18243b', end: '#293a5c', accent: '#a78bfa' },
  { file: 'product_coatings.jpg', title: 'Industrial Protective Coatings', sub: 'Heavy-Duty Anti-Corrosion & Heat Resistant Paint', tag: 'COATINGS', icon: 'coatings', start: '#1c2d38', end: '#2a4858', accent: '#34d399' },
  { file: 'product_adhesives.jpg', title: 'Adhesive & Protective Films', sub: 'Surface Protection, High-Temp Tapes & Optical Bonding', tag: 'ADHESIVE', icon: 'adhesives', start: '#1f2638', end: '#313d58', accent: '#f43f5e' },
  { file: 'product_sourcing.jpg', title: 'Global Sourcing Network', sub: 'Custom International Supply Chain via HY USA', tag: 'SOURCING', icon: 'sourcing', start: '#0d2d38', end: '#174758', accent: '#2dd4bf' },
  { file: 'product_special.jpg', title: 'Specialized Precision Products', sub: 'Superalloys & Custom Precision Machined Parts', tag: 'SPECIAL', icon: 'special', start: '#282038', end: '#3f3158', accent: '#fbbf24' },
  { file: 'hero_industrial.jpg', title: 'HANYANG ENTERPRISE', sub: 'Leading Industrial Materials Supplier Since 1983', tag: 'HANYANG', icon: 'hero', start: '#0b1e36', end: '#1b3b64', accent: '#c9a24b' },
  { file: 'about_factory.jpg', title: 'Quality Manufacturing & Supply', sub: 'Advanced Facility & Stringent Quality Standards', tag: 'FACILITY', icon: 'factory', start: '#102238', end: '#1e3d62', accent: '#c9a24b' }
];

const rootDir = process.cwd();
['images', 'public/images', 'dist/images'].forEach(dirName => {
  const fullPath = path.join(rootDir, dirName);
  if (!fs.existsSync(fullPath)) fs.mkdirSync(fullPath, { recursive: true });
});

items.forEach(item => {
  const svgContent = buildProductSvg(item.title, item.sub, item.tag, item.icon, item.start, item.end, item.accent);
  ['images', 'public/images', 'dist/images'].forEach(dirName => {
    fs.writeFileSync(path.join(rootDir, dirName, item.file), svgContent, 'utf8');
    // Also save as .svg version for direct SVG loading
    const svgFileName = item.file.replace('.jpg', '.svg');
    fs.writeFileSync(path.join(rootDir, dirName, svgFileName), svgContent, 'utf8');
  });
  console.log('Successfully written image assets for:', item.file);
});
