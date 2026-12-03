export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <span className="absolute left-[12%] top-8 h-2.5 w-2.5 animate-float-slow rounded-full bg-sakura-300/70" />
      <span className="absolute right-[16%] top-16 h-2 w-2 rotate-45 animate-twinkle bg-lavender-400/70" />
      <span className="absolute bottom-10 left-[22%] h-2 w-2 animate-twinkle rounded-full bg-sage-400/70" />
      <span className="absolute bottom-14 right-[10%] h-3 w-3 animate-float-slow rounded-full bg-skysoft-200/80" />
    </div>
  );
}