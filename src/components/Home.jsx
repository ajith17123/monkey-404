import React from "react";
import "../assets/style/Home.css";

/**
 * Animated illustration of an old monkey-man trying to splice futuristic server cables.
 * Pure inline SVG, no external images or files needed.
 */
function MonkeyScene() {
  return (
    <svg
      className="scene_svg"
      viewBox="0 0 600 240"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of a monkey-man getting shocked by splicing server cables"
      style={{ overflow: 'visible', width: '100%', height: '100%' }}
    >
      <defs>
      </defs>

      {/* Green Garden Area (Grass lawn) */}
      <path d="M 30 215 C 150 200 450 200 570 215 L 570 238 L 30 238 Z" fill="#4ea542" stroke="#1b1924" strokeWidth="4" />

      {/* LEFT Monitor */}
      <g className="monitor_left">
        {/* Screen stand base */}
        <ellipse cx="110" cy="211" rx="20" ry="5" fill="#3a3556" stroke="#1b1924" strokeWidth="4" />
        {/* Stand neck */}
        <rect x="105" y="181" width="10" height="30" fill="#3a3556" stroke="#1b1924" strokeWidth="4" />
        {/* Screen casing */}
        <rect x="70" y="125" width="80" height="56" rx="6" fill="#40a2a6" stroke="#1b1924" strokeWidth="4" />
        {/* Inner Screen */}
        <rect x="78" y="133" width="64" height="40" rx="3" fill="#f0f4f8" stroke="#1b1924" strokeWidth="2.5" />
        {/* Glitchy chart / Diagnostic error inside screen */}
        <path className="pulse-dot" d="M 83 163 L 94 150 L 105 165 L 116 140 L 127 155 L 137 145" stroke="#1b1924" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Small glowing power LED on bottom frame */}
        <circle className="pulse-dot" cx="138" cy="187" r="2.5" fill="#ffffff" stroke="#1b1924" strokeWidth="0.5" />
      </g>

      {/* RIGHT CPU / Database Server */}
      <g className="server_right">
        {/* Database / CPU console outer shell */}
        <rect x="460" y="60" width="60" height="155" rx="8" fill="#372954" stroke="#1b1924" strokeWidth="4" />
        {/* Server disks / divisions */}
        <line x1="460" y1="110" x2="520" y2="110" stroke="#1b1924" strokeWidth="3.5" />
        <line x1="460" y1="160" x2="520" y2="160" stroke="#1b1924" strokeWidth="3.5" />
        
        {/* Section 1 details (Disk 1) */}
        <rect x="470" y="70" width="40" height="30" rx="3" fill="#4a3f68" stroke="#1b1924" strokeWidth="2" opacity="0.4" />
        <circle className="pulse-dot" cx="480" cy="85" r="3.5" fill="#ffffff" stroke="#1b1924" strokeWidth="1" />
        <circle cx="500" cy="85" r="3.5" fill="#1b1924" />
        
        {/* Section 2 details (Disk 2) */}
        <rect x="470" y="118" width="40" height="30" rx="3" fill="#4a3f68" stroke="#1b1924" strokeWidth="2" opacity="0.4" />
        <circle className="pulse-dot" cx="490" cy="133" r="2.5" fill="#ffffff" stroke="#1b1924" strokeWidth="0.5" />
        
        {/* Section 3 details (Disk 3) */}
        <rect x="470" y="168" width="40" height="30" rx="3" fill="#4a3f68" stroke="#1b1924" strokeWidth="2" opacity="0.4" />
        <circle cx="480" cy="183" r="3.5" fill="#1b1924" />
        <circle className="pulse-dot" cx="500" cy="183" r="3.5" fill="#ffffff" stroke="#1b1924" strokeWidth="1" />
      </g>
      {/* Left Cable (emerging from server 110,180) */}
      <path className="wire_left" stroke="#1b1924" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      {/* Left Cable Surge (glowing overlay) */}
      <path className="wire_left wire_surge" stroke="#00d2ff" strokeWidth="6.5" strokeLinecap="round" fill="none" />

      {/* Right Cable (emerging from server 490,180) */}
      <path className="wire_right" stroke="#1b1924" strokeWidth="5.5" strokeLinecap="round" fill="none" />
      {/* Right Cable Surge (glowing overlay) */}
      <path className="wire_right wire_surge" stroke="#00d2ff" strokeWidth="6.5" strokeLinecap="round" fill="none" />




      {/* Monkey Body Group (Animates up/down & shakes) */}
      <g className="caveman_body">
        {/* Tail (Wavy, sways dynamically) */}
        <path
          className="monkey_tail"
          d="M 270 178 C 240 180 225 150 235 130 C 240 120 250 120 250 130 C 250 140 240 150 245 160 C 250 170 262 175 270 178"
          stroke="#1b1924"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Left Leg */}
        <path d="M 285 192 L 285 215" stroke="#ffd1b3" strokeWidth="12" strokeLinecap="round" />
        <path d="M 285 192 L 285 215" stroke="#1b1924" strokeWidth="12" strokeLinecap="round" fill="none" strokeDasharray="2,16" />
        {/* Right Leg */}
        <path d="M 315 192 L 315 215" stroke="#ffd1b3" strokeWidth="12" strokeLinecap="round" />
        <path d="M 315 192 L 315 215" stroke="#1b1924" strokeWidth="12" strokeLinecap="round" fill="none" strokeDasharray="2,16" />

        {/* Tunic */}
        <path className="tunic" d="M 270 148 L 330 148 L 340 192 L 260 192 Z" stroke="#1b1924" strokeWidth="4.5" />
        {/* Spots on Tunic */}
        <circle cx="280" cy="162" r="3.5" fill="#ffffff" opacity="0.4" />
        <circle cx="320" cy="168" r="3" fill="#ffffff" opacity="0.4" />
        <circle cx="300" cy="178" r="4" fill="#ffffff" opacity="0.4" />

        {/* Monkey Ears */}
        {/* Left Ear */}
        <path d="M 271 113 A 9 9 0 1 0 271 127" stroke="#1b1924" strokeWidth="4.5" fill="#ffd1b3" />
        {/* Right Ear */}
        <path d="M 329 113 A 9 9 0 1 1 329 127" stroke="#1b1924" strokeWidth="4.5" fill="#ffd1b3" />

        {/* Old Man Long Grey Beard */}
        <path d="M 266 128 L 282 175 Q 300 195 318 175 L 334 128 Z" fill="#e5e5e5" stroke="#1b1924" strokeWidth="4.5" />
        
        {/* Face */}
        <circle className="head_skin" cx="300" cy="118" r="26" stroke="#1b1924" strokeWidth="4.5" />
        
        {/* Nose */}
        <ellipse cx="300" cy="121" rx="5" ry="8" fill="#d9766c" stroke="#1b1924" strokeWidth="3" />
        
        {/* Mouth */}
        <path d="M 293 133 Q 300 136 307 133" stroke="#1b1924" strokeWidth="2.5" fill="none" />
        
        {/* Normal Eyes */}
        <g className="eyes-normal">
          <circle cx="290" cy="114" r="3" fill="#1b1924" />
          <circle cx="310" cy="114" r="3" fill="#1b1924" />
        </g>
        
        {/* Shock Eyes (X marks) */}
        <g className="eyes-shock">
          <path d="M 287 111 L 293 117 M 293 111 L 287 117" stroke="#1b1924" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 307 111 L 313 117 M 313 111 L 307 117" stroke="#1b1924" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Hair - Grey Mane */}
        <path d="M 264 113 Q 300 78 336 113 Q 300 102 264 113" fill="#e5e5e5" stroke="#1b1924" strokeWidth="4.5" />

        {/* SKELETON OVERLAY (Flashes during shock) */}
        <g className="caveman_skeleton">
          {/* Skull */}
          <circle cx="300" cy="110" r="14" fill="#ffffff" />
          {/* Eye Sockets */}
          <circle cx="294" cy="110" r="3" fill="#1b1924" />
          <circle cx="306" cy="110" r="3" fill="#1b1924" />
          {/* Mouth teeth */}
          <rect x="296" y="118" width="8" height="2" fill="#1b1924" />
          
          {/* Spine */}
          <line x1="300" y1="124" x2="300" y2="173" stroke="#ffffff" strokeWidth="4" />
          
          {/* Ribs */}
          <path d="M 285 136 Q 300 139 315 136" stroke="#ffffff" strokeWidth="3" fill="none" />
          <path d="M 280 148 Q 300 151 320 148" stroke="#ffffff" strokeWidth="3" fill="none" />
          <path d="M 282 160 Q 300 163 318 160" stroke="#ffffff" strokeWidth="3" fill="none" />
          
          {/* Pelvis */}
          <path d="M 285 173 L 315 173 L 310 183 L 290 183 Z" fill="#ffffff" />
          
          {/* Arm Bones */}
          <path stroke="#ffffff" strokeWidth="3" fill="none" style={{ animation: 'armLeftAnima 10s infinite ease-in-out' }} />
          <path stroke="#ffffff" strokeWidth="3" fill="none" style={{ animation: 'armRightAnima 10s infinite ease-in-out' }} />
          
          {/* Leg Bones */}
          <line x1="285" y1="183" x2="285" y2="208" stroke="#ffffff" strokeWidth="3" />
          <line x1="315" y1="183" x2="315" y2="208" stroke="#ffffff" strokeWidth="3" />
        </g>

        {/* Lightning Sparks - Nest inside caveman_body to auto-jump */}
        <g className="sparks">
          <path d="M 290 150 L 300 135 L 295 130 L 310 115" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 310 170 L 300 185 L 305 190 L 290 205" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 275 160 L 260 165 L 265 170 L 250 175" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 325 160 L 340 165 L 335 170 L 350 175" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
        {/* Left Arm (Skin layer) */}
        <path className="arm_left" strokeWidth="10" strokeLinecap="round" fill="none" style={{ stroke: '#ffd1b3' }} />
        <path className="arm_left" strokeWidth="10" strokeLinecap="round" fill="none" strokeDasharray="2,14" style={{ stroke: '#1b1924' }} />

        {/* Right Arm (Skin layer) */}
        <path className="arm_right" strokeWidth="10" strokeLinecap="round" fill="none" style={{ stroke: '#ffd1b3' }} />
        <path className="arm_right" strokeWidth="10" strokeLinecap="round" fill="none" strokeDasharray="2,14" style={{ stroke: '#1b1924' }} />
      </g>

    </svg>
  );
}

export default function Home() {
  return (
    <div className="page_404_wrap">
      <div className="inner_border">
        <section className="card_404">
          <h1 className="title_404">404</h1>
          <h2 className="error_subtitle">Error</h2>
          <div className="illustration_404">
            <MonkeyScene />
          </div>
          <div className="content_box_404">
            <h3>Look like you're lost</h3>
            <p>the page you are looking for not available!</p>
          </div>
        </section>
      </div>
    </div>
  );
}
