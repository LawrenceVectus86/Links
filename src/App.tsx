import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, useState, type ReactNode, type ElementType } from 'react';
import {
  Instagram,
  MessageCircle,
  Github,
  Link,
  Linkedin,
  User,
  ShoppingBag,
  ChevronDown,
} from 'lucide-react';
import ProfileImage from '../src/img/profil.jpg';

// ============================================================
// BACKGROUND VISUALS
// ============================================================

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

function BackgroundVisuals() {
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
        className="group relative cursor-pointer select-none rounded-[28px] overflow-hidden border-2 border-[#181221]/10 bg-white"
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
          className="font-mono text-[#181221]/60 text-xs uppercase tracking-wider text-center mb-12"
        >
          Visual Dynamics & Digital Commerce Interface // v2.05
        </motion.p>

        {/* Links */}
        <div className="flex flex-col gap-5 w-full">
          <LinkCard
            title="Portfolio / Profile"
            subtitle="Profile / Portfolio"
            icon={User}
            href="https://drive.google.com/file/d/1ziM8P1_JIbClyaaQnLwLan0gYdxF1xuK/view?usp=sharing"
            delay={0.4}
            color="grape"
          />

          <LinkCard
            title="Instagram"
            subtitle="visual narrative"
            hoverInfo="@_lawrence_calvin_0418"
            icon={Instagram}
            href="https://instagram.com/_lawrence_calvin_0418"
            delay={0.45}
            color="coral"
          />

          <LinkCard
            title="WhatsApp Sales"
            subtitle="direct human concierge"
            hoverInfo="+62 895 806 357 615"
            icon={MessageCircle}
            href="https://wa.me/+62895806357615"
            delay={0.5}
            color="mint"
          />

          <LinkCard
            title="Github"
            subtitle="Web Dev Portfolio"
            icon={Github}
            href="https://github.com/LawrenceVectus86"
            delay={0.55}
            color="lemon"
          />

          <LinkCard
            title="Visual Animation / Streaming"
            subtitle="Animation Lyric / Tips Streaming"
            icon={Link}
            href="https://lynk.id/_lawrence_calvin_0418"
            delay={0.6}
            color="grape"
          />

          <LinkCard
            title="LinkedIn"
            subtitle="Profile / Portfolio"
            icon={Linkedin}
            href="https://www.linkedin.com/in/calvin-lawrence-983b53258/"
            delay={0.65}
            color="coral"
          />

          <LinkCard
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
          &copy; 2026 FUTURA STUDIO GLOBAL // ALL RIGHTS RESERVED
        </motion.footer>
      </main>
    </div>
  );
}