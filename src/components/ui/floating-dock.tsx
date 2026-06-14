import { cn } from "../utils/cn";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useRef, useState, type ReactNode } from "react";

export const FloatingDock = ({
  items,
  desktopClassName,
  mobileClassName,
}: {
  items: { title: string; icon: ReactNode; href: string; onClick?: () => void }[];
  desktopClassName?: string;
  mobileClassName?: string;
}) => {
  return (
    <>
      <FloatingDockDesktop items={items} className={desktopClassName} />
      <FloatingDockMobile items={items} className={mobileClassName} />
    </>
  );
};

/* ─── Mobile version: touch‑driven expanding dock pinned to top ─── */
const FloatingDockMobile = ({
  items,
  className,
}: {
  items: { title: string; icon: ReactNode; href: string; onClick?: () => void }[];
  className?: string;
}) => {
  const touchX = useMotionValue(Infinity);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => touchX.set(e.touches[0].clientX),
    [touchX]
  );
  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => touchX.set(e.touches[0].clientX),
    [touchX]
  );
  const handleTouchEnd = useCallback(
    () => touchX.set(Infinity),
    [touchX]
  );

  return (
    <motion.div
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 3, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "fixed top-4 left-0 right-0 z-50 md:hidden flex justify-center items-center",
        className
      )}
    >
      <motion.div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="flex h-14 gap-1 items-center rounded-2xl bg-white/80 backdrop-blur-xl border border-zinc-200/50 px-2 shadow-xl"
      >
        {items.map((item) => {
          const { title, icon, href, onClick } = item;
          return (
            <TouchIconContainer
              touchX={touchX}
              key={title}
              title={title}
              icon={icon}
              href={href}
              onClick={onClick}
            />
          );
        })}
      </motion.div>
    </motion.div>
  );
};

function TouchIconContainer({
  touchX,
  title,
  icon,
  href,
  onClick,
}: {
  touchX: MotionValue;
  title: string;
  icon: ReactNode;
  href: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(touchX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-120, 0, 120], [28, 40, 28]);
  const heightTransform = useTransform(distance, [-120, 0, 120], [28, 40, 28]);
  const widthTransformIcon = useTransform(distance, [-120, 0, 120], [14, 20, 14]);
  const heightTransformIcon = useTransform(distance, [-120, 0, 120], [14, 20, 14]);

  const width = useSpring(widthTransform, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });
  const height = useSpring(heightTransform, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });
  const widthIcon = useSpring(widthTransformIcon, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });
  const heightIcon = useSpring(heightTransformIcon, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });

  return (
    <button onClick={onClick}>
      <motion.div
        ref={ref}
        style={{ width, height }}
        className="aspect-square rounded-full bg-zinc-100/80 border border-zinc-200/50 flex items-center justify-center relative"
      >
        <motion.div
          style={{ width: widthIcon, height: heightIcon }}
          className="flex items-center justify-center text-zinc-600"
        >
          {icon}
        </motion.div>
      </motion.div>
    </button>
  );
}

/* ─── Desktop version: mouse‑driven expanding dock ─── */
const FloatingDockDesktop = ({
  items,
  className,
}: {
  items: { title: string; icon: ReactNode; href: string; onClick?: () => void }[];
  className?: string;
}) => {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 h-16 gap-4 items-end rounded-2xl bg-white/80 backdrop-blur-xl border border-zinc-200/50 px-4 pb-3 shadow-xl",
        className
      )}
    >
      {items.map((item) => {
        const { title, icon, href, onClick } = item;
        return (
          <IconContainer
            mouseX={mouseX}
            key={title}
            title={title}
            icon={icon}
            href={href}
            onClick={onClick}
          />
        );
      })}
    </motion.div>
  );
};

function IconContainer({
  mouseX,
  title,
  icon,
  href,
  onClick,
}: {
  mouseX: MotionValue;
  title: string;
  icon: ReactNode;
  href: string;
  onClick?: () => void;
  key?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 80, 40]);

  const widthTransformIcon = useTransform(distance, [-150, 0, 150], [20, 40, 20]);
  const heightTransformIcon = useTransform(distance, [-150, 0, 150], [20, 40, 20]);

  const width = useSpring(widthTransform, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });
  const height = useSpring(heightTransform, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });

  const widthIcon = useSpring(widthTransformIcon, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });
  const heightIcon = useSpring(heightTransformIcon, {
    mass: 0.15,
    stiffness: 180,
    damping: 14,
  });

  const [hovered, setHovered] = useState(false);

  return (
    <button onClick={onClick}>
      <motion.div
        ref={ref}
        style={{ width, height }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="aspect-square rounded-full bg-zinc-100/80 hover:bg-zinc-200/80 border border-zinc-200/50 flex items-center justify-center relative transition-colors duration-200"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 2, x: "-50%" }}
              className="px-2 py-0.5 whitespace-pre rounded-md bg-zinc-900 border border-zinc-800 text-white text-[10px] font-medium absolute left-1/2 -translate-x-1/2 -top-8 w-fit"
            >
              {title}
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div
          style={{ width: widthIcon, height: heightIcon }}
          className="flex items-center justify-center text-zinc-600"
        >
          {icon}
        </motion.div>
      </motion.div>
    </button>
  );
}
