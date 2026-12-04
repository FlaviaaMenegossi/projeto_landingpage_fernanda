import { useEffect, useRef, useState } from 'react'
import { useAoRolar } from '../../hooks'
import { reduzMovimento } from '../../styles'
import { limitar } from '../../utils'
import Icon from '../Icon'
import Reveal from '../Reveal'
import * as S from './styles'

type Resultado = {
  valor: number
  casas?: number
  prefixo?: string
  sufixo: string
  titulo: string
  texto: string
  // Ponto na curva (coordenadas do SVG 1000 x 490)
  x: number
  y: number
}

const resultados: Resultado[] = [
  {
    valor: 16,
    sufixo: ' anos',
    titulo: 'de experiência',
    texto: 'Trajetória estratégica construída na área comercial.',
    x: 125,
    y: 410
  },
  {
    valor: 153,
    sufixo: '%',
    titulo: 'de faturamento',
    texto: 'Média alcançada em duas unidades sob minha gestão.',
    x: 375,
    y: 320
  },
  {
    valor: 3.8,
    casas: 1,
    sufixo: 'x',
    titulo: 'a meta de vendas',
    texto:
      'Cerca de R$ 190 mil entregues diante de uma meta de R$ 50 mil, como gerente regional.',
    x: 625,
    y: 225
  },
  {
    valor: 600,
    prefixo: '+',
    sufixo: '%',
    titulo: 'de crescimento',
    texto:
      'Em uma clínica parceira que partiu de uma operação praticamente zerada.',
    x: 875,
    y: 110
  }
]

const CURVA =
  'M0 460 C 50 455, 90 420, 125 410 C 190 392, 230 380, 265 362 C 300 345, 330 350, 375 320 C 430 286, 470 295, 520 265 C 570 236, 590 245, 625 225 C 690 190, 720 200, 770 160 C 810 130, 840 125, 875 110 C 920 92, 960 85, 1000 78'

const formatar = (r: Resultado, v: number) =>
  (r.prefixo ?? '') + v.toFixed(r.casas ?? 0).replace('.', ',') + r.sufixo

// Número que conta de 0 até o valor quando "ativo" vira true
const Contador = ({
  resultado,
  ativo
}: {
  resultado: Resultado
  ativo: boolean
}) => {
  const [valor, setValor] = useState(0)

  useEffect(() => {
    if (!ativo) return
    if (reduzMovimento()) {
      setValor(resultado.valor)
      return
    }
    let frame = 0
    const inicio = performance.now()
    const passo = (t: number) => {
      const k = limitar((t - inicio) / 1500)
      setValor(resultado.valor * (1 - Math.pow(1 - k, 4)))
      if (k < 1) frame = requestAnimationFrame(passo)
    }
    frame = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(frame)
  }, [ativo, resultado.valor])

  return <>{formatar(resultado, valor)}</>
}

const Resultados = () => {
  const grafico = useRef<HTMLDivElement>(null)
  const linha = useRef<SVGPathElement>(null)
  const recorte = useRef<SVGRectElement>(null)
  const cabeca = useRef<SVGCircleElement>(null)
  const halo = useRef<SVGCircleElement>(null)
  const medidas = useRef({ total: 0, paradas: [] as number[], maximo: -1 })
  const [ativos, setAtivos] = useState(() => resultados.map(() => false))

  // Mede a curva e o comprimento até cada ponto de resultado
  useEffect(() => {
    const path = linha.current
    if (!path) return
    const total = path.getTotalLength()
    const ateX = (px: number) => {
      let lo = 0
      let hi = total
      for (let k = 0; k < 28; k++) {
        const m = (lo + hi) / 2
        if (path.getPointAtLength(m).x < px) lo = m
        else hi = m
      }
      return hi
    }
    medidas.current = {
      total,
      paradas: resultados.map((r) => ateX(r.x)),
      maximo: -1
    }
    path.style.strokeDasharray = `${total} ${total}`
    path.style.strokeDashoffset = `${total}`
  }, [])

  // A curva cresce conforme a rolagem (e nunca volta)
  useAoRolar(() => {
    const el = grafico.current
    const path = linha.current
    const m = medidas.current
    if (!el || !path || !m.total) return
    const r = el.getBoundingClientRect()
    const vh = window.innerHeight
    const p = reduzMovimento()
      ? 1
      : limitar((vh * 0.88 - r.top) / (r.height * 0.85 + vh * 0.28))
    if (p <= m.maximo) return
    m.maximo = p

    const L = m.total * p
    path.style.strokeDashoffset = `${m.total - L}`
    const pt = path.getPointAtLength(L)
    recorte.current?.setAttribute('width', String(pt.x))
    ;[cabeca.current, halo.current].forEach((c) => {
      if (!c) return
      c.setAttribute('cx', String(pt.x))
      c.setAttribute('cy', String(pt.y))
      c.style.opacity = p > 0.005 && p < 0.995 ? '1' : '0'
    })

    const alcancados = m.paradas.map((s) => L >= s - 0.5)
    setAtivos((atual) =>
      alcancados.some((a, i) => a && !atual[i])
        ? atual.map((a, i) => a || alcancados[i])
        : atual
    )
  })

  return (
    <S.Section id="resultados">
      <div className="container">
        <S.Head>
          <Reveal direction="rise">
            <S.Title>
              A venda é consequência da <em>construção.</em>
            </S.Title>
          </Reveal>
          <Reveal delay={150}>
            <S.Lead>
              Resultados não aparecem do nada: são construídos com presença,
              leitura do negócio e execução. Role a página e acompanhe a curva.
            </S.Lead>
          </Reveal>
        </S.Head>

        <S.Chart ref={grafico}>
          <svg viewBox="0 0 1000 490" aria-hidden="true">
            <defs>
              <linearGradient id="rFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#C59B62" stopOpacity=".32" />
                <stop offset="1" stopColor="#C59B62" stopOpacity="0" />
              </linearGradient>
              <clipPath id="rClip">
                <rect ref={recorte} x="0" y="0" width="0" height="490" />
              </clipPath>
            </defs>
            <g className="grade">
              {[90, 185, 280, 375].map((y) => (
                <line key={y} x1="0" y1={y} x2="1000" y2={y} />
              ))}
            </g>
            <line className="eixo" x1="0" y1="470" x2="1000" y2="470" />
            <path className="fantasma" d={CURVA} />
            <path
              d={`${CURVA} L1000 470 L0 470 Z`}
              fill="url(#rFill)"
              clipPath="url(#rClip)"
            />
            {resultados.map((r, i) => (
              <S.Drop
                key={r.x}
                isOn={ativos[i]}
                x1={r.x}
                y1={r.y + 10}
                x2={r.x}
                y2="470"
              />
            ))}
            <path ref={linha} className="linha" d={CURVA} />
            <circle ref={halo} className="halo-cabeca" r="16" cx="0" cy="460" />
            <circle ref={cabeca} className="cabeca" r="5" cx="0" cy="460" />
            {resultados.map((r, i) => (
              <S.Point
                key={r.x}
                isOn={ativos[i]}
                transform={`translate(${r.x} ${r.y})`}
              >
                <g>
                  <circle className="halo" r={i === 3 ? 24 : 20} />
                  <circle className="ponto" r={i === 3 ? 8 : 7} />
                </g>
              </S.Point>
            ))}
          </svg>
          {resultados.map((r, i) => (
            <S.Label
              key={r.x}
              isOn={ativos[i]}
              isPeak={i === resultados.length - 1}
              style={{
                left: `${(r.x / 1000) * 100}%`,
                top: `${(r.y / 490) * 100}%`
              }}
            >
              <Contador resultado={r} ativo={ativos[i]} />
            </S.Label>
          ))}
        </S.Chart>

        <S.Cols>
          {resultados.map((r, i) => (
            <S.Col key={r.x} isOn={ativos[i]}>
              <S.ColValue>
                <Contador resultado={r} ativo={ativos[i]} />
              </S.ColValue>
              <h3>{r.titulo}</h3>
              <p>{r.texto}</p>
            </S.Col>
          ))}
        </S.Cols>
        <S.Caption>
          Curva ilustrativa: cada ponto marca um resultado real da trajetória,
          em sua própria escala.
        </S.Caption>

        <Reveal direction="scale">
          <S.Note>
            <S.NoteIcon>
              <Icon name="calendar" />
            </S.NoteIcon>
            <p>
              Em 2026: <strong>5 mentorias</strong> e{' '}
              <strong>2 visitas técnicas</strong> com clínicas de diferentes
              bandeiras, perfis e momentos de negócio.
            </p>
          </S.Note>
        </Reveal>
      </div>
    </S.Section>
  )
}

export default Resultados
