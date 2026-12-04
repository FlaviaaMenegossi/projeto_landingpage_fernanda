import styled from 'styled-components'
import { animacoes, cores, fontes, transicao } from '../../styles'

type Variant = { variant: 'light' | 'dark' }

export const Container = styled.div<Variant>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 48px 24px;
  animation: ${animacoes.fadeUp} 0.8s ${transicao} both;
`

export const Circle = styled.div`
  width: 84px;
  height: 84px;
  margin-bottom: 28px;
  color: ${cores.douradoEscuro};

  svg {
    width: 100%;
    height: 100%;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  circle {
    stroke: ${cores.douradoClaro};
    stroke-width: 1.5;
    stroke-dasharray: 151;
    stroke-dashoffset: 151;
    animation: ${animacoes.desenhar} 0.9s ${transicao} forwards;
  }

  path {
    stroke-dasharray: 40;
    stroke-dashoffset: 40;
    animation: ${animacoes.desenhar} 0.6s ${transicao} 0.7s forwards;
  }
`

export const Title = styled.h3<Variant>`
  font-family: ${fontes.titulo};
  font-size: 2rem;
  font-weight: 400;
  color: ${({ variant }) => (variant === 'dark' ? cores.perola : cores.preto)};
`

export const Description = styled.p<Variant>`
  max-width: 420px;
  margin: 14px 0 28px;
  line-height: 1.7;
  color: ${({ variant }) =>
    variant === 'dark' ? `${cores.perola}cc` : cores.texto};
`
