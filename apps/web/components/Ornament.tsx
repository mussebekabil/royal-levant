export default function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="90"
      height="90"
      viewBox="0 0 90 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* Outer arc */}
      <path
        d="M8 8 Q8 45 45 45 Q45 8 82 8"
        stroke="#b4832b"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Inner arc */}
      <path
        d="M8 18 Q20 38 45 38 Q38 20 62 8"
        stroke="#e7aa51"
        strokeWidth="0.7"
        strokeOpacity="0.65"
        fill="none"
      />
      {/* Third arc */}
      <path
        d="M8 28 Q28 44 45 44"
        stroke="#b4832b"
        strokeWidth="0.5"
        strokeOpacity="0.4"
        fill="none"
      />
      {/* Leaf at apex */}
      <ellipse
        cx="45"
        cy="45"
        rx="5.5"
        ry="2.8"
        fill="#b4832b"
        opacity="0.85"
      />
      {/* Left leaf */}
      <ellipse
        cx="24"
        cy="21"
        rx="6"
        ry="2.4"
        fill="#b4832b"
        opacity="0.55"
        transform="rotate(-42 24 21)"
      />
      {/* Right leaf */}
      <ellipse
        cx="63"
        cy="21"
        rx="6"
        ry="2.4"
        fill="#b4832b"
        opacity="0.55"
        transform="rotate(42 63 21)"
      />
      {/* Small accent leaves */}
      <ellipse
        cx="12"
        cy="38"
        rx="4"
        ry="1.8"
        fill="#e7aa51"
        opacity="0.4"
        transform="rotate(-65 12 38)"
      />
      <ellipse
        cx="78"
        cy="38"
        rx="4"
        ry="1.8"
        fill="#e7aa51"
        opacity="0.4"
        transform="rotate(65 78 38)"
      />
      {/* Corner dot */}
      <circle cx="8" cy="8" r="3.5" fill="#e7aa51" opacity="0.85" />
      {/* Top centre dot */}
      <circle cx="45" cy="8" r="2" fill="#b4832b" opacity="0.6" />
      {/* Far dot */}
      <circle cx="82" cy="8" r="2.5" fill="#b4832b" opacity="0.55" />
      {/* Tendril from left corner */}
      <path
        d="M8 8 Q4 20 8 32"
        stroke="#b4832b"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        fill="none"
      />
      {/* Tendril from right dot */}
      <path
        d="M82 8 Q86 20 82 32"
        stroke="#b4832b"
        strokeWidth="0.8"
        strokeOpacity="0.45"
        fill="none"
      />
    </svg>
  );
}
