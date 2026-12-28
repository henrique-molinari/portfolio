import { findTech } from '../lib/tech'
import { publicUrl } from '../sections/shared'
import { sideLogos } from './sideLogos'

/** Enfeite das laterais (só em telas largas, visual comercial): logos das tecnologias flutuando fora da coluna de conteúdo. */
export function SideDecor({ names }: { names: string[] }) {
  return (
    <div className="sides" aria-hidden="true">
      {sideLogos(names).map((side, i) => (
        <div key={i} className={i === 0 ? 'side left' : 'side right'}>
          {side.map((nome) => {
            const tech = findTech(nome)
            return (
              <span key={nome}>
                {tech?.path && <svg viewBox="0 0 24 24" focusable="false" style={{ fill: tech.dark ? 'var(--ico-dark)' : `#${tech.hex}` }}><path d={tech.path} /></svg>}
                {tech?.src && <img src={publicUrl(tech.src)} alt="" />}
              </span>
            )
          })}
        </div>
      ))}
    </div>
  )
}
