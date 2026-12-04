import { useCallback, useEffect, useRef, useState } from 'react'
import { useAoRolar, useInView } from '../../hooks'
import { reduzMovimento } from '../../styles'
import { limitar } from '../../utils'
import Reveal from '../Reveal'
import * as S from './styles'

// Conferido com a experiência do LinkedIn dela
const etapas = [
  {
    periodo: '2011 — 2016',
    cargo: 'De Consultora a Supervisora',
    empresa: 'Uranet Projetos e Sistemas',
    texto:
      'Vendas e operação de telemarketing ativo para a Vivo. Melhor vendedora por 3 anos consecutivos.'
  },
  {
    periodo: '2016',
    cargo: 'Consultora de Atendimento',
    empresa: 'Espaçolaser',
    texto:
      'O começo na linha de frente: agenda, captação e relacionamento com clientes. Destaque do ano em 2017.'
  },
  {
    periodo: '2017 — 2020',
    cargo: 'Subgerente e Gerente',
    empresa: 'Espaçolaser',
    texto:
      'Gestão comercial e de equipe. Gerente que mais captou clientes em 2018 e destaque de atendimento (NPS).'
  },
  {
    periodo: '2021',
    cargo: 'Gerente de Vendas',
    empresa: 'Maislaser',
    texto:
      'Formação de equipes de alta performance, recrutamento, treinamento e prospecção de novos negócios.'
  },
  {
    periodo: '2021 — 2023',
    cargo: 'Gerente Regional',
    empresa: 'Estetic360 e Bodylaser',
    texto:
      'Liderança de unidades e metas. Uma unidade saltou de R$ 50 mil para R$ 120 mil em faturamento.'
  },
  {
    periodo: '2023 — hoje',
    cargo: 'Especialista em Negócios Aesthetic',
    empresa: 'Galderma · Contas Corporativas',
    texto:
      'Desenvolvimento comercial e estratégico de clínicas e franquias do mercado estético injetável.',
    atual: true
  }
]

const Trajetoria = () => {
  const [escadaRef, visivel] = useInView<HTMLDivElement>()
  const caminho = useRef<SVGPathElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const fim = useRef<SVGCircleElement>(null)
  const haloFim = useRef<SVGCircleElement>(null)
  const blocos = useRef<(HTMLDivElement | null)[]>([])
  const comprimento = useRef(0)
  const [completo, setCompleto] = useState(false)

  const atualizar = useCallback(() => {
    const escada = escadaRef.current
    if (!escada) return
    const r = escada.getBoundingClientRect()
    const vh = window.innerHeight
    const p = reduzMovimento()
      ? 1
      : limitar((vh * 0.78 - r.top) / (r.height * 0.85))
    escada.style.setProperty('--p', p.toFixed(4))
    if (comprimento.current && caminho.current) {
      caminho.current.style.strokeDashoffset = `${
        comprimento.current * (1 - p)
      }`
      setCompleto(p > 0.985)
    }
  }, [escadaRef])

  // Desenha a linha em degraus por cima dos blocos (só no desktop)
  const construir = useCallback(() => {
    const escada = escadaRef.current
    const path = caminho.current
    if (!escada || !path || !svg.current) return
    if (window.innerWidth <= 900) {
      comprimento.current = 0
      return
    }
    svg.current.setAttribute(
      'viewBox',
      `0 0 ${escada.offsetWidth} ${escada.offsetHeight}`
    )
    // Posições sem transform (os blocos começam achatados pela animação)
    const pts = blocos.current.map((b) => {
      let l = 0
      let t = 0
      let el: HTMLElement | null = b
      while (el && el !== escada) {
        l += el.offsetLeft
        t += el.offsetTop
        el = el.offsetParent as HTMLElement | null
      }
      return { l, t, r: l + (b?.offsetWidth ?? 0) }
    })
    let d = `M ${pts[0].l} ${pts[0].t} H ${pts[0].r}`
    for (let i = 1; i < pts.length; i++) {
      const meio = (pts[i - 1].r + pts[i].l) / 2
      d += ` H ${meio} V ${pts[i].t} H ${pts[i].r}`
    }
    path.setAttribute('d', d)
    const ultimo = pts[pts.length - 1]
    ;[fim.current, haloFim.current].forEach((c) => {
      c?.setAttribute('cx', String(ultimo.r))
      c?.setAttribute('cy', String(ultimo.t))
    })
    comprimento.current = path.getTotalLength()
    path.style.strokeDasharray = `${comprimento.current} ${comprimento.current}`
    atualizar()
  }, [escadaRef, atualizar])

  useEffect(() => {
    construir()
    let espera: ReturnType<typeof setTimeout>
    const aoRedimensionar = () => {
      clearTimeout(espera)
      espera = setTimeout(construir, 120)
    }
    window.addEventListener('resize', aoRedimensionar)
    window.addEventListener('load', construir)
    document.fonts?.ready.then(construir)
    return () => {
      clearTimeout(espera)
      window.removeEventListener('resize', aoRedimensionar)
      window.removeEventListener('load', construir)
    }
  }, [construir])

  useAoRolar(atualizar)

  return (
    <S.Section id="trajetoria">
      <div className="container">
        <S.Head>
          <Reveal direction="rise">
            <S.Title>
              Do atendimento à <em>estratégia</em>
            </S.Title>
          </Reveal>
          <Reveal delay={150}>
            <S.Lead>
              Cada etapa foi um degrau. Da linha de frente à visão estratégica
              de negócio, sempre com o cliente no centro.
            </S.Lead>
          </Reveal>
        </S.Head>

        <S.Stairs ref={escadaRef} isVisible={visivel}>
          <S.Path ref={svg} isDone={completo} aria-hidden="true">
            <path ref={caminho} d="" />
            <circle ref={haloFim} className="halo" r="9" cx="0" cy="0" />
            <circle ref={fim} className="fim" r="5" cx="0" cy="0" />
          </S.Path>
          <ol>
            {etapas.map((etapa, i) => (
              <S.Step key={etapa.cargo} index={i} isCurrent={!!etapa.atual}>
                <S.StepBody>
                  {etapa.atual && (
                    <S.Now>
                      <S.Live aria-hidden="true" />
                      Atual
                    </S.Now>
                  )}
                  <S.YearMobile aria-hidden="true">
                    {etapa.periodo}
                  </S.YearMobile>
                  <h3>{etapa.cargo}</h3>
                  <S.Company>{etapa.empresa}</S.Company>
                  <p>{etapa.texto}</p>
                </S.StepBody>
                <S.Block
                  ref={(el: HTMLDivElement | null) => (blocos.current[i] = el)}
                >
                  <span>{etapa.periodo}</span>
                </S.Block>
              </S.Step>
            ))}
          </ol>
        </S.Stairs>
        <S.Base aria-hidden="true" />
      </div>
    </S.Section>
  )
}

export default Trajetoria
