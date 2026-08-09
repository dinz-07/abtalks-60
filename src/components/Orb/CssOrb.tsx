export default function CssOrb({ progress = 0, className = '' }: { progress?: number; className?: string }) {
  const core = Math.round(42 + progress * 20)
  return (
    <div className={`relative h-full w-full ${className}`}>
      <div
        className="absolute inset-[18%] rounded-full animate-core-pulse"
        style={{
          background: `radial-gradient(circle at 42% 36%, #d9fbff 0%, #3ee0ff ${core}%, #0b3545 100%)`,
          boxShadow: `0 0 ${Math.round(24 + progress * 60)}px rgba(62,224,255,${0.25 + progress * 0.45})`,
        }}
      />
      <div
        className="absolute inset-[2%] rounded-full animate-orb-spin border border-cyan-300/20"
        style={{ borderTopColor: 'rgba(62,224,255,0.65)', borderWidth: '2px' }}
      />
      <div
        className="absolute inset-[-7%] rounded-full animate-orb-spin-reverse border border-white/10"
        style={{ borderTopColor: 'rgba(138,123,255,0.55)', borderWidth: '1.5px' }}
      />
      <div
        className="absolute inset-[-16%] rounded-full border border-white/[0.06]"
        style={{ borderTopColor: 'rgba(122,167,255,0.3)', borderWidth: '1px' }}
      />
      <div
        className="absolute inset-[30%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.85) 0%, rgba(62,224,255,0.35) 30%, transparent 65%)',
        }}
      />
    </div>
  )
}
