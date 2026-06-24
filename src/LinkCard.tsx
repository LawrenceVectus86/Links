import { motion, useMotionValue, useSpring } from 'motion/react';
import { useRef, useState, type ReactNode, type ElementType } from 'react';
import { ChevronDown } from 'lucide-react';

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

export default function LinkCard({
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
  const fill = colorMap[color];

  // cursor position for liquid reveal clip-path
  const cx = useMotionValue(50);
  const cy = useMotionValue(50);

  // magnetic icon offset
  const iconX = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const iconY = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    cx.set(px);
    cy.set(py);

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
          invert ? 'bg-[#181221] text-white' : 'bg-[#181221]/[0.06] text-[#181221]'
        }`}
      >
        <Icon size={20} />
      </motion.div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className={`font-sans font-black text-lg uppercase truncate transition-colors duration-200 ${invert ? 'text-[#181221]' : 'text-[#181221]'}`}>
            {title}
          </h3>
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
        <div className="text-[10px] font-mono uppercase tracking-widest text-[#181221]/40">
          →
        </div>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      <div
        ref={ref}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        className="group relative cursor-pointer select-none rounded-[28px] overflow-hidden border-2 border-[#181221]/10 bg-white"
      >
        {/* base layer */}
        <div className="relative">{content(false)}</div>

        {/* liquid reveal layer (color fill) */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: fill }}
          initial={{ clipPath: 'circle(0% at 50% 50%)' }}
          animate={{
            clipPath: hovered ? `circle(150% at ${cx.get()}% ${cy.get()}%)` : 'circle(0% at 50% 50%)',
          }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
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