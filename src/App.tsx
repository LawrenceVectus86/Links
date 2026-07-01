import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, useState, useMemo, type ReactNode, type ElementType, type CSSProperties } from 'react';
import {
  Instagram,
  MessageCircle,
  Github,
  Link,
  Linkedin,
  User,
  ShoppingBag,
  ChevronDown,
  Camera,
  Aperture,
  Code2,
  Terminal,
  Braces,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';
import ProfileImage from './img/profil.jpg';

// ============================================================
// BACKGROUND VISUALS
// ============================================================

// Vivid palette used only for atmosphere (cards keep their original 4 colors)
const VIVID = {
  coral: '#FF6B6B',
  lemon: '#FFD93D',
  mint: '#3DDC97',
  grape: '#A78BFA',
  cyan: '#22D3EE',
  pink: '#FF3D9A',
  orange: '#FFA23D',
};

const shapes = [
  { type: 'circle', color: VIVID.coral, size: 60, top: '6%', left: '8%', duration: 14 },
  { type: 'square', color: VIVID.mint, size: 44, top: '14%', left: '88%', duration: 18 },
  { type: 'triangle', color: VIVID.lemon, size: 50, top: '70%', left: '4%', duration: 16 },
  { type: 'circle', color: VIVID.grape, size: 38, top: '85%', left: '90%', duration: 20 },
  { type: 'square', color: VIVID.pink, size: 30, top: '45%', left: '92%', duration: 15 },
  { type: 'circle', color: VIVID.cyan, size: 26, top: '92%', left: '20%', duration: 17 },
  { type: 'triangle', color: VIVID.orange, size: 34, top: '4%', left: '50%', duration: 19 },
  { type: 'square', color: VIVID.mint, size: 22, top: '60%', left: '6%', duration: 13 },
  { type: 'circle', color: VIVID.pink, size: 20, top: '30%', left: '12%', duration: 21 },
];

// Floating code snippets (coding theme)
const codeSnippets = [
  { text: '<div className="app">', top: '10%', left: '4%', duration: 22, delay: 0 },
  { text: 'const [state, setState]', top: '78%', left: '68%', duration: 26, delay: 1 },
  { text: 'npm run dev', top: '38%', left: '86%', duration: 20, delay: 0.5 },
  { text: '{ }', top: '55%', left: '2%', duration: 16, delay: 0.3 },
  { text: '01101100', top: '22%', left: '70%', duration: 24, delay: 0.8 },
  { text: 'function render()', top: '90%', left: '10%', duration: 28, delay: 1.2 },
  { text: '</>', top: '4%', left: '40%', duration: 18, delay: 0.2 },
  { text: 'git commit -m', top: '65%', left: '40%', duration: 25, delay: 0.6 },
];

// Floating photography icons
const photoIcons = [
  { Icon: Camera, top: '16%', left: '20%', size: 34, color: VIVID.coral, duration: 17, rotate: true },
  { Icon: Aperture, top: '80%', left: '86%', size: 40, color: VIVID.grape, duration: 21, rotate: true },
  { Icon: ImageIcon, top: '48%', left: '92%', size: 28, color: VIVID.mint, duration: 15, rotate: false },
  { Icon: Camera, top: '88%', left: '46%', size: 26, color: VIVID.lemon, duration: 19, rotate: false },
  { Icon: Sparkles, top: '25%', left: '78%', size: 22, color: VIVID.pink, duration: 16, rotate: false },
  { Icon: Aperture, top: '62%', left: '14%', size: 24, color: VIVID.cyan, duration: 23, rotate: true },
];

// Slow-moving colorful "aurora" blobs — the space/photography atmosphere layer
const auroraBlobs = [
  { color: VIVID.coral, size: 460, top: '-12%', left: '-12%', duration: 28 },
  { color: VIVID.mint, size: 380, top: '52%', left: '68%', duration: 34 },
  { color: VIVID.grape, size: 360, top: '72%', left: '-10%', duration: 30 },
  { color: VIVID.cyan, size: 320, top: '2%', left: '62%', duration: 32 },
  { color: VIVID.pink, size: 280, top: '34%', left: '30%', duration: 26 },
];

// Twinkling sparkle-stars scattered across the canvas
const sparkleStars = [
  { top: '9%', left: '18%', size: 14, color: VIVID.lemon, delay: 0, duration: 3.2 },
  { top: '15%', left: '82%', size: 10, color: VIVID.coral, delay: 0.4, duration: 2.6 },
  { top: '28%', left: '6%', size: 16, color: VIVID.cyan, delay: 0.8, duration: 3.6 },
  { top: '38%', left: '94%', size: 12, color: VIVID.pink, delay: 1.1, duration: 2.9 },
  { top: '48%', left: '48%', size: 10, color: VIVID.mint, delay: 0.2, duration: 3.1 },
  { top: '58%', left: '10%', size: 18, color: VIVID.grape, delay: 1.4, duration: 3.8 },
  { top: '66%', left: '88%', size: 12, color: VIVID.lemon, delay: 0.6, duration: 2.7 },
  { top: '76%', left: '30%', size: 14, color: VIVID.coral, delay: 1.7, duration: 3.4 },
  { top: '84%', left: '68%', size: 10, color: VIVID.cyan, delay: 0.9, duration: 3.0 },
  { top: '4%', left: '46%', size: 12, color: VIVID.pink, delay: 1.3, duration: 2.8 },
  { top: '94%', left: '14%', size: 10, color: VIVID.mint, delay: 0.5, duration: 3.3 },
  { top: '20%', left: '58%', size: 16, color: VIVID.orange, delay: 1.0, duration: 3.5 },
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

function FloatingCode({
  text,
  top,
  left,
  duration,
  delay,
}: {
  text: string;
  top: string;
  left: string;
  duration: number;
  delay: number;
}) {
  return (
    <motion.div
      className="absolute font-mono text-[11px] md:text-xs font-bold whitespace-nowrap text-[#181221]/[0.09]"
      style={{ top, left }}
      animate={{ y: [0, -22, 0], opacity: [0.06, 0.14, 0.06] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {text}
    </motion.div>
  );
}

function FloatingPhotoIcon({
  Icon,
  top,
  left,
  size,
  color,
  duration,
  rotate,
}: {
  Icon: ElementType;
  top: string;
  left: string;
  size: number;
  color: string;
  duration: number;
  rotate: boolean;
}) {
  return (
    <motion.div
      className="absolute opacity-[0.4]"
      style={{ top, left, color }}
      animate={
        rotate
          ? { y: [0, -16, 0], rotate: [0, 360] }
          : { y: [0, -16, 0], rotate: [0, 6, 0] }
      }
      transition={{ duration, repeat: Infinity, ease: rotate ? 'linear' : 'easeInOut' }}
    >
      <Icon size={size} strokeWidth={1.75} />
    </motion.div>
  );
}

function AuroraBlob({
  color,
  size,
  top,
  left,
  duration,
}: {
  color: string;
  size: number;
  top: string;
  left: string;
  duration: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full blur-3xl"
      style={{
        width: size,
        height: size,
        top,
        left,
        background: `radial-gradient(circle, ${color}CC 0%, ${color}77 40%, ${color}00 72%)`,
        opacity: 0.65,
      }}
      animate={{
        x: [0, 40, -30, 0],
        y: [0, -30, 20, 0],
        scale: [1, 1.15, 0.95, 1],
      }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

function SparkleStar({
  top,
  left,
  size,
  color,
  delay,
  duration,
}: {
  top: string;
  left: string;
  size: number;
  color: string;
  delay: number;
  duration: number;
}) {
  return (
    <motion.svg
      className="absolute"
      style={{ top, left }}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      animate={{ opacity: [0.15, 0.9, 0.15], scale: [0.7, 1.15, 0.7], rotate: [0, 25, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z"
        fill={color}
      />
    </motion.svg>
  );
}

function ShootingStar({ top, delay, duration }: { top: string; delay: number; duration: number }) {
  return (
    <motion.div
      className="absolute h-[2px] w-24 opacity-0"
      style={{
        top,
        left: '-10%',
        background: 'linear-gradient(90deg, transparent, #FFD93D, #FF6B6B, transparent)',
        rotate: '18deg',
      }}
      animate={{ x: ['0%', '140vw'], opacity: [0, 1, 1, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: 9,
        ease: 'easeIn',
      }}
    />
  );
}

function ApertureRing() {
  const blades = 7;
  return (
    <motion.svg
      className="absolute opacity-[0.28]"
      style={{ top: '58%', left: '78%' }}
      width="220"
      height="220"
      viewBox="0 0 220 220"
      animate={{ rotate: 360 }}
      transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
    >
      <circle cx="110" cy="110" r="100" fill="none" stroke="#A78BFA" strokeWidth="2" strokeDasharray="4 6" />
      {Array.from({ length: blades }).map((_, i) => {
        const angle = (360 / blades) * i;
        return (
          <path
            key={i}
            d="M110 110 L150 40 A100 100 0 0 1 175 70 Z"
            fill="#FF6B6B"
            opacity={0.5}
            transform={`rotate(${angle} 110 110)`}
          />
        );
      })}
      <circle cx="110" cy="110" r="34" fill="#FFF8EC" stroke="#181221" strokeWidth="2" />
    </motion.svg>
  );
}

function FilmStrip() {
  const frames = 6;
  return (
    <motion.div
      className="absolute opacity-[0.3]"
      style={{ top: '-6%', left: '82%', rotate: '18deg' }}
      animate={{ y: [0, 26, 0] }}
      transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="flex flex-col gap-[3px] p-[3px] bg-[#181221] rounded-md">
        {Array.from({ length: frames }).map((_, i) => (
          <div key={i} className="flex items-center gap-[3px]">
            <div className="flex flex-col gap-[6px]">
              <span className="block w-[5px] h-[5px] rounded-[1px] bg-[#FFF8EC]" />
              <span className="block w-[5px] h-[5px] rounded-[1px] bg-[#FFF8EC]" />
            </div>
            <div
              className="w-10 h-7 rounded-[2px]"
              style={{ background: Object.values(VIVID)[i % 7] }}
            />
            <div className="flex flex-col gap-[6px]">
              <span className="block w-[5px] h-[5px] rounded-[1px] bg-[#FFF8EC]" />
              <span className="block w-[5px] h-[5px] rounded-[1px] bg-[#FFF8EC]" />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BackgroundVisuals() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-[#FFF8EC]">
      {/* base dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, #181221 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* static color-mesh wash — guarantees visible color even before motion settles */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 15% 10%, ${VIVID.coral}55 0%, transparent 40%),
            radial-gradient(circle at 85% 15%, ${VIVID.cyan}4D 0%, transparent 38%),
            radial-gradient(circle at 20% 55%, ${VIVID.grape}4D 0%, transparent 42%),
            radial-gradient(circle at 90% 65%, ${VIVID.mint}55 0%, transparent 40%),
            radial-gradient(circle at 50% 90%, ${VIVID.pink}4D 0%, transparent 42%)
          `,
        }}
      />

      {/* colorful drifting aurora / nebula blobs — space atmosphere */}
      {auroraBlobs.map((b, i) => (
        <AuroraBlob key={`aurora-${i}`} {...b} />
      ))}

      {/* geometric confetti shapes */}
      {shapes.map((s, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute opacity-[0.4]"
          style={{ top: s.top, left: s.left }}
          animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
          transition={{ duration: s.duration, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Shape type={s.type} color={s.color} size={s.size} />
        </motion.div>
      ))}

      {/* twinkling sparkle stars — space theme */}
      {sparkleStars.map((s, i) => (
        <SparkleStar key={`sparkle-${i}`} {...s} />
      ))}

      {/* shooting stars */}
      <ShootingStar top="18%" delay={2} duration={1.6} />
      <ShootingStar top="64%" delay={7} duration={1.9} />

      {/* photography motifs */}
      <ApertureRing />
      <FilmStrip />

      {codeSnippets.map((c, i) => (
        <FloatingCode key={`code-${i}`} {...c} />
      ))}

      {photoIcons.map((p, i) => (
        <FloatingPhotoIcon key={`photo-${i}`} {...p} />
      ))}
    </div>
  );
}

// ============================================================
// LINK CARD (liquid reveal + magnetic icon)
// ============================================================

interface LinkCardProps {
  title: string;
  subtitle?: string;
  hoverInfo?: string;
  icon: ElementType;
  href?: string;
  delay?: number;
  isComingSoon?: boolean;
  isExpandable?: boolean;
  children?: ReactNode;
  color?: 'coral' | 'lemon' | 'mint' | 'grape';
  style?: CSSProperties;
  className?: string;
}

const colorMap = {
  coral: '#FF6B6B',
  lemon: '#FFD93D',
  mint: '#3DDC97',
  grape: '#A78BFA',
};

function LinkCard({
  title,
  subtitle,
  hoverInfo,
  icon: Icon,
  href,
  delay = 0,
  isComingSoon = false,
  isExpandable = false,
  children,
  color = 'coral',
  style,
  className,
}: LinkCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const fill = colorMap[color];

  const iconX = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const iconY = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPos({ x: px, y: py });

    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    iconX.set(relX * 14);
    iconY.set(relY * 14);
  }

  function handleMouseEnter(e: React.MouseEvent<HTMLDivElement>) {
    setHovered(true);
    handleMouseMove(e);
  }

  function handleMouseLeave() {
    setHovered(false);
    iconX.set(0);
    iconY.set(0);
  }

  function handleClick() {
    if (isExpandable) {
      setExpanded((v) => !v);
      return;
    }
    if (href) window.open(href, '_blank', 'noopener,noreferrer');
  }

  const content = (invert: boolean) => (
    <div className="relative z-10 flex items-center gap-4 px-7 py-5">
      <motion.div
        style={{ x: iconX, y: iconY }}
        className={`shrink-0 w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-200 ${
          invert ? 'bg-white text-white' : 'bg-[#181221]/[0.06] text-[#181221]'
        }`}
      >
        <Icon size={20} />
      </motion.div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-sans font-black text-lg uppercase truncate text-[#181221]">{title}</h3>
          {isComingSoon && (
            <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#181221] text-white shrink-0">
              Soon
            </span>
          )}
        </div>
        {subtitle && (
          <p className="text-[11px] font-mono uppercase tracking-wide mt-0.5 text-[#181221]/50">
            {hovered && hoverInfo ? hoverInfo : subtitle}
          </p>
        )}
      </div>

      {isExpandable ? (
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} className="text-[#181221]">
          <ChevronDown size={20} strokeWidth={3} />
        </motion.div>
      ) : (
        <div className="text-[10px] font-mono uppercase tracking-widest text-[#181221]/40">→</div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      <div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={style}
        className={`group relative cursor-pointer select-none rounded-[28px] overflow-hidden border-2 border-[#181221]/10 bg-white ${className ?? ''}`}
      >
        <div className="relative">{content(false)}</div>

        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: fill }}
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{
            clipPath: hovered ? `circle(150% at ${pos.x}% ${pos.y}%)` : 'circle(0% at 50% 50%)',
          }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
        >
          {content(true)}
        </motion.div>

        {isExpandable && (
          <motion.div
            initial={false}
            animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-20 overflow-hidden bg-white"
          >
            <div className="px-7 pb-6 pt-1 border-t-2 border-[#181221]/10">{children}</div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// ============================================================
// APP
// ============================================================

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#FFF8EC] text-[#181221] overflow-x-hidden">
      <BackgroundVisuals />

      <main className="relative z-10 max-w-xl mx-auto px-6 py-16 flex flex-col items-center">
        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: -4 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          whileHover={{ rotate: 4 }}
          className="relative w-32 h-32 rounded-full border-[4px] border-[#181221] overflow-hidden shadow-[8px_8px_0px_0px_#181221] mb-6"
        >
          <img
            src={ProfileImage}
            alt="Profile"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#3DDC97] border-[3px] border-[#181221] rounded-full text-[10px] font-black uppercase tracking-widest mb-5 shadow-[3px_3px_0px_0px_#181221]"
        >
          <span className="w-2 h-2 rounded-full bg-[#181221]" />
          Active / Available
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-sans font-black text-5xl md:text-6xl uppercase tracking-tighter text-center leading-[0.95] mb-3"
        >
          Calvin<br />
          <span className="relative inline-block">
            Lawrence
            <svg className="absolute left-0 -bottom-2 w-full" height="14" viewBox="0 0 200 14" preserveAspectRatio="none">
              <path d="M2 10 Q 50 2, 100 8 T 198 6" stroke="#FF6B6B" strokeWidth="6" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="font-mono text-[#181221]/60 text-xs uppercase tracking-wider text-center mb-12 mt-12"
        >
          Visual Dynamics, Photography, Web Developer & Digital Commerce Interface
        </motion.p>

        {/* Links */}
        <div className="flex flex-col gap-5 w-full">
          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="Portfolio / Profile"
            subtitle="Profile / Portfolio"
            icon={User}
            href="https://drive.google.com/file/d/1ziM8P1_JIbClyaaQnLwLan0gYdxF1xuK/view?usp=sharing"
            delay={0.4}
            color="grape"
          />

          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="Instagram"
            subtitle="visual narrative"
            hoverInfo="@_lawrence_calvin_0418"
            icon={Instagram}
            href="https://instagram.com/_lawrence_calvin_0418"
            delay={0.45}
            color="coral"
          />

          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="WhatsApp Sales"
            subtitle="direct human concierge"
            hoverInfo="+62 895 806 357 615"
            icon={MessageCircle}
            href="https://wa.me/+62895806357615"
            delay={0.5}
            color="mint"
          />

          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="Github"
            subtitle="Web Dev Portfolio"
            icon={Github}
            href="https://github.com/LawrenceVectus86"
            delay={0.55}
            color="lemon"
          />

          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="Visual Animation / Streaming"
            subtitle="Animation Lyric / Tips Streaming"
            icon={Link}
            href="https://lynk.id/_lawrence_calvin_0418"
            delay={0.6}
            color="grape"
          />

          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="LinkedIn"
            subtitle="Profile / Portfolio"
            icon={Linkedin}
            href="https://www.linkedin.com/in/calvin-lawrence-983b53258/"
            delay={0.65}
            color="coral"
          />

          <LinkCard
            className="shadow-[4px_4px_0px_0px_#181221]"
            title="Shop Collection - Coming Soon"
            subtitle="direct commerce interface"
            icon={ShoppingBag}
            isComingSoon
            isExpandable
            delay={0.7}
            color="mint"
          >
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="group/item relative aspect-square rounded-xl overflow-hidden border-[3px] border-[#181221]"
                >
                  <img
                    src={`https://picsum.photos/seed/item${i}/400/400`}
                    alt={`Product ${i}`}
                    className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#181221]/0 group-hover/item:bg-[#181221]/40 transition-colors flex items-end p-3">
                    <span className="text-[10px] font-black px-2 py-1 uppercase tracking-widest text-[#181221] bg-[#FFD93D] rounded-md opacity-0 group-hover/item:opacity-100 transition-opacity border-2 border-[#181221]">
                      View Details
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </LinkCard>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 font-mono text-[9px] opacity-40 uppercase tracking-widest text-center"
        >
          &copy; 2026 Calvin Lawrence // ALL RIGHTS RESERVED
        </motion.footer>
      </main>
    </div>
  );
}
