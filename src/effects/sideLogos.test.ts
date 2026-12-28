import { describe, expect, it } from 'vitest'
import { sideLogos } from './sideLogos'

describe('sideLogos', () => {
  it('alterna os lados e ignora repetidos, sem logo e competências pessoais', () => {
    expect(sideLogos(['Java', 'Java', 'Liderança', 'Inexistente', 'React', 'Python'])).toEqual([['Java', 'Python'], ['React']])
  })
  it('limita a seis por lado', () => {
    const names = ['Java', 'C', 'JavaScript', 'TypeScript', 'Python', 'Dart', 'HTML', 'CSS', 'React', 'Flutter', 'Unity', 'Godot', 'Git', 'Docker']
    expect(sideLogos(names).map((s) => s.length)).toEqual([6, 6])
  })
})
