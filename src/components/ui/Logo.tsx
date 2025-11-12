import { Glasses } from 'lucide-react';

interface LogoProps {
  size?: number;
}

export function Logo({ size = 200 }: LogoProps) {
  const iconSize = size * 0.4;
  const fontSize = size * 0.09;

  return (
    <div className="relative" style={{ width: `${size}px`, height: `${size}px` }}>
      <svg width={size} height={size} viewBox="0 0 200 200">
        {/* 동그라미 배경 */}
        <circle cx="100" cy="100" r="90" fill="rgba(212, 165, 116, 0.3)" filter="url(#blur)" />

        {/* 블러 필터 정의 */}
        <defs>
          <filter id="blur">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
          </filter>

          {/* 원형 경로 정의 (위쪽 반원 - 텍스트용) */}
          <path id="topArc" d="M 40,100 A 60,60 0 0,1 160,100" fill="none" />

          {/* 아래쪽 반원 경로 (옵션) */}
          <path id="bottomArc" d="M 160,100 A 60,60 0 0,1 40,100" fill="none" />
        </defs>

        {/* 위쪽 휘어진 텍스트 */}
        <text fill="#000000" fontSize={fontSize} fontWeight="bold" letterSpacing="3">
          <textPath href="#topArc" startOffset="50%" textAnchor="middle">
            현타 안경점
          </textPath>
        </text>

        {/* 아래쪽 휘어진 텍스트 (옵션) */}
        <text fill="#333333" fontSize={fontSize} fontWeight="bold" letterSpacing="2">
          <textPath href="#bottomArc" startOffset="50%" textAnchor="middle">
            HYUNTA OPTICS
          </textPath>
        </text>
      </svg>

      {/* 가운데 안경 아이콘 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Glasses
          style={{
            width: `${iconSize}px`,
            height: `${iconSize}px`,
            color: '#000000FF',
          }}
        />
      </div>
    </div>
  );
}
