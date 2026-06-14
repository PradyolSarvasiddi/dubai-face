import { useScrollProgress } from "../hooks/useAnimations";

export default function ScrollProgress() {
  const ref = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[100] h-[3px] bg-transparent">
      <div
        ref={ref}
        className="h-full w-full bg-gradient-to-r from-[#987B5B] via-[#B29575] to-[#7C6348] origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
