import { Product } from "@/lib/data";

/* Stylized SVG swatch patterns matching the reference Archive grid */
export function WeavePattern({ product, className = "" }: { product: Product; className?: string }) {
  const { patternId } = product;
  const id = `pat-${product.id}`;

  // Per-pattern color tokens calibrated to reference screenshots
  switch (patternId) {
    case "ikat":
      // Crimson diamond mesh on cream
      return (
        <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ikat weave">
          <rect width="200" height="200" fill="hsl(28 35% 92%)" />
          <defs>
            <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0 L14 0 M0 14 L14 14 M0 0 L0 14 M14 0 L14 14" stroke="hsl(8 70% 48%)" strokeWidth="1.4" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#${id})`} />
        </svg>
      );

    case "jamdani":
      // Brown/cream 3D parallelogram block pattern (Imperial Gold)
      return (
        <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Jamdani weave">
          <rect width="200" height="200" fill="hsl(36 30% 92%)" />
          <defs>
            <pattern id={id} width="44" height="50" patternUnits="userSpaceOnUse">
              {/* dark face */}
              <polygon points="22,4 42,18 42,38 22,46 2,38 2,18" fill="hsl(30 40% 18%)" />
              {/* light top facet */}
              <polygon points="22,4 42,18 22,28 2,18" fill="hsl(36 35% 94%)" />
              {/* mid right facet */}
              <polygon points="42,18 42,38 22,46 22,28" fill="hsl(30 35% 32%)" />
              {/* twill texture overlay */}
              <path d="M0 0 L44 50" stroke="hsl(30 30% 8% / 0.15)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#${id})`} />
        </svg>
      );

    case "khadi":
      // Solid periwinkle blue with subtle weave
      return (
        <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Khadi weave">
          <rect width="200" height="200" fill="hsl(220 60% 70%)" />
          <defs>
            <pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M0 2 L4 2" stroke="hsl(220 60% 78% / 0.6)" strokeWidth="0.7" />
              <path d="M2 0 L2 4" stroke="hsl(220 60% 55% / 0.4)" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#${id})`} />
        </svg>
      );

    case "tussar":
      // Inset rose-mesh (smaller diamond grid framed by raw beige)
      return (
        <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Tussar weave">
          <rect width="200" height="200" fill="hsl(28 25% 86%)" />
          <defs>
            <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0 L10 0 M0 0 L0 10" stroke="hsl(8 50% 60% / 0.55)" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect x="32" y="32" width="136" height="136" fill="hsl(20 30% 90%)" stroke="hsl(28 20% 70%)" strokeWidth="1" />
          <rect x="32" y="32" width="136" height="136" fill={`url(#${id})`} />
        </svg>
      );

    case "temple":
      // Pink/black temple-border parallelogram pattern
      return (
        <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Temple border weave">
          <rect width="200" height="200" fill="hsl(355 50% 86%)" />
          <defs>
            <pattern id={id} width="44" height="50" patternUnits="userSpaceOnUse">
              <polygon points="22,4 42,18 42,38 22,46 2,38 2,18" fill="hsl(355 25% 18%)" />
              <polygon points="22,4 42,18 22,28 2,18" fill="hsl(355 50% 92%)" />
              <polygon points="42,18 42,38 22,46 22,28" fill="hsl(355 30% 30%)" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#${id})`} />
        </svg>
      );

    case "chanderi":
      // Mustard/saffron with diagonal twill
      return (
        <svg viewBox="0 0 200 200" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Chanderi weave">
          <rect width="200" height="200" fill="hsl(42 78% 60%)" />
          <defs>
            <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 3 L6 3" stroke="hsl(38 70% 50%)" strokeWidth="1.2" />
              <path d="M0 0 L6 0" stroke="hsl(42 80% 70% / 0.7)" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill={`url(#${id})`} />
        </svg>
      );

    default:
      return <div className={className} style={{ background: "hsl(28 35% 92%)" }} />;
  }
}
