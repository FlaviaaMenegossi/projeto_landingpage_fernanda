import styled from 'styled-components'
import {
  breakpoints,
  cores,
  fontes,
  medidas,
  textoApoio,
  tituloSecao,
  transicao
} from '../../styles'

type Ligado = { isOn: boolean }

export const Section = styled.section`
  padding-block: ${medidas.secao};
  overflow: hidden;
  background: ${cores.nude};
`

export const Head = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 24px 64px;
  align-items: end;
  margin-bottom: clamp(40px, 6vw, 72px);

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`

export const Title = styled.h2`
  ${tituloSecao}
`

export const Lead = styled.p`
  ${textoApoio}
`

export const Chart = styled.div`
  position: relative;
  aspect-ratio: 1000 / 490;
  margin-inline: auto;

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }

  .grade line {
    stroke: rgba(122, 92, 48, 0.16);
    stroke-width: 1;
    stroke-dasharray: 3 6;
  }

  .eixo {
    stroke: rgba(42, 35, 38, 0.35);
    stroke-width: 1;
  }

  .fantasma {
    fill: none;
    stroke: rgba(197, 155, 98, 0.25);
    stroke-width: 1.5;
    stroke-dasharray: 2 7;
    stroke-linecap: round;
  }

  .linha {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 3;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .cabeca,
  .halo-cabeca {
    opacity: 0;
    transition: opacity 0.4s;
  }

  .cabeca {
    fill: ${cores.dourado};
  }

  .halo-cabeca {
    fill: rgba(197, 155, 98, 0.22);
  }
`

export const Drop = styled.line<Ligado>`
  stroke: ${cores.dourado};
  stroke-width: 1;
  stroke-dasharray: 3 5;
  opacity: ${({ isOn }) => (isOn ? 0.8 : 0)};
  transition: opacity 0.8s ${transicao};
`

export const Point = styled.g<Ligado>`
  > g {
    transform: scale(${({ isOn }) => (isOn ? 1 : 0)});
    transform-box: fill-box;
    transform-origin: center;
    transition: transform 0.8s ${transicao};
  }

  .halo {
    fill: rgba(197, 155, 98, 0.2);
  }

  .ponto {
    fill: ${cores.branco};
    stroke: ${cores.douradoEscuro};
    stroke-width: 2.5;
  }
`

export const Label = styled.span<Ligado & { isPeak: boolean }>`
  position: absolute;
  font-family: ${fontes.titulo};
  font-size: clamp(1.7rem, 3.4vw, 3.1rem);
  font-style: ${({ isPeak }) => (isPeak ? 'italic' : 'normal')};
  line-height: 1;
  white-space: nowrap;
  color: ${({ isPeak }) => (isPeak ? cores.douradoEscuro : cores.preto)};
  opacity: ${({ isOn }) => (isOn ? 1 : 0)};
  transform: translate(-78%, calc(-100% - ${({ isOn }) => (isOn ? 26 : 20)}px));
  transition: opacity 0.8s ${transicao}, transform 0.9s ${transicao};

  @media (max-width: ${breakpoints.tablet}) {
    display: none;
  }
`

export const Cols = styled.ol`
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr 1fr;
    gap: 28px 18px;
    margin-top: 22px;
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const Col = styled.li<Ligado>`
  position: relative;
  padding: 28px clamp(10px, 1.6vw, 26px) 0;
  opacity: ${({ isOn }) => (isOn ? 1 : 0.35)};
  transition: opacity 0.9s ${transicao};

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    top: -1px;
    width: 9px;
    height: 9px;
    margin-left: -4.5px;
    border-radius: 50%;
    background: ${cores.dourado};
    transform: translateY(-50%);
  }

  h3 {
    margin-bottom: 6px;
    font-size: 1.02rem;
    font-weight: 700;
  }

  p {
    font-size: 0.95rem;
    line-height: 1.55;
    color: ${cores.texto};
  }

  @media (max-width: ${breakpoints.tablet}) {
    padding: 0 0 0 16px;
    border-left: 1px solid ${cores.douradoClaro};

    &::before {
      display: none;
    }
  }
`

// Valor só aparece nas colunas quando o rótulo do gráfico some (celular)
export const ColValue = styled.p`
  display: none;

  && {
    margin-bottom: 6px;
    font-family: ${fontes.titulo};
    font-size: 2.3rem;
    line-height: 1;
    color: ${cores.preto};
  }

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`

export const Caption = styled.p`
  margin-top: 18px;
  font-size: 0.82rem;
  color: ${cores.texto};
`

export const Note = styled.div`
  display: flex;
  align-items: center;
  gap: 22px;
  margin-top: clamp(44px, 6vw, 72px);
  padding: 22px 28px;
  border-radius: 18px;
  background: ${cores.preto};
  color: ${cores.perola};

  p {
    font-size: 1.02rem;
    line-height: 1.55;
    color: #ede4da;
  }

  strong {
    font-weight: 600;
    color: ${cores.douradoClaro};
  }

  @media (max-width: ${breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
    padding: 22px;
  }
`

export const NoteIcon = styled.span`
  flex: none;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid rgba(228, 203, 162, 0.5);
  color: ${cores.douradoClaro};
`
