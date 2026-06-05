const DecorativeBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-0 w-64 h-64 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full text-green-200 fill-current">
          <path d="M100,10 Q120,40 130,70 Q140,100 130,130 Q120,160 100,190 Q80,160 70,130 Q60,100 70,70 Q80,40 100,10 Z M85,50 Q80,70 85,90 Q90,110 85,130 M115,50 Q120,70 115,90 Q110,110 115,130" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5"/>
        </svg>
      </div>

      <div className="absolute top-10 right-10 w-80 h-80 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full text-yellow-200 fill-current">
          <ellipse cx="100" cy="50" rx="40" ry="30" opacity="0.6"/>
          <ellipse cx="70" cy="90" rx="35" ry="45" opacity="0.5"/>
          <ellipse cx="130" cy="90" rx="35" ry="45" opacity="0.5"/>
          <ellipse cx="60" cy="140" rx="30" ry="35" opacity="0.4"/>
          <ellipse cx="140" cy="140" rx="30" ry="35" opacity="0.4"/>
          <path d="M100,180 L100,80" stroke="currentColor" strokeWidth="3" fill="none" opacity="0.6"/>
        </svg>
      </div>

      <div className="absolute bottom-20 left-20 w-96 h-96 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full text-gray-300 fill-current">
          <path d="M100,150 Q80,130 70,100 Q60,70 70,40 Q80,10 100,5 M100,150 Q120,130 130,100 Q140,70 130,40 Q120,10 100,5" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.6"/>
          <circle cx="70" cy="40" r="8" opacity="0.5"/>
          <circle cx="60" cy="70" r="10" opacity="0.5"/>
          <circle cx="65" cy="105" r="12" opacity="0.5"/>
          <circle cx="130" cy="40" r="8" opacity="0.5"/>
          <circle cx="140" cy="70" r="10" opacity="0.5"/>
          <circle cx="135" cy="105" r="12" opacity="0.5"/>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 w-72 h-72 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full text-green-300 fill-current">
          <path d="M100,180 L100,20" stroke="currentColor" strokeWidth="3" opacity="0.6"/>
          <path d="M100,40 Q130,50 140,80 M100,60 Q120,65 130,85 M100,80 Q115,85 120,100" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5"/>
          <path d="M100,100 Q70,110 60,140 M100,120 Q80,125 70,145 M100,140 Q85,145 80,160" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5"/>
        </svg>
      </div>

      <div className="absolute top-1/2 left-1/4 w-48 h-48 opacity-10 -translate-y-1/2">
        <svg viewBox="0 0 200 200" className="w-full h-full text-yellow-300 fill-current">
          <circle cx="100" cy="100" r="40" opacity="0.3"/>
          <path d="M100,60 L100,30 M100,140 L100,170 M60,100 L30,100 M140,100 L170,100 M75,75 L55,55 M125,125 L145,145 M125,75 L145,55 M75,125 L55,145" stroke="currentColor" strokeWidth="3" opacity="0.4"/>
        </svg>
      </div>

      <div className="absolute top-1/3 right-1/4 w-56 h-56 opacity-10">
        <svg viewBox="0 0 200 200" className="w-full h-full text-pink-200 fill-current">
          <path d="M100,20 Q110,40 115,60 T120,100 T110,140 T100,180" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5"/>
          <circle cx="115" cy="50" r="15" opacity="0.4"/>
          <circle cx="125" cy="80" r="18" opacity="0.4"/>
          <circle cx="122" cy="115" r="16" opacity="0.4"/>
          <circle cx="112" cy="145" r="14" opacity="0.4"/>
        </svg>
      </div>
    </div>
  );
};

export default DecorativeBackground;