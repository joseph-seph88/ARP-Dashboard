export function LoginBackground() {
  return (
    <>
      {/* 배경 이미지 */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=2070')`,
          filter: 'blur(8px)',
          transform: 'scale(1.1)',
        }}
      ></div>

      {/* 어두운 오버레이 */}
      <div className="absolute inset-0 bg-black/40" />

      {/* 그라데이션 오버레이 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(139,111,71,0.3) 50%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      {/* 비네트 효과 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at center, transparent 30%, rgba(0, 0, 0, 0.6) 100%)',
        }}
      />
    </>
  );
}
