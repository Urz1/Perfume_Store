/**
 * Brand mark inspired by Ethiopian meskel (cross) lattice patterns
 * and the ancient frankincense & myrrh aromatic trade of the Horn of Africa.
 *
 * The interlaced diamond lattice references Ethiopian processional crosses,
 * while the central drop symbolizes distilled essence — connecting Ethiopia's
 * aromatic heritage to contemporary perfumery.
 */

interface LogoMarkProps {
  size?: number;
  className?: string;
}

export const LogoMark = ({ size = 40, className = "" }: LogoMarkProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    className={className}
    aria-hidden="true"
  >
    {/* Outer diamond frame */}
    <path
      d="M32 5 L59 32 L32 59 L5 32 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Inner diamond (rotated) */}
    <path
      d="M32 17 L47 32 L32 47 L17 32 Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Cross arms connecting diamonds (Ethiopian lattice) */}
    <line x1="32" y1="5" x2="32" y2="17" stroke="currentColor" strokeWidth="1.5" />
    <line x1="59" y1="32" x2="47" y2="32" stroke="currentColor" strokeWidth="1.5" />
    <line x1="32" y1="59" x2="32" y2="47" stroke="currentColor" strokeWidth="1.5" />
    <line x1="5" y1="32" x2="17" y2="32" stroke="currentColor" strokeWidth="1.5" />
    {/* Diagonal lattice (interlaced woven pattern) */}
    <line x1="18.5" y1="18.5" x2="24" y2="24" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <line x1="45.5" y1="18.5" x2="40" y2="24" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <line x1="45.5" y1="45.5" x2="40" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    <line x1="18.5" y1="45.5" x2="24" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.6" />
    {/* Cardinal point ornaments (traditional Ethiopian cross terminals) */}
    <circle cx="32" cy="5" r="2" fill="currentColor" />
    <circle cx="59" cy="32" r="2" fill="currentColor" />
    <circle cx="32" cy="59" r="2" fill="currentColor" />
    <circle cx="5" cy="32" r="2" fill="currentColor" />
    {/* Corner filigree diamonds */}
    <path d="M45.5 18.5 L47.5 18.5 L45.5 16.5 L43.5 18.5 Z" fill="currentColor" opacity="0.45" />
    <path d="M45.5 45.5 L47.5 45.5 L45.5 47.5 L43.5 45.5 Z" fill="currentColor" opacity="0.45" />
    <path d="M18.5 45.5 L20.5 45.5 L18.5 47.5 L16.5 45.5 Z" fill="currentColor" opacity="0.45" />
    <path d="M18.5 18.5 L20.5 18.5 L18.5 16.5 L16.5 18.5 Z" fill="currentColor" opacity="0.45" />
    {/* Central essence drop */}
    <path
      d="M32 23 C32 23 26 30.5 26 34 C26 37.3 28.7 40 32 40 C35.3 40 38 37.3 38 34 C38 30.5 32 23 32 23 Z"
      fill="currentColor"
    />
  </svg>
);

interface LogoProps {
  showIcon?: boolean;
  showText?: boolean;
  iconSize?: number;
  className?: string;
  textClassName?: string;
}

export const Logo = ({
  showIcon = true,
  showText = true,
  iconSize = 36,
  className = "",
  textClassName = "",
}: LogoProps) => (
  <span className={`inline-flex items-center gap-3 ${className}`}>
    {showIcon && <LogoMark size={iconSize} className="text-gold" />}
    {showText && (
      <span className={`font-serif text-2xl tracking-wide text-parchment ${textClassName}`}>
        <span className="text-gradient-gold">Æther</span>
        <span className="text-parchment/60 font-light ml-1">& Essence</span>
      </span>
    )}
  </span>
);
