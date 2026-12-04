import styled, { css } from 'styled-components'
import { animacoes, breakpoints, cores, fontes, transicao } from '../../styles'

type Atraso = { delay?: number }

// Elementos que surgem na abertura da página
const surgir = css<Atraso>`
  opacity: 0;
  animation: ${animacoes.fadeUp} 1s ${transicao} forwards;
  animation-delay: ${({ delay = 0 }) => delay}s;
`

export const Section = styled.section`
  padding-top: clamp(112px, 15vh, 156px);
  padding-bottom: clamp(40px, 6vw, 72px);
  overflow: hidden;
  background: radial-gradient(
      60% 55% at 78% 40%,
      rgba(242, 231, 223, 0.95),
      rgba(250, 246, 241, 0) 70%
    ),
    ${cores.perola};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: clamp(32px, 5vw, 80px);
  align-items: center;

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`

export const Title = styled.h1`
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: clamp(2.7rem, 6.2vw, 5.6rem);
  line-height: 1.02;
  letter-spacing: -0.02em;
  color: ${cores.preto};

  em {
    font-style: italic;
    color: ${cores.douradoEscuro};
  }
`

// Cada linha do título sobe de trás de uma máscara
export const Line = styled.span<Atraso>`
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em;
  margin-bottom: -0.08em;

  > span {
    display: inline-block;
    transform: translateY(108%);
    animation: ${animacoes.linhaSobe} 1.1s ${transicao} forwards;
    animation-delay: ${({ delay = 0 }) => delay}s;
  }
`

export const Intro = styled.p<Atraso>`
  ${surgir}
  margin-top: 28px;
  max-width: 52ch;
  font-size: clamp(1.05rem, 1.35vw, 1.18rem);
  color: ${cores.texto};

  strong {
    font-weight: 600;
    color: ${cores.preto};
  }
`

export const Actions = styled.div<Atraso>`
  ${surgir}
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;

  @media (max-width: ${breakpoints.mobile}) {
    > span {
      flex: 1 1 100%;
    }

    a {
      width: 100%;
    }
  }
`

export const Quick = styled.div<Atraso>`
  ${surgir}
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  max-width: 520px;
  margin-top: 34px;
  padding-top: 22px;
  border-top: 1px solid ${cores.linha};

  a {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 6px 0;
    font-size: 0.92rem;
    font-weight: 500;
    text-decoration: none;
    color: ${cores.preto};
    transition: color 0.3s;

    svg {
      color: ${cores.douradoEscuro};
      transition: transform 0.45s ${transicao};
    }

    &:hover {
      color: ${cores.douradoEscuro};

      svg {
        transform: translateY(-2px);
      }
    }
  }
`

export const Visual = styled.div`
  position: relative;
  justify-self: end;
  width: 100%;
  max-width: 560px;
  aspect-ratio: 1 / 1;

  @media (max-width: ${breakpoints.desktop}) {
    order: -1;
    justify-self: center;
    max-width: 440px;
  }

  @media (max-width: ${breakpoints.mobile}) {
    max-width: 340px;
  }
`

export const Layer = styled.div`
  position: absolute;
  inset: 0;
  transition: transform 0.9s ${transicao};
  will-change: transform;
`

export const Chart = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;

  .grade line {
    stroke: ${cores.areia};
    stroke-width: 1;
  }

  .grade .base {
    stroke: ${cores.dourado};
    opacity: 0.6;
  }

  .barra {
    fill: ${cores.areia};
    opacity: 0.55;
    transform: scaleY(0);
    transform-box: fill-box;
    transform-origin: bottom;
    animation: ${animacoes.barra} 1.2s ${transicao} forwards;
  }

  .area {
    opacity: 0;
    animation: ${animacoes.fadeIn} 1.6s ${transicao} 1.4s forwards;
  }

  .linha,
  .seta {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
  }

  .linha {
    animation: ${animacoes.desenhar} 2.2s ${transicao} 0.35s forwards;
  }

  .seta {
    animation: ${animacoes.desenhar} 0.6s ${transicao} 2.3s forwards;
  }

  .ponto {
    fill: ${cores.perola};
    stroke: ${cores.dourado};
    stroke-width: 2;
    transform: scale(0);
    transform-box: fill-box;
    transform-origin: center;
    animation: ${animacoes.pop} 0.6s ${transicao} forwards;
  }
`

export const PhotoWrap = styled.div`
  position: absolute;
  left: 12%;
  top: 20%;
  width: 56%;
  aspect-ratio: 1 / 1;
`

export const Ring = styled.div`
  position: absolute;
  inset: -22px;
  border-radius: 50%;
  border: 1px solid ${cores.douradoClaro};
  opacity: 0;
  transform: rotate(-90deg);
  animation: ${animacoes.anel} 1.6s ${transicao} 0.6s forwards;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: -5px;
    width: 10px;
    height: 10px;
    margin-top: -5px;
    border-radius: 50%;
    background: ${cores.dourado};
    box-shadow: 0 0 0 5px rgba(197, 155, 98, 0.18);
  }

  @media (max-width: ${breakpoints.mobile}) {
    inset: -14px;
  }
`

export const Photo = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: 50%;
  background: ${cores.areia};
  box-shadow: 0 40px 80px -40px rgba(42, 35, 38, 0.45),
    0 0 0 8px ${cores.perola};
  clip-path: circle(0% at 50% 50%);
  animation: ${animacoes.iris} 1.4s ${transicao} 0.2s forwards;

  img {
    position: absolute;
    left: -8%;
    top: -8%;
    width: 116%;
    height: 116%;
    max-width: none;
    object-fit: cover;
  }
`

export const Tag = styled.div<{ posicao: 'topo' | 'base' }>`
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  border-radius: 14px;
  border: 1px solid rgba(197, 155, 98, 0.35);
  background: rgba(255, 253, 250, 0.92);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 18px 40px -22px rgba(42, 35, 38, 0.35);
  font-size: 0.82rem;
  line-height: 1.35;
  opacity: 0;
  animation: ${animacoes.etiqueta} 0.9s ${transicao} forwards;
  animation-delay: ${({ posicao }) => (posicao === 'topo' ? 1.1 : 1.35)}s;

  ${({ posicao }) =>
    posicao === 'topo' ? 'right: -2%; top: 6%;' : 'left: -4%; bottom: 5%;'}

  strong {
    display: block;
    font-size: 0.88rem;
    font-weight: 700;
  }

  small {
    font-size: 0.78rem;
    color: ${cores.texto};
  }

  svg {
    color: ${cores.douradoEscuro};
  }

  @media (max-width: ${breakpoints.mobile}) {
    padding: 9px 12px;
    ${({ posicao }) =>
      posicao === 'topo' ? 'right: -4%; top: 2%;' : 'left: -4%; bottom: 2%;'}

    strong {
      font-size: 0.8rem;
    }

    small {
      font-size: 0.72rem;
    }
  }
`

export const Live = styled.span`
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${cores.sucesso};
  animation: ${animacoes.aoVivo} 2.4s ${transicao} infinite;
`

export const Banner = styled.div<Atraso>`
  ${surgir}
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px 40px;
  margin-top: clamp(48px, 7vw, 88px);
  padding-top: 26px;
  border-top: 1px solid ${cores.linha};

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;
    align-items: flex-start;
  }
`

export const Tagline = styled.p`
  font-family: ${fontes.titulo};
  font-style: italic;
  font-size: clamp(1.15rem, 1.6vw, 1.4rem);
  color: ${cores.preto};

  i {
    display: inline-block;
    width: 5px;
    height: 5px;
    margin: 0 0.6em;
    border-radius: 50%;
    background: ${cores.dourado};
    vertical-align: middle;
  }
`

export const BannerItems = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: clamp(18px, 3vw, 44px);

  li {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 0.92rem;
    font-weight: 600;
  }

  @media (max-width: ${breakpoints.mobile}) {
    flex-direction: column;
    gap: 12px;
  }
`

export const BadgeIcon = styled.span`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid ${cores.douradoClaro};
  background: ${cores.branco};
  color: ${cores.douradoEscuro};
`
