// ═══════════════════════════════════════════════════════════════════════════
// STRAND METADATA — site/strands.ts
// ─────────────────────────────────────────────────────────────────────────
// Shared colours and descriptions for the four FDCR strands.
// Used by the CTMFs page, CTMF cards, and CTMFReference chips.
// Change a colour here → updates everywhere it appears.
// ═══════════════════════════════════════════════════════════════════════════

import type { Strand } from './ctmfs'

export const STRAND_META: Record<Strand, {
  /** CSS variable reference — use this in style props */
  color: string
  /** Raw hex — use this in box-shadow / rgba calculations */
  raw: string
  /** Translucent background tint for badges and highlights */
  bg: string
  /** Short description shown in the CTMFs page intro */
  desc: string
}> = {
  Frame:     { color: 'var(--clr-passion)', raw: '#FF4D6D', bg: 'rgba(255,77,109,0.08)',  desc: 'Identifying and shaping the design opportunity.' },
  Diverge:   { color: 'var(--clr-purple)',  raw: '#8B5CF6', bg: 'rgba(139,92,246,0.08)',  desc: 'Generating a wide range of ideas without premature closure.' },
  Converge:  { color: 'var(--clr-cyan)',    raw: '#22D3EE', bg: 'rgba(34,211,238,0.07)',  desc: 'Making defensible decisions and narrowing the design space.' },
  Represent: { color: 'var(--clr-amber)',   raw: '#F59E0B', bg: 'rgba(245,158,11,0.07)',  desc: 'Communicating design work clearly to all audiences.' },
}
