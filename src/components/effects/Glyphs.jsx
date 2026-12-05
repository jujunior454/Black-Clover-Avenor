export function CloverGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M32 12c3.4 5 9.6 4.2 12.4 1.2 1 3.9-2.1 8.6-7 9.3 4.9.7 8 5.4 7 9.3-2.8-3-9-3.8-12.4 1.2-3.4-5-9.6-4.2-12.4-1.2-1-3.9 2.1-8.6 7-9.3-4.9-.7-8-5.4-7-9.3 2.8 3 9 3.8 12.4-1.2Z" />
      <path d="M32 33c2.6 3.9 7.5 3.3 9.7 1-.8 3-1.6 6.1 0 8.6-2.2-2.3-7.1-2.9-9.7 1-2.6-3.9-7.5-3.3-9.7-1 1.6-2.5.8-5.6 0-8.6 2.2 2.3 7.1 2.9 9.7-1Z" opacity=".8" />
      <path d="M32 44c1.2 1.8 3.5 1.5 4.5.5-.4 1.4-.8 2.8 0 4-1-1-3.3-1.4-4.5.5-1.2-1.9-3.5-1.5-4.5-.5.8-1.2.4-2.6 0-4 1 1 3.3 1.3 4.5-.5Z" opacity=".9" />
    </svg>
  )
}

export function BookGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <path d="M32 16c-5-3.5-12-4.5-20-3.5v36c8-1 15 0 20 3.5 5-3.5 12-4.5 20-3.5v-36c-8-1-15 0-20 3.5Z" />
      <path d="M32 16v36" />
      <path d="M18 24h8M18 32h8M38 24h8M38 32h8" strokeLinecap="round" />
    </svg>
  )
}

export function FlameGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M32 6c6 10 16 14 16 28a16 16 0 0 1-32 0c0-7 3-11 6-15 .8 4 2.5 6.5 5.5 8-1.5-7-1-14 4.5-21Z" />
      <path d="M32 40a6 6 0 0 0 6 6 9.5 9.5 0 0 1-14 4c.6-5 4-8 8-10Z" fill="#0a0b18" opacity=".35" />
    </svg>
  )
}

export function ShadowGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M34 8a24 24 0 1 0 0 48c4.5 0 8.8-1.2 12.4-3.4A20 20 0 0 1 34 8Z" />
      <circle cx="22" cy="30" r="3" opacity=".6" />
    </svg>
  )
}

export function StormGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 30a12 12 0 0 1 22-7 10 10 0 0 1 12 10 8 8 0 0 1-8 8H22a10 10 0 0 1-6-11Z" />
      <path d="M30 42h8l-5 9h6L26 62l4-11h-6l6-9Z" opacity=".85" />
    </svg>
  )
}

export function CrystalGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <path d="M32 6 46 22 32 58 18 22Z" />
      <path d="M18 22h28M32 6l-6 16 6 36M32 6l6 16-6 36" strokeWidth="1.6" />
    </svg>
  )
}

export function HealGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d="M32 54C18 44 8 35 8 24a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 11-10 20-24 30Z" opacity=".85" />
      <path d="M29 24h6v6h6v6h-6v6h-6v-6h-6v-6h6Z" fill="#0a0b18" opacity=".5" />
    </svg>
  )
}

export function RuneGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="24" />
      <circle cx="32" cy="32" r="15" strokeWidth="1.6" strokeDasharray="4 4" />
      <path d="M32 20l7 12-7 12-7-12Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function VoidGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="10" fill="currentColor" stroke="none" />
      <path d="M32 2v10M32 52v10M2 32h10M52 32h10" strokeLinecap="round" />
    </svg>
  )
}

export function DawnGlyph({ className }) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="12" />
      <path d="M32 6v10M32 48v10M6 32h10M48 32h10M13 13l7 7M44 44l7 7M51 13l-7 7M20 44l-7 7" strokeWidth="3" stroke="currentColor" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export function SearchIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" strokeLinecap="round" />
    </svg>
  )
}

export function BurgerIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  )
}

export function LockIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

export function CheckIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SteamIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11.98 2C6.7 2 2.36 6.03 2 11.22l5.36 2.21a2.98 2.98 0 0 1 1.7-.53h.15l2.38-3.44v-.05a3.99 3.99 0 1 1 3.99 3.99h-.09l-3.39 2.42v.12a3 3 0 0 1-5.95.42L2.3 14.6A10 10 0 1 0 11.98 2Zm-4.6 14.16.9.37a2.24 2.24 0 1 0 1.23-3.02l.94.39a1.65 1.65 0 1 1-1.27 3.04l-1.8-.78Zm9.94-6.03a2.66 2.66 0 1 0-5.32 0 2.66 2.66 0 0 0 5.32 0Zm-4.65 0a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"/>
    </svg>
  )
}

export function ChevronIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DiscordIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.6 5.9A16.3 16.3 0 0 0 15.5 4.6l-.2.4a15 15 0 0 1 3.8 1.9 12.3 12.3 0 0 0-10.2 0A15 15 0 0 1 12.7 5L12.5 4.6a16.3 16.3 0 0 0-4.1 1.3C5.7 9.8 5 13.6 5.3 17.3a16.6 16.6 0 0 0 5 2.6l.6-1a10.7 10.7 0 0 1-1.7-.8l.4-.3a11.7 11.7 0 0 0 10 0l.4.3a10.7 10.7 0 0 1-1.7.8l.6 1a16.6 16.6 0 0 0 5-2.6c.4-4.3-.7-8-3.3-11.4ZM9.7 14.9c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Zm4.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2Z" />
    </svg>
  )
}

export const magicGlyphs = {
  'magie-des-flammes': FlameGlyph,
  'magie-de-l-ombre': ShadowGlyph,
  'magie-de-la-tempete': StormGlyph,
  'magie-cristalline': CrystalGlyph,
  'magie-curative': HealGlyph,
  'magie-des-runes': RuneGlyph,
  'magie-du-neant': VoidGlyph,
  'magie-de-l-aube': DawnGlyph,
}

export const guildeEmblems = {
  sun: FlameGlyph,
  shield: CrystalGlyph,
  eye: VoidGlyph,
  star: DawnGlyph,
}

export function getMagicGlyph(id) {
  return magicGlyphs[id] ?? RuneGlyph
}

export function getGuildeEmblem(id) {
  return guildeEmblems[id] ?? CloverGlyph
}
