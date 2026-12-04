import styled from 'styled-components'
import {
  animacoes,
  breakpoints,
  cores,
  fontes,
  medidas,
  tituloSecao,
  transicao
} from '../../styles'

type Visivel = { isVisible: boolean }

const arco = '200px 200px 6px 6px'

export const Section = styled.section`
  padding-block: ${medidas.secao};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: clamp(48px, 8vw, 120px);
  align-items: center;

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`

export const PortraitCol = styled.div`
  position: relative;
  display: flex;
  justify-content: center;

  @media (max-width: ${breakpoints.desktop}) {
    width: 100%;
    max-width: 460px;
    margin-inline: auto;
  }
`

export const PortraitBg = styled.div`
  position: absolute;
  left: 0;
  right: 12%;
  top: 12%;
  bottom: -6%;
  border-radius: 6px;
  background: ${cores.nude};

  @media (max-width: ${breakpoints.mobile}) {
    right: 6%;
  }
`

export const Portrait = styled.figure`
  position: relative;
  width: min(100%, 370px);
  aspect-ratio: 496 / 875;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    transform: translate(16px, 16px);
    border: 1px solid ${cores.dourado};
    border-radius: ${arco};
    opacity: 0.7;
  }

  &:hover img {
    transform: scale(1.03);
  }

  @media (max-width: ${breakpoints.mobile}) {
    width: min(78%, 300px);
  }
`

// A foto "sobe" dentro do arco quando a seção aparece
export const PortraitImg = styled.div<Visivel>`
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: ${arco};
  background: ${cores.areia};
  clip-path: ${({ isVisible }) =>
    isVisible
      ? `inset(0 0 0 0 round ${arco})`
      : `inset(100% 0 0 0 round ${arco})`};
  transition: clip-path 1.6s ${transicao};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 22%;
    transition: transform 1.6s ${transicao};
  }
`

export const Badge = styled.div`
  position: absolute;
  right: -56px;
  bottom: 12%;
  display: grid;
  place-items: center;
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: ${cores.preto};
  color: ${cores.perola};
  box-shadow: 0 24px 50px -24px rgba(42, 35, 38, 0.6);

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    animation: ${animacoes.girar} 36s linear infinite;
  }

  text {
    fill: ${cores.douradoClaro};
    font-family: ${fontes.texto};
    font-size: 9.6px;
    font-weight: 600;
    letter-spacing: 0.06em;
  }

  b {
    font-family: ${fontes.titulo};
    font-weight: 400;
    font-size: 2.6rem;
    line-height: 1;
    color: ${cores.perola};
  }

  @media (max-width: ${breakpoints.largo}) {
    right: -30px;
    width: 132px;
    height: 132px;
  }

  @media (max-width: ${breakpoints.mobile}) {
    right: -8px;
    bottom: 8%;
    width: 116px;
    height: 116px;

    b {
      font-size: 2.1rem;
    }
  }
`

export const Text = styled.div`
  p {
    max-width: 58ch;
    color: ${cores.texto};
  }

  /* espaço entre os dois parágrafos (o 1º filho é o título) */
  > div:nth-child(3) {
    margin-top: 18px;
  }

  p strong {
    font-weight: 600;
    color: ${cores.preto};
  }
`

export const Title = styled.h2`
  ${tituloSecao}
  margin-bottom: 28px;
`

export const Pillars = styled.ol<Visivel>`
  margin-top: 44px;

  li::before {
    transform: scaleX(${({ isVisible }) => (isVisible ? 1 : 0)});
  }

  li > * {
    opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
    transform: ${({ isVisible }) => (isVisible ? 'none' : 'translateX(-14px)')};
  }
`

export const Pillar = styled.li<{ delay: number }>`
  position: relative;
  display: grid;
  grid-template-columns: 64px 1fr;
  gap: 4px 18px;
  padding: 22px 0;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 1px;
    background: ${cores.linha};
    transform-origin: left;
    transition: transform 1.2s ${transicao};
    transition-delay: ${({ delay }) => delay}ms;
  }

  > * {
    transition: opacity 0.9s ${transicao}, transform 0.9s ${transicao};
    transition-delay: ${({ delay }) => delay + 180}ms;
  }

  h3 {
    font-size: 1.08rem;
    font-weight: 700;
    letter-spacing: 0.005em;
    color: ${cores.preto};
  }

  p {
    margin: 0;
    font-size: 0.98rem;
  }
`

export const Num = styled.span`
  grid-row: span 2;
  font-family: ${fontes.titulo};
  font-style: italic;
  font-size: 1.7rem;
  line-height: 1.1;
  color: ${cores.douradoEscuro};
`

export const Signature = styled.div<Visivel>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
  margin-top: 36px;

  path {
    stroke-dashoffset: ${({ isVisible }) => (isVisible ? 0 : 1)};
  }
`

export const SigName = styled.p`
  position: relative;
  font-family: ${fontes.titulo};
  font-style: italic;
  font-size: clamp(1.8rem, 2.6vw, 2.2rem);
  line-height: 1.1;

  && {
    color: ${cores.preto};
  }

  svg {
    position: absolute;
    left: 0;
    bottom: -14px;
    width: 100%;
    height: 18px;
    overflow: visible;
  }

  path {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-dasharray: 1;
    transition: stroke-dashoffset 1.6s ${transicao} 0.3s;
  }
`

export const SigRole = styled.p`
  padding-left: 20px;
  border-left: 1px solid ${cores.linha};
  font-size: 0.9rem;
  line-height: 1.4;
`
