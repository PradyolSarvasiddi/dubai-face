import { cn } from "../utils/cn";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState, type ReactNode } from "react";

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

const FloatingDockMobile = ({
  items,
  className,
}: {
  items: { title: string; icon: ReactNode; href: string; onClick?: () => void }[];
  className?: string;
}) => {
  const coreItems = items.filter((item) =>
    ["Home", "About Us", "Services", "Projects", "Book a Consultation"].includes(item.title)
  );

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.8, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className={cn(
        "fixed bottom-5 left-1/2 -translate-x-1/2 z-[9999] md:hidden",
        className
      )}
    >
      <div className="flex items-center gap-1 bg-zinc-950/90 backdrop-blur-xl rounded-full px-2 py-2 shadow-2xl shadow-black/30 border border-zinc-800/50">
        {coreItems.map((item) => (
          <button
            key={item.title}
            onClick={item.onClick}
            className={cn(
              "flex items-center justify-center w-10 h-10 rounded-full transition-colors active:scale-90",
              item.title === "Book a Consultation"
                ? "bg-[#987B5B] text-white"
                : "text-zinc-400 active:text-white active:bg-zinc-800"
            )}
            aria-label={item.title}
          >
            <span className="w-5 h-5 flex items-center justify-center">
              {item.icon}
            </span>
          </button>
        ))}
      </div>
    </motion.nav>
  );
};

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
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.8, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-[9999] h-16 gap-4 items-end rounded-2xl bg-white/80 backdrop-blur-xl border border-zinc-200/50 px-4 pb-3 shadow-xl",
        className
      )}
    >
      {items.map((item) => (
        <IconContainer
          mouseX={mouseX}
          key={item.title}
          title={item.title}
          icon={item.icon}
          href={item.href}
          onClick={item.onClick}
        />
      ))}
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

  const width = useSpring(widthTransform, { mass: 0.15, stiffness: 180, damping: 14 });
  const height = useSpring(heightTransform, { mass: 0.15, stiffness: 180, damping: 14 });
  const widthIcon = useSpring(widthTransformIcon, { mass: 0.15, stiffness: 180, damping: 14 });
  const heightIcon = useSpring(heightTransformIcon, { mass: 0.15, stiffness: 180, damping: 14 });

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
