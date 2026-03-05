import { Moon, Star } from "lucide-react";

export function Starfield() {
  // Generate random positions for stars
  const stars = Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 12 + 4,
    delay: `${Math.random() * 3}s`,
    duration: `${Math.random() * 3 + 2}s`
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <Star
          key={star.id}
          className="absolute text-primary animate-twinkle"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
            fill: "currentColor"
          }}
        />
      ))}
      <Moon 
        className="absolute top-12 right-10 md:top-24 md:right-24 text-primary/20 w-32 h-32 md:w-64 md:h-64 rotate-12"
        strokeWidth={1}
      />
    </div>
  );
}
