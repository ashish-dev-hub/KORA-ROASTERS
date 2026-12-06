import { cn } from "../utils/format";

const TONE_HEX = {
  terracotta: "#C85A32",
  sage: "#7A8B74",
  ink: "#2C1E1A",
};

const CREAM_HEX = "#F6F1E9";
const INK_HEX = "#2C1E1A";

export default function CoffeeBag({
  tone = "terracotta",
  name = "Kelagur Estate",
  roast = "Light Roast",
  weight = "250g",
  className = "",
}) {
  const fill = TONE_HEX[tone] || TONE_HEX.terracotta;
  const stroke = INK_HEX;

  return (
    <svg
      viewBox="0 0 240 316"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`${name} — ${roast}, ${weight} coffee bag`}
      className={cn("w-full h-auto select-none", className)}
    >
      {/* Crimped top seal */}
      <path
        d="M36 14 H204 L208 42 H32 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      {/* Heat-seal crimp lines */}
      <line x1="40" y1="22" x2="200" y2="22" stroke={CREAM_HEX} strokeOpacity="0.35" strokeWidth="1" />
      <line x1="38" y1="28" x2="202" y2="28" stroke={CREAM_HEX} strokeOpacity="0.35" strokeWidth="1" />
      <line x1="36" y1="34" x2="204" y2="34" stroke={CREAM_HEX} strokeOpacity="0.35" strokeWidth="1" />

      {/* Tear notches */}
      <path d="M33 37 L40 39 L33 41" stroke={stroke} strokeWidth="1.25" fill={CREAM_HEX} />
      <path d="M207 37 L200 39 L207 41" stroke={stroke} strokeWidth="1.25" fill={CREAM_HEX} />

      {/* Main tapered stand-up pouch body */}
      <path
        d="M32 42 H208 L218 286 L202 302 H38 L22 286 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />

      {/* Side gusset fold lines */}
      <line x1="32" y1="42" x2="38" y2="302" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />
      <line x1="208" y1="42" x2="202" y2="302" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />

      {/* Bottom gusset crease */}
      <path
        d="M22 286 Q120 274 218 286"
        stroke={stroke}
        strokeOpacity="0.45"
        strokeWidth="1"
        fill="none"
      />

      {/* Degassing valve */}
      <circle
        cx="120"
        cy="66"
        r="7"
        fill={CREAM_HEX}
        stroke={stroke}
        strokeWidth="1.25"
      />
      <circle cx="120" cy="66" r="2" fill={stroke} />

      {/* Cream paper label with 1px ink border */}
      <rect
        x="48"
        y="94"
        width="144"
        height="168"
        fill={CREAM_HEX}
        stroke={stroke}
        strokeWidth="1.25"
      />

      {/* Label header rule */}
      <text
        x="60"
        y="114"
        fill={INK_HEX}
        className="font-mono"
        fontSize="9"
        fontWeight="500"
        letterSpacing="1.6"
      >
        KORA ROASTERS
      </text>
      <line x1="60" y1="122" x2="180" y2="122" stroke={INK_HEX} strokeWidth="1" />

      {/* Coffee name in Fraunces */}
      <foreignObject x="60" y="132" width="120" height="72">
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          className="font-display font-bold text-ink text-[18px] leading-[1.15] tracking-tight"
        >
          {name}
        </div>
      </foreignObject>

      {/* Bottom label metadata in JetBrains Mono */}
      <line x1="60" y1="224" x2="180" y2="224" stroke={INK_HEX} strokeOpacity="0.25" strokeWidth="1" />
      <text
        x="60"
        y="241"
        fill={INK_HEX}
        className="font-mono"
        fontSize="9.5"
        fontWeight="500"
        letterSpacing="0.8"
      >
        {roast.toUpperCase()}
      </text>
      <text
        x="180"
        y="241"
        textAnchor="end"
        fill={INK_HEX}
        fillOpacity="0.7"
        className="font-mono"
        fontSize="9.5"
        fontWeight="400"
      >
        {weight}
      </text>
    </svg>
  );
}
