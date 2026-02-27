const LMSILogo = ({ className = "w-12 h-12", showText = false }) => (
  <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    {/* Gold/Yellow left diamond */}
    <path d="M 35 100 L 60 75 L 85 100 L 60 125 Z" fill="#FFC107" />
    
    {/* Gold/Yellow right diamond */}
    <path d="M 115 100 L 140 75 L 165 100 L 140 125 Z" fill="#FFC107" />
    
    {/* Red/Orange outer rays - 8 pointed star */}
    <path d="M 100 10 L 115 45 L 145 20 L 125 50 L 155 35 L 125 65 L 145 100 L 115 80 L 125 115 L 100 100 L 85 115 L 95 80 L 65 100 L 85 65 L 55 35 L 85 50 L 65 20 L 95 45 Z" fill="#D32F2F" />
    
    {/* Red/Orange middle rays */}
    <circle cx="100" cy="100" r="60" fill="none" stroke="#F57C00" strokeWidth="8" opacity="0.7" />
    
    {/* Purple/Blue vertical stripes in center */}
    <circle cx="100" cy="100" r="45" fill="#4A148C" />
    
    {/* Vertical stripes */}
    <rect x="90" y="60" width="3" height="80" fill="#6A1FA4" opacity="0.8" />
    <rect x="97" y="60" width="3" height="80" fill="#9C27B0" opacity="0.8" />
    <rect x="104" y="60" width="3" height="80" fill="#6A1FA4" opacity="0.8" />
    <rect x="111" y="60" width="3" height="80" fill="#9C27B0" opacity="0.8" />
    
    {/* Inner golden circle */}
    <circle cx="100" cy="100" r="35" fill="#FFD54F" opacity="0.3" />
    
    {showText && (
      <text
        x="100"
        y="110"
        textAnchor="middle"
        fontSize="24"
        fontWeight="bold"
        fill="#4A148C"
        fontFamily="Arial, sans-serif"
      >
        LMSI
      </text>
    )}
  </svg>
);

export default LMSILogo;
