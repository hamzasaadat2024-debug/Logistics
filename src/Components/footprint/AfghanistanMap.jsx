import React from "react";

const AfghanistanMap = ({
  footprintData,
  selectedProvince,
  setHoveredProvince,
  setActiveProvince,
}) => {
  const getProvince = (id) => footprintData.find((item) => item.id === id);
  const isSelected = (id) => selectedProvince?.id === id;

  const defaultFill = "#9fb6cb";
  const highlightedFill = {
    kabul: "#f3d79c",
    balkh: "#9fb6cb",
    herat: "#9fb6cb",
    nangarhar: "#9fb6cb",
    badakhshan: "#9fb6cb",
  };

  const provinceStyles = (id) => ({
    fill: isSelected(id) ? highlightedFill[id] || defaultFill : defaultFill,
    stroke: "#ffffff",
    strokeWidth: 2,
    cursor: "pointer",
    transition: "all 0.3s ease",
  });

  return (
    <svg
      viewBox="0 0 760 520"
      className="absolute inset-0 z-10 h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000000" floodOpacity="0.08" />
        </filter>
      </defs>

      {/* Map group */}
      <g filter="url(#softShadow)" transform="translate(40,35) scale(1.05)">
        {/* HERAT / WEST */}
        <path
          d="M10 255 L35 205 L85 150 L135 95 L185 80 L205 120 L180 175 L150 205 L135 275 L95 320 L55 325 L20 295 L0 255 Z"
          style={provinceStyles("herat")}
          onMouseEnter={() => setHoveredProvince("herat")}
          onMouseLeave={() => setHoveredProvince(null)}
          onClick={() => setActiveProvince("herat")}
        />

        <path
          d="M135 95 L185 80 L205 120 L250 110 L295 120 L285 165 L235 180 L210 150 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M35 205 L85 150 L110 165 L105 225 L70 270 L30 265 L20 235 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M105 225 L135 205 L170 210 L150 255 L160 305 L130 335 L95 320 L115 285 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M150 205 L180 175 L205 180 L215 225 L185 255 L160 240 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M205 120 L235 180 L275 185 L255 225 L215 225 L205 180 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        {/* BALKH / NORTH */}
        <path
          d="M250 110 L295 120 L335 95 L390 105 L388 145 L355 175 L305 165 L285 165 Z"
          style={provinceStyles("balkh")}
          onMouseEnter={() => setHoveredProvince("balkh")}
          onMouseLeave={() => setHoveredProvince(null)}
          onClick={() => setActiveProvince("balkh")}
        />

        <path
          d="M305 165 L355 175 L390 145 L430 150 L450 180 L420 215 L375 205 L340 205 L315 190 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M390 105 L430 95 L470 110 L465 145 L430 150 L390 145 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        {/* KABUL CENTRAL */}
        <path
          d="M340 205 L375 205 L395 225 L380 245 L350 245 L330 225 Z"
          style={provinceStyles("kabul")}
          onMouseEnter={() => setHoveredProvince("kabul")}
          onMouseLeave={() => setHoveredProvince(null)}
          onClick={() => setActiveProvince("kabul")}
        />

        <path
          d="M315 190 L340 205 L330 225 L300 235 L270 225 L275 185 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M375 205 L420 215 L430 255 L395 275 L380 245 L395 225 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M300 235 L330 225 L350 245 L345 285 L305 300 L270 285 L275 255 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M395 275 L430 255 L465 275 L455 320 L420 345 L380 330 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        <path
          d="M345 285 L380 245 L395 275 L380 330 L340 345 L300 320 L305 300 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        {/* NANGARHAR EAST */}
        <path
          d="M430 215 L470 210 L500 235 L490 265 L465 275 L430 255 L420 215 Z"
          style={provinceStyles("nangarhar")}
          onMouseEnter={() => setHoveredProvince("nangarhar")}
          onMouseLeave={() => setHoveredProvince(null)}
          onClick={() => setActiveProvince("nangarhar")}
        />

        {/* BADAKHSHAN NORTHEAST */}
        <path
          d="M450 120 L510 95 L570 95 L610 80 L650 90 L685 120 L665 135 L620 132 L575 145 L525 145 L470 140 Z"
          style={provinceStyles("badakhshan")}
          onMouseEnter={() => setHoveredProvince("badakhshan")}
          onMouseLeave={() => setHoveredProvince(null)}
          onClick={() => setActiveProvince("badakhshan")}
        />

        <path
          d="M470 110 L510 95 L525 145 L470 140 L465 145 L450 120 Z"
          fill="#9fb6cb"
          stroke="#ffffff"
          strokeWidth="2"
        />

        {/* extra fillers for visual segmentation */}
        <path d="M185 255 L215 225 L255 225 L245 275 L215 285 L190 270 Z" fill="#9fb6cb" stroke="#ffffff" strokeWidth="2" />
        <path d="M245 275 L270 285 L300 320 L260 320 L225 300 Z" fill="#9fb6cb" stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Dashed connections */}
      <g className="z-20">
  <line
    x1="100"
    y1="268"
    x2="408"
    y2="280"
    stroke="#0ea5b7"
    strokeWidth="3"
    strokeDasharray="9 8"
    strokeLinecap="round"
    opacity="0.9"
  />
  <line
    x1="248"
    y1="168"
    x2="408"
    y2="280"
    stroke="#0ea5b7"
    strokeWidth="3"
    strokeDasharray="9 8"
    strokeLinecap="round"
    opacity="0.9"
  />
  <line
    x1="408"
    y1="280"
    x2="510"
    y2="304"
    stroke="#0ea5b7"
    strokeWidth="3"
    strokeDasharray="9 8"
    strokeLinecap="round"
    opacity="0.9"
  />
  <line
    x1="408"
    y1="280"
    x2="548"
    y2="118"
    stroke="#0ea5b7"
    strokeWidth="3"
    strokeDasharray="9 8"
    strokeLinecap="round"
    opacity="0.9"
  />
</g>

      {/* Labels */}
      <g className="z-30" fill="#0f172a" fontWeight="700" fontSize="18">
  <text x="72" y="250">Herat</text>
  <text x="214" y="142">Balkh</text>
  <text x="364" y="260" fontSize="22">Kabul</text>
  <text x="472" y="292">Nangarhar</text>
  <text x="520" y="66">Badakhshan</text>
</g>

      {/* Markers */}
      {footprintData.map((province) => {
        const markerPositions = {
  herat: { x: 100, y: 268 },
  balkh: { x: 248, y: 168 },
  kabul: { x: 408, y: 280 },
  nangarhar: { x: 510, y: 304 },
  badakhshan: { x: 548, y: 118 },
};

        const pos = markerPositions[province.id];
        const selected = isSelected(province.id);

        return (
          <g key={province.id}>
            {selected && (
              <g>
                <circle
                  cx={pos.x}
                  cy={pos.y - 22}
                  r="14"
                  fill={province.color}
                  opacity="0.18"
                >
                  <animate
                    attributeName="r"
                    values="10;16;10"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.25;0.05;0.25"
                    dur="1.8s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  cx={pos.x}
                  cy={pos.y - 22}
                  r="5"
                  fill={province.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </g>
            )}

            <circle
              cx={pos.x}
              cy={pos.y}
              r={province.id === "kabul" ? 13 : 9}
              fill={province.color}
              stroke="#ffffff"
              strokeWidth="4"
              style={{ cursor: "pointer", transition: "all 0.3s ease" }}
              onClick={() => setActiveProvince(province.id)}
            />
          </g>
        );
      })}
    </svg>
  );
};

export default AfghanistanMap;