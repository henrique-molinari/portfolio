import { findTech } from '../lib/tech'

const PER_SIDE = 6

/** Escolhe os logos das laterais (sem competências pessoais nem itens sem logo), alternando esquerda e direita. */
export function sideLogos(names: string[]): [string[], string[]] {
  const withLogo = [...new Set(names)].filter((n) => { const t = findTech(n); return t && !t.accent })
  const pick = withLogo.slice(0, PER_SIDE * 2)
  return [pick.filter((_, i) => i % 2 === 0), pick.filter((_, i) => i % 2 === 1)]
}
