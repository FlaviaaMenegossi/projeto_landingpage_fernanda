import { PointerEvent, useRef } from 'react'
import foto from '../../assets/images/fernanda-perfil.png'
import { contatos, linkWhatsapp } from '../../utils'
import Button from '../Button'
import Icon, { IconName } from '../Icon'
import * as S from './styles'

const destaques: { icone: IconName; texto: string }[] = [
  { icone: 'sell', texto: 'Sell-in e sell-out' },
  { icone: 'target', texto: 'Estratégia comercial' },
  { icone: 'perf', texto: 'Alta performance' }
]

// Camadas que se movem com o mouse (profundidade em px)
const profundidades = [26, -10, 16]

const Hero = () => {
  const camadas = useRef<(HTMLDivElement | null)[]>([])

  const podeMover = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const mover = (e: PointerEvent<HTMLElement>) => {
    if (!podeMover()) return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    camadas.current.forEach((camada, i) => {
      if (!camada) return
      const k = profundidades[i]
      camada.style.transform = `translate3d(${(nx * k).toFixed(2)}px, ${(
        ny * k
      ).toFixed(2)}px, 0)`
    })
  }

  const soltar = () =>
    camadas.current.forEach((camada) => {
      if (camada) camada.style.transform = ''
    })

  return (
    <S.Section id="topo" onPointerMove={mover} onPointerLeave={soltar}>
      <div className="container">
        <S.Grid>
          <div>
            <S.Title>
              <S.Line>
                <span>Relacionamento,</span>
              </S.Line>
              <S.Line delay={0.12}>
                <span>estratégia e</span>
              </S.Line>
              <S.Line delay={0.24}>
                <span>
                  <em>resultado.</em>
                </span>
              </S.Line>
            </S.Title>

            <S.Intro delay={0.45}>
              Sou a <strong>Fernanda Menegossi</strong>. Há 16 anos construo
              resultados na área comercial e hoje desenvolvo clínicas e
              franquias do mercado estético injetável com visão de negócio,
              execução e relacionamento consultivo.
            </S.Intro>

            <S.Actions delay={0.6}>
              <Button
                to="/#apresentacao"
                title="Conheça minha história"
                icon="arrow"
              >
                Conheça minha história
              </Button>
              <Button to="/#contato" title="Vamos conversar" variant="outline">
                Vamos conversar
              </Button>
            </S.Actions>

            <S.Quick delay={0.75}>
              <a
                href={contatos.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="instagram" />
                {contatos.instagramUsuario}
              </a>
              <a
                href={contatos.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="linkedin" />
                LinkedIn
              </a>
              <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" />
                WhatsApp
              </a>
            </S.Quick>
          </div>

          <S.Visual>
            <S.Layer
              ref={(el: HTMLDivElement | null) => (camadas.current[0] = el)}
            >
              <S.Chart viewBox="0 0 560 560" aria-hidden="true">
                <defs>
                  <linearGradient id="hcFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#C59B62" stopOpacity=".28" />
                    <stop offset="1" stopColor="#C59B62" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g className="grade">
                  {[110, 210, 310, 410].map((y) => (
                    <line key={y} x1="0" y1={y} x2="560" y2={y} />
                  ))}
                  <line className="base" x1="0" y1="510" x2="560" y2="510" />
                </g>
                {[
                  { x: 404, y: 380, h: 130, d: 0.5 },
                  { x: 442, y: 320, h: 190, d: 0.62 },
                  { x: 480, y: 250, h: 260, d: 0.74 },
                  { x: 518, y: 170, h: 340, d: 0.86 }
                ].map((b) => (
                  <rect
                    key={b.x}
                    className="barra"
                    x={b.x}
                    y={b.y}
                    width="26"
                    height={b.h}
                    rx="3"
                    style={{ animationDelay: `${b.d}s` }}
                  />
                ))}
                <path
                  className="area"
                  d="M24 470 L96 430 L156 452 L222 372 L290 392 L352 300 L420 318 L482 196 L540 92 L540 510 L24 510 Z"
                  fill="url(#hcFill)"
                />
                <path
                  className="linha"
                  pathLength={1}
                  d="M24 470 L96 430 L156 452 L222 372 L290 392 L352 300 L420 318 L482 196 L540 92"
                />
                <path
                  className="seta"
                  pathLength={1}
                  d="M520.6 106.3 L540 92 L538 116"
                />
                {[
                  { cx: 24, cy: 470, d: 0.4 },
                  { cx: 96, cy: 430, d: 0.6 },
                  { cx: 420, cy: 318, d: 1.7 },
                  { cx: 482, cy: 196, d: 1.95 }
                ].map((p) => (
                  <circle
                    key={p.cx}
                    className="ponto"
                    cx={p.cx}
                    cy={p.cy}
                    r="5"
                    style={{ animationDelay: `${p.d}s` }}
                  />
                ))}
              </S.Chart>
            </S.Layer>

            <S.Layer
              ref={(el: HTMLDivElement | null) => (camadas.current[1] = el)}
            >
              <S.PhotoWrap>
                <S.Ring />
                <S.Photo>
                  <img
                    src={foto}
                    alt="Fernanda Menegossi sorrindo, de blazer branco"
                    width={400}
                    height={401}
                  />
                </S.Photo>
              </S.PhotoWrap>
            </S.Layer>

            <S.Layer
              ref={(el: HTMLDivElement | null) => (camadas.current[2] = el)}
              style={{ pointerEvents: 'none' }}
            >
              <S.Tag posicao="topo">
                <S.Live aria-hidden="true" />
                <div>
                  <strong>Especialista em Negócios Aesthetic</strong>
                  <small>Galderma · desde 2023</small>
                </div>
              </S.Tag>
              <S.Tag posicao="base">
                <Icon name="perf" />
                <div>
                  <strong>16 anos</strong>
                  <small>na área comercial</small>
                </div>
              </S.Tag>
            </S.Layer>
          </S.Visual>
        </S.Grid>

        <S.Banner delay={0.9}>
          <S.Tagline>
            Relacionamento
            <i aria-hidden="true" />
            Estratégia
            <i aria-hidden="true" />
            Resultado
          </S.Tagline>
          <S.BannerItems>
            {destaques.map((item) => (
              <li key={item.texto}>
                <S.BadgeIcon>
                  <Icon name={item.icone} />
                </S.BadgeIcon>
                {item.texto}
              </li>
            ))}
          </S.BannerItems>
        </S.Banner>
      </div>
    </S.Section>
  )
}

export default Hero
