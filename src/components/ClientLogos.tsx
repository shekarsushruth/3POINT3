import { motion } from 'motion/react';

// ==========================================
// 1. HARD ROCK CAFE LOGO
// Iconic global music lifestyle brand: Circular crest emblem & signature script wordmark
// Crisp monochrome white logo matching the dark aesthetic
// ==========================================
function HardRockCafeLogo() {
  return (
    <picture className="flex items-center">
      <source srcSet="/hard-rock-cafe-logo.webp" type="image/webp" />
      <img
        src="/hard-rock-cafe-logo.png"
        alt="Hard Rock Cafe"
        className="h-7 md:h-8 w-auto object-contain select-none"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

// ==========================================
// 2. FRATELLI WINES LOGO
// Luxury Italian-Indian Estate Winery: Crest with grape cluster/vines + refined serif wordmark
// ==========================================
function FratelliLogo() {
  return (
    <svg
      viewBox="0 0 250 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 md:h-8 w-auto text-white"
      aria-label="Fratelli Wines"
      role="img"
    >
      <title>Fratelli Wines</title>
      {/* Heraldic Vineyard Crest */}
      <g transform="translate(4, 5)">
        {/* Laurel wreath branches */}
        <path
          d="M8,26 C7,18 12,10 20,6 C20,9 18,14 16,18 C14,22 11,25 8,26 Z"
          fill="currentColor"
        />
        <path
          d="M32,26 C33,18 28,10 20,6 C20,9 22,14 24,18 C26,22 29,25 32,26 Z"
          fill="currentColor"
        />
        <path
          d="M6,34 C7,27 12,22 17,20 C16,24 14,28 11,31 C9,33 7,34 6,34 Z"
          fill="currentColor"
        />
        <path
          d="M34,34 C33,27 28,22 23,20 C24,24 26,28 29,31 C31,33 33,34 34,34 Z"
          fill="currentColor"
        />
        {/* Central Crown / Crest */}
        <polygon
          points="20,10 23,15 27,11 25,18 15,18 13,11 17,15"
          fill="currentColor"
        />
        {/* Grape Cluster Monogram */}
        <circle cx="20" cy="23" r="2.2" fill="currentColor" />
        <circle cx="16.5" cy="26.5" r="2" fill="currentColor" />
        <circle cx="23.5" cy="26.5" r="2" fill="currentColor" />
        <circle cx="18" cy="30" r="1.8" fill="currentColor" />
        <circle cx="22" cy="30" r="1.8" fill="currentColor" />
        <circle cx="20" cy="33.5" r="1.5" fill="currentColor" />
        {/* Vine stem */}
        <path
          d="M20,18 C20,19.5 20,21 20,22"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Fratelli Typographic Lockup */}
      <g transform="translate(50, 10)">
        {/* "FRATELLI" luxury serif wordmark */}
        <text
          x="0"
          y="18"
          fill="currentColor"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="20"
          letterSpacing="0.26em"
        >
          FRATELLI
        </text>
        {/* "ESTATE WINES" subtitle */}
        <text
          x="1"
          y="31"
          fill="currentColor"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="500"
          fontSize="7.5"
          letterSpacing="0.48em"
          opacity="0.8"
        >
          ESTATE WINES
        </text>
        {/* Decorative micro divider */}
        <line
          x1="1"
          y1="23"
          x2="175"
          y2="23"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.35"
        />
      </g>
    </svg>
  );
}

// ==========================================
// 3. META LOGO
// Official infinity loop mark + Meta wordmark (rendered with exact official vector curves)
// ==========================================
function MetaLogo() {
  return (
    <svg
      viewBox="0 0 948 191"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 md:h-6 w-auto text-white"
      aria-label="Meta"
      role="img"
    >
      <title>Meta</title>
      {/* Official Meta Infinity Symbol */}
      <path d="m31.06,125.96c0,10.98 2.41,19.41 5.56,24.51 4.13,6.68 10.29,9.51 16.57,9.51 8.1,0 15.51-2.01 29.79-21.76 11.44-15.83 24.92-38.05 33.99-51.98l15.36-23.6c10.67-16.39 23.02-34.61 37.18-46.96 11.56-10.08 24.03-15.68 36.58-15.68 21.07,0 41.14,12.21 56.5,35.11 16.81,25.08 24.97,56.67 24.97,89.27 0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75l0-31.02c17.63,0 22.03-16.2 22.03-34.74 0-26.42-6.16-55.74-19.73-76.69-9.63-14.86-22.11-23.94-35.84-23.94-14.85,0-26.8,11.2-40.23,31.17-7.14,10.61-14.47,23.54-22.7,38.13l-9.06,16.05c-18.2,32.27-22.81,39.62-31.91,51.75-15.95,21.24-29.57,29.29-47.5,29.29-21.27,0-34.72-9.21-43.05-23.09-6.8-11.31-10.14-26.15-10.14-43.06z" />
      <path d="m24.49,37.3c14.24-21.95 34.79-37.3 58.36-37.3 13.65,0 27.22,4.04 41.39,15.61 15.5,12.65 32.02,33.48 52.63,67.81l7.39,12.32c17.84,29.72 27.99,45.01 33.93,52.22 7.64,9.26 12.99,12.02 19.94,12.02 17.63,0 22.03-16.2 22.03-34.74l27.4-.86c0,19.38-3.82,33.62-10.32,44.87-6.28,10.88-18.52,21.75-39.11,21.75-12.8,0-24.14-2.78-36.68-14.61-9.64-9.08-20.91-25.21-29.58-39.71l-25.79-43.08c-12.94-21.62-24.81-37.74-31.68-45.04-7.39-7.85-16.89-17.33-32.05-17.33-12.27,0-22.69,8.61-31.41,21.78z" />
      <path d="m82.35,31.23c-12.27,0-22.69,8.61-31.41,21.78-12.33,18.61-19.88,46.33-19.88,72.95 0,10.98 2.41,19.41 5.56,24.51l-26.48,17.44c-6.8-11.31-10.14-26.15-10.14-43.06 0-30.75 8.44-62.8 24.49-87.55 14.24-21.95 34.79-37.3 58.36-37.3z" />
      {/* Official Meta Wordmark */}
      <path d="m347.94,6.04h35.93l61.09,110.52 61.1-110.52h35.15v181.6h-29.31v-139.18l-53.58,96.38h-27.5l-53.57-96.38v139.18h-29.31z m285.11,67.71c-21.02,0-33.68,15.82-36.71,35.41h71.34c-1.47-20.18-13.11-35.41-34.63-35.41z m-65.77,46.57c0-41.22 26.64-71.22 66.28-71.22 38.99,0 62.27,29.62 62.27,73.42v8.05h-99.49c3.53,21.31 17.67,35.67 40.47,35.67 18.19,0 29.56-5.55 40.34-15.7l15.57,19.07c-14.67,13.49-33.33,21.27-56.95,21.27-42.91,0-68.49-31.29-68.49-70.56z m164.09-43.97h-26.98v-24h26.98v-39.69h28.28v39.69h40.99v24h-40.99v60.83c0,20.77 6.64,28.15 22.96,28.15 7.45,0 11.72-.64 18.03-1.69v23.74c-7.86,2.22-15.36,3.24-23.48,3.24-30.53,0-45.79-16.68-45.79-50.07z m188.35,23.34c-5.68-14.34-18.35-24.9-36.97-24.9-24.2,0-39.69,17.17-39.69,45.14 0,27.27 14.26,45.27 38.53,45.27 19.08,0 32.7-11.1 38.13-24.91z m28.28,87.95h-27.76v-18.94c-7.76,11.15-21.88,22.18-44.75,22.18-36.78,0-61.36-30.79-61.36-70.95 0-40.54 25.17-70.83 62.92-70.83 18.66,0 33.3,7.46 43.19,20.63v-17.38h27.76z" />
    </svg>
  );
}

// ==========================================
// 4. MODERN (MODERN FOODS) LOGO
// Iconic bold rounded wordmark with the signature crown/wheat arc over the brand
// ==========================================
function ModernLogo() {
  return (
    <svg
      viewBox="0 0 200 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 md:h-8 w-auto text-white"
      aria-label="Modern Foods"
      role="img"
    >
      <title>Modern</title>
      {/* Signature Wheat / Sunrise Arc Accent over the wordmark */}
      <path
        d="M20,12 C45,4 125,4 150,12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* 3 Grain droplets atop the arc */}
      <circle cx="70" cy="5.5" r="1.8" fill="currentColor" />
      <circle cx="85" cy="4" r="2.2" fill="currentColor" />
      <circle cx="100" cy="5.5" r="1.8" fill="currentColor" />

      {/* "modern" iconic lowercase bold geometric wordmark */}
      <text
        x="12"
        y="35"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="28"
        letterSpacing="-0.03em"
      >
        modern
      </text>

      {/* Heritage subtitle */}
      <text
        x="16"
        y="46"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="600"
        fontSize="6.5"
        letterSpacing="0.4em"
        opacity="0.8"
      >
        FOODS · SINCE 1965
      </text>
    </svg>
  );
}

// ==========================================
// 5. WHATSAPP LOGO
// Official chat bubble handset icon + WhatsApp typography
// ==========================================
function WhatsAppLogo() {
  return (
    <svg
      viewBox="0 0 240 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-7 md:h-8 w-auto text-white"
      aria-label="WhatsApp"
      role="img"
    >
      <title>WhatsApp</title>
      {/* WhatsApp Speech Bubble & Phone Handset Glyph */}
      <g transform="translate(6, 6)">
        {/* Outer Chat Bubble */}
        <path
          d="M20 0C8.954 0 0 8.954 0 20c0 3.784 1.053 7.324 2.879 10.347L1 40l10.021-1.838A19.92 19.92 0 0020 40c11.046 0 20-8.954 20-20S31.046 0 20 0z"
          fill="currentColor"
        />
        {/* Cutout Phone Handset inside bubble */}
        <path
          d="M15.2 11.5c-.3-.7-.6-.7-1.1-.7-.4 0-.8 0-1.1.4-.4.4-1.4 1.4-1.4 3.4 0 2 1.5 4 1.7 4.3.2.3 2.9 4.6 7.2 6.3 3.6 1.4 4.3 1.1 5.1 1 .8-.1 2.5-1 2.9-2 .3-.9.3-1.8.2-2s-.4-.3-.8-.5c-.4-.2-2.5-1.2-2.9-1.4-.4-.1-.7-.1-1 .3-.3.4-1.1 1.4-1.3 1.7-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.1-1.3-1.1-2.1-2.5-2.4-2.9-.2-.4 0-.7.2-.9.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3 0-.6-.1-.8-.1-.2-.9-2.3-1.3-3.2z"
          fill="#000000"
        />
      </g>

      {/* WhatsApp Wordmark */}
      <g transform="translate(56, 11)">
        <text
          x="0"
          y="23"
          fill="currentColor"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="-0.02em"
        >
          WhatsApp
        </text>
      </g>
    </svg>
  );
}

// ==========================================
// 6. GOVERNMENT OF KARNATAKA LOGO
// Gandaberunda (mythical double-headed bird) state emblem + Ashoka Lions + Bilingual Title
// ==========================================
function KarnatakaGovtLogo() {
  return (
    <svg
      viewBox="0 0 290 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-8 md:h-9 w-auto text-white"
      aria-label="Government of Karnataka"
      role="img"
    >
      <title>Government of Karnataka</title>
      {/* Official Gandaberunda State Emblem */}
      <g transform="translate(4, 3)">
        {/* Ashoka Lion Capital at the Top */}
        <g transform="translate(18, 0)">
          {/* Sarnath abacus base */}
          <rect x="0" y="7" width="16" height="2" rx="0.5" fill="currentColor" />
          {/* Three Lions stylized */}
          <path
            d="M3 7 C3 3, 5 1.5, 8 1.5 C11 1.5, 13 3, 13 7 Z"
            fill="currentColor"
          />
          <circle cx="4" cy="4" r="1.5" fill="currentColor" />
          <circle cx="8" cy="3" r="1.6" fill="currentColor" />
          <circle cx="12" cy="4" r="1.5" fill="currentColor" />
          {/* Dharma chakra in abacus */}
          <circle cx="8" cy="8" r="1" fill="#000000" />
        </g>

        {/* Gandaberunda (Two-Headed Majestic Eagle) */}
        <g transform="translate(6, 10)">
          {/* Twin Heads facing outward */}
          {/* Left Head */}
          <path
            d="M17 5 C15 3, 11 2, 9 5 C7 7, 7 10, 11 10 C14 10, 17 8, 17 5 Z"
            fill="currentColor"
          />
          {/* Left Beak */}
          <path d="M9 5 L4 7 L9 8 Z" fill="currentColor" />
          {/* Left Crest */}
          <path d="M12 2 L14 5 L10 5 Z" fill="currentColor" />

          {/* Right Head */}
          <path
            d="M23 5 C25 3, 29 2, 31 5 C33 7, 33 10, 29 10 C26 10, 23 8, 23 5 Z"
            fill="currentColor"
          />
          {/* Right Beak */}
          <path d="M31 5 L36 7 L31 8 Z" fill="currentColor" />
          {/* Right Crest */}
          <path d="M28 2 L30 5 L26 5 Z" fill="currentColor" />

          {/* Central Body Escutcheon */}
          <path
            d="M15 7 L25 7 L27 18 L20 25 L13 18 Z"
            fill="currentColor"
          />
          {/* Central Shield Heart Detail */}
          <polygon points="20,11 23,16 17,16" fill="#000000" />
          <line x1="20" y1="16" x2="20" y2="22" stroke="#000000" strokeWidth="1.2" />

          {/* Grand Symmetrical Wings */}
          {/* Left Wing Primary & Secondary Feathers */}
          <path
            d="M14 9 C8 8, 1 12, 0 20 C4 19, 7 17, 10 17 C6 21, 5 25, 6 29 C9 26, 12 24, 15 22 Z"
            fill="currentColor"
          />
          {/* Right Wing Primary & Secondary Feathers */}
          <path
            d="M26 9 C32 8, 39 12, 40 20 C36 19, 33 17, 30 17 C34 21, 35 25, 34 29 C31 26, 28 24, 25 22 Z"
            fill="currentColor"
          />

          {/* Powerful Talons / Claws */}
          <path
            d="M15 24 L12 32 L15 30 L18 32 L17 25 Z"
            fill="currentColor"
          />
          <path
            d="M25 24 L22 32 L25 30 L28 32 L23 25 Z"
            fill="currentColor"
          />

          {/* Majestic Tail Feathers */}
          <path
            d="M17 25 L20 35 L23 25 Z"
            fill="currentColor"
          />
        </g>

        {/* Circular Garland Ring around Gandaberunda */}
        <circle
          cx="26"
          cy="26"
          r="23"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2.5 1.5"
          opacity="0.4"
        />
      </g>

      {/* Bilingual State Lockup */}
      <g transform="translate(62, 13)">
        {/* Kannada Title: ಕರ್ನಾಟಕ ಸರ್ಕಾರ */}
        <text
          x="0"
          y="14"
          fill="currentColor"
          fontFamily="'Noto Sans Kannada', 'Tunga', system-ui, sans-serif"
          fontWeight="700"
          fontSize="14"
          letterSpacing="0.05em"
        >
          ಕರ್ನಾಟಕ ಸರ್ಕಾರ
        </text>

        {/* English Title: GOVERNMENT OF KARNATAKA */}
        <text
          x="0"
          y="28"
          fill="currentColor"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="11.5"
          letterSpacing="0.14em"
        >
          GOVERNMENT OF KARNATAKA
        </text>
      </g>
    </svg>
  );
}

// ==========================================
// 7. SPRENTZO LOGO
// Sports & active lifestyle brand - sleek modern geometric wordmark
// Optimized WebP with PNG fallback for lightning-fast loading
// ==========================================
function SprentzoLogo() {
  return (
    <picture className="flex items-center">
      <source srcSet="/sprentzo-logo.webp" type="image/webp" />
      <img
        src="/sprentzo-logo.png"
        alt="Sprentzo"
        className="h-6 md:h-7 w-auto object-contain select-none"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

// Client Logo Registry
const CLIENT_LOGOS = [
  { id: 'hard-rock-cafe', name: 'Hard Rock Cafe', Component: HardRockCafeLogo },
  { id: 'fratelli', name: 'Fratelli Wines', Component: FratelliLogo },
  { id: 'meta', name: 'Meta', Component: MetaLogo },
  { id: 'modern', name: 'Modern Foods', Component: ModernLogo },
  { id: 'whatsapp', name: 'WhatsApp', Component: WhatsAppLogo },
  { id: 'karnataka', name: 'Government of Karnataka', Component: KarnatakaGovtLogo },
  { id: 'sprentzo', name: 'Sprentzo', Component: SprentzoLogo },
];

export default function ClientLogos() {
  // Repeating the array 8 times creates an ultra-smooth seamless infinite loop on any resolution
  const marqueeItems = Array.from({ length: 8 }).flatMap(() => CLIENT_LOGOS);

  return (
    <section 
      aria-label="Client and Partner Brands" 
      className="w-full overflow-hidden bg-[#000000] py-4 md:py-6 border-t border-white/10 flex items-center relative z-10"
    >
      {/* Soft gradient edge masks for cinematic fading at screen borders */}
      <div 
        aria-hidden="true" 
        className="absolute inset-y-0 left-0 w-16 md:w-36 z-20 pointer-events-none bg-gradient-to-r from-black via-black/80 to-transparent" 
      />
      <div 
        aria-hidden="true" 
        className="absolute inset-y-0 right-0 w-16 md:w-36 z-20 pointer-events-none bg-gradient-to-l from-black via-black/80 to-transparent" 
      />

      <motion.div
        className="flex items-center space-x-12 md:space-x-20 px-8 relative z-10 shrink-0"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          ease: 'linear',
          duration: 58.33, // Slowed down by 40% (35s / 0.60 ≈ 58.33s) for an elegant, leisurely pace
          repeat: Infinity,
        }}
      >
        {marqueeItems.map((client, idx) => {
          const LogoComponent = client.Component;
          return (
            <div
              key={`${client.id}-${idx}`}
              className="flex items-center justify-center shrink-0 cursor-default select-none opacity-60 hover:opacity-100 hover:scale-105 transition-all duration-300 min-h-[36px]"
              title={client.name}
            >
              <LogoComponent />
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
