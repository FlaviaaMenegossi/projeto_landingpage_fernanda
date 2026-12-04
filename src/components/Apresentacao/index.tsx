import retrato from '../../assets/images/fernanda-escritorio.jpg'
import { useInView } from '../../hooks'
import Reveal from '../Reveal'
import * as S from './styles'

const pilares = [
  {
    titulo: 'Relacionamento',
    texto:
      'Frequência, escuta e acompanhamento próximo. A confiança vem antes da venda.'
  },
  {
    titulo: 'Estratégia',
    texto:
      'Leitura do negócio, sell-in e sell-out, protocolos e campanhas pensados para cada momento.'
  },
  {
    titulo: 'Resultado',
    texto:
      'Equipes preparadas, ticket médio maior e crescimento sustentável de cada conta.'
  }
]

const Apresentacao = () => {
  // Os observadores ficam em elementos sem recorte (clip-path)
  const [retratoRef, retratoVisivel] = useInView<HTMLElement>()
  const [pilaresRef, pilaresVisiveis] = useInView<HTMLOListElement>()
  const [assinaturaRef, assinaturaVisivel] = useInView<HTMLDivElement>()

  return (
    <S.Section id="apresentacao">
      <S.Grid className="container">
        <S.PortraitCol>
          <S.PortraitBg aria-hidden="true" />
          <S.Portrait ref={retratoRef}>
            <S.PortraitImg isVisible={retratoVisivel}>
              <img
                src={retrato}
                alt="Fernanda Menegossi de blazer preto em seu escritório"
                width={660}
                height={1350}
                loading="lazy"
              />
            </S.PortraitImg>
            <S.Badge
              role="img"
              aria-label="16 anos de experiência estratégica na área comercial"
            >
              <svg viewBox="0 0 150 150" aria-hidden="true">
                <defs>
                  <path
                    id="badgeCircle"
                    d="M75 75 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0"
                  />
                </defs>
                <text>
                  <textPath
                    href="#badgeCircle"
                    textLength={358}
                    lengthAdjust="spacing"
                  >
                    anos de experiência estratégica na área comercial ·
                  </textPath>
                </text>
              </svg>
              <b aria-hidden="true">16</b>
            </S.Badge>
          </S.Portrait>
        </S.PortraitCol>

        <S.Text>
          <Reveal direction="rise">
            <S.Title>
              Prazer, eu sou a <em>Fernanda.</em>
            </S.Title>
          </Reveal>
          <Reveal delay={120}>
            <p>
              Construí minha carreira na área comercial do mercado estético:
              comecei no atendimento, passei pela gestão de unidades e regionais
              e hoje sou <strong>Especialista em Negócios Aesthetic</strong>,
              desenvolvendo clínicas e franquias.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <p>
              Meu trabalho é baseado em relacionamento, presença na operação e
              desenvolvimento comercial consultivo. Busco entender a realidade
              de cada cliente, identificar oportunidades práticas de crescimento
              e transformar desafios comerciais em ações que a equipe consegue
              executar na rotina.
            </p>
          </Reveal>

          <S.Pillars ref={pilaresRef} isVisible={pilaresVisiveis}>
            {pilares.map((pilar, i) => (
              <S.Pillar key={pilar.titulo} delay={i * 160}>
                <S.Num>{String(i + 1).padStart(2, '0')}</S.Num>
                <h3>{pilar.titulo}</h3>
                <p>{pilar.texto}</p>
              </S.Pillar>
            ))}
          </S.Pillars>

          <S.Signature ref={assinaturaRef} isVisible={assinaturaVisivel}>
            <S.SigName>
              Fernanda Menegossi
              <svg
                viewBox="0 0 300 18"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  pathLength={1}
                  d="M2 12 C 60 4, 120 16, 180 9 S 260 4, 298 7"
                />
              </svg>
            </S.SigName>
            <S.SigRole>
              Especialista em Negócios Aesthetic
              <br />
              Galderma · Contas Corporativas
            </S.SigRole>
          </S.Signature>
        </S.Text>
      </S.Grid>
    </S.Section>
  )
}

export default Apresentacao
