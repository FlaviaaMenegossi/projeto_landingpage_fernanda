import { KeyboardEvent, useRef, useState } from 'react'
import Icon from '../Icon'
import Reveal from '../Reveal'
import * as S from './styles'

const etapas = [
  {
    titulo: 'Presença',
    texto:
      'Frequência, conversas próximas e acompanhamento constante. Resultados consistentes são construídos muito antes do fechamento.',
    altura: 28
  },
  {
    titulo: 'Leitura',
    texto:
      'Entender a realidade de cada clínica e enxergar onde está o maior potencial, muitas vezes além do óbvio.',
    altura: 50
  },
  {
    titulo: 'Conexão',
    texto:
      'Aproximar as pessoas certas: especialistas, gestores e equipes, em mentorias e treinamentos que fazem sentido.',
    altura: 74
  },
  {
    titulo: 'Execução',
    texto:
      'Ações que a equipe consegue aplicar na rotina, com acompanhamento de performance e ajuste de rota.',
    altura: 100
  }
]

const Metodo = () => {
  const [ativo, setAtivo] = useState(0)
  const abas = useRef<(HTMLButtonElement | null)[]>([])

  // Setas, Home e End trocam de aba (padrão de acessibilidade para tabs)
  const aoTeclar = (e: KeyboardEvent, i: number) => {
    const n = etapas.length
    const teclas: Record<string, number> = {
      ArrowDown: (i + 1) % n,
      ArrowRight: (i + 1) % n,
      ArrowUp: (i - 1 + n) % n,
      ArrowLeft: (i - 1 + n) % n,
      Home: 0,
      End: n - 1
    }
    if (!(e.key in teclas)) return
    e.preventDefault()
    setAtivo(teclas[e.key])
    abas.current[teclas[e.key]]?.focus()
  }

  const etapa = etapas[ativo]

  return (
    <S.Section id="metodo">
      <S.Grid className="container">
        <div>
          <Reveal direction="rise">
            <S.Title>
              Relacionamento que vira <em>estratégia</em>
            </S.Title>
          </Reveal>
          <Reveal delay={150}>
            <S.Lead>
              Quatro movimentos que se repetem em cada conta que acompanho. Um
              sustenta o próximo.
            </S.Lead>
          </Reveal>
          <S.TabList role="tablist" aria-label="Como eu trabalho">
            {etapas.map((item, i) => (
              <S.Tab
                key={item.titulo}
                ref={(el: HTMLButtonElement | null) => (abas.current[i] = el)}
                role="tab"
                id={`aba-${i}`}
                aria-controls="painel-metodo"
                aria-selected={ativo === i}
                tabIndex={ativo === i ? 0 : -1}
                onClick={() => setAtivo(i)}
                onKeyDown={(e: KeyboardEvent) => aoTeclar(e, i)}
              >
                <span className="numero">0{i + 1}</span>
                <span className="nome">{item.titulo}</span>
                <Icon name="arrow" />
              </S.Tab>
            ))}
          </S.TabList>
        </div>

        <Reveal direction="scale">
          <S.Card>
            <S.Bars aria-hidden="true">
              {etapas.map((item, i) => (
                <S.Bar
                  key={item.titulo}
                  estado={
                    i < ativo ? 'feita' : i === ativo ? 'atual' : 'futura'
                  }
                  style={{ height: '100%' }}
                >
                  <i style={{ height: `${item.altura}%` }} />
                  <span>{item.titulo}</span>
                </S.Bar>
              ))}
            </S.Bars>
            <S.Panel
              key={ativo}
              role="tabpanel"
              id="painel-metodo"
              aria-labelledby={`aba-${ativo}`}
              tabIndex={0}
            >
              <h3>
                <em>{etapa.titulo}</em>
              </h3>
              <p>{etapa.texto}</p>
            </S.Panel>
          </S.Card>
        </Reveal>
      </S.Grid>
    </S.Section>
  )
}

export default Metodo
