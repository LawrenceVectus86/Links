import { motion } from 'motion/react';

const shapes = [
  { type: 'circle', color: '#FF6B6B', size: 60, top: '6%', left: '8%', duration: 14 },
  { type: 'square', color: '#3DDC97', size: 44, top: '14%', left: '88%', duration: 18 },
  { type: 'triangle', color: '#FFD93D', size: 50, top: '70%', left: '4%', duration: 16 },
  { type: 'circle', color: '#A78BFA', size: 38, top: '85%', left: '90%', duration: 20 },
  { type: 'square', color: '#FF6B6B', size: 30, top: '45%', left: '92%', duration: 15 },
  { type: 'circle', color: '#FFD93D', size: 26, top: '92%', left: '20%', duration: 17 },
  { type: 'triangle', color: '#A78BFA', size: 34, top: '4%', left: '50%', duration: 19 },
  { type: 'square', color: '#3DDC97', size: 22, top: '60%', left: '6%', duration: 13 },
];

function Shape({ type, color, size }: { type: string; color: string; size: number }) {
  if (type === 'circle') {
    return <div className="rounded-full" style={{ width: size, height: size, background: color }} />;
  }
  if (type === 'square') {
    return <div className="rounded-md rotate-12" style={{ width: size, height: size, background: color }} />;
  }
  return (
    <div
      style={{
        width: 0,
        height: 0,
        borderLeft: `${size / 2}px solid transparent`,
        borderRight: `${size / 2}px solid transparent`,
        borderBottom: `${size}px solid ${color}`,
      }}
    />
  );
}

export default function BackgroundVisuals() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-[#FFF8EC]">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, #181221 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }}
      />
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="absolute opacity-[0.18]"
          style={{ top: s.top, left: s.left }}
          animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
          transition={{ duration: s.duration, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Shape type={s.type} color={s.color} size={s.size} />
        </motion.div>
      ))}
    </div>
  );
}