import styled from 'styled-components'
import { cores, fontes, transicao } from '../../styles'

export const Section = styled.section`
  padding-block: clamp(96px, 13vw, 180px);
  overflow: hidden;
  background: ${cores.preto};
  color: ${cores.perola};
`

export const BgLine = styled.svg`
  position: absolute;
  inset: auto 0 0 0;
  width: 100%;
  height: 70%;
  opacity: 0.5;
  pointer-events: none;

  path {
    fill: none;
    stroke: rgba(228, 203, 162, 0.35);
    stroke-width: 1.5;
  }
`

export const Quote = styled.blockquote`
  position: relative;
  max-width: 1060px;
`

export const Mark = styled.svg`
  width: 56px;
  height: 42px;
  margin-bottom: 30px;
  color: ${cores.dourado};
`

export const Word = styled.span<{ destaque: boolean }>`
  display: inline-block;
  font-style: ${({ destaque }) => (destaque ? 'normal' : 'italic')};
  color: ${({ destaque }) => (destaque ? cores.douradoClaro : 'inherit')};
  transition: opacity 0.9s ${transicao}, transform 1s ${transicao},
    filter 0.9s ${transicao};
`

export const Text = styled.p<{ isVisible: boolean }>`
  font-family: ${fontes.titulo};
  font-style: italic;
  font-weight: 400;
  font-size: clamp(2rem, 5.2vw, 4.4rem);
  line-height: 1.14;
  letter-spacing: -0.012em;

  ${Word} {
    opacity: ${({ isVisible }) => (isVisible ? 1 : 0.1)};
    transform: ${({ isVisible }) =>
      isVisible ? 'none' : 'translateY(0.22em)'};
    filter: ${({ isVisible }) => (isVisible ? 'none' : 'blur(5px)')};
  }
`

export const Author = styled.cite`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-top: 36px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: ${cores.douradoClaro};

  &::before {
    content: '';
    width: 48px;
    height: 1px;
    background: ${cores.dourado};
  }
`
