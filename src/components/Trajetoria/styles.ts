import styled, { css } from 'styled-components'
import {
  animacoes,
  breakpoints,
  cores,
  fontes,
  medidas,
  textoApoio,
  tituloSecao,
  transicao
} from '../../styles'

export const Section = styled.section`
  padding-block: ${medidas.secao};
`

export const Head = styled.div`
  max-width: 720px;
  margin-bottom: clamp(48px, 6vw, 80px);
`

export const Title = styled.h2`
  ${tituloSecao}
`

export const Lead = styled.p`
  ${textoApoio}
  margin-top: 20px;
`

export const Block = styled.div`
  position: relative;
  padding: 14px 16px;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, ${cores.nude}, ${cores.areia});
  transform-origin: bottom;

  span {
    font-family: ${fontes.titulo};
    font-size: 1.25rem;
    line-height: 1.1;
    color: ${cores.preto};
  }
`

export const StepBody = styled.div`
  padding: 0 4px 22px;

  h3 {
    margin-bottom: 4px;
    font-family: ${fontes.titulo};
    font-weight: 500;
    font-size: 1.28rem;
    line-height: 1.2;
  }

  p {
    font-size: 0.92rem;
    line-height: 1.55;
    color: ${cores.texto};
  }
`

// Contêiner posicionado: referência das medidas do caminho
export const Stairs = styled.div<{ isVisible: boolean }>`
  position: relative;
  --p: 0;

  ol {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 18px;
    align-items: end;
  }

  ${Block} {
    transform: scaleY(${({ isVisible }) => (isVisible ? 1 : 0)});
  }

  ${StepBody} {
    opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
    transform: ${({ isVisible }) => (isVisible ? 'none' : 'translateY(22px)')};
  }

  @media (max-width: ${breakpoints.escada}) {
    padding-left: 30px;

    ol {
      grid-template-columns: 1fr;
      gap: 0;
    }

    /* Linha do tempo vertical que se preenche com a rolagem */
    &::before,
    &::after {
      content: '';
      position: absolute;
      top: 6px;
      bottom: 6px;
    }

    &::before {
      left: 6px;
      width: 1px;
      background: ${cores.areia};
    }

    &::after {
      left: 5px;
      width: 3px;
      border-radius: 3px;
      background: ${cores.dourado};
      transform: scaleY(var(--p));
      transform-origin: top;
    }

    ${Block} {
      transform: scaleX(${({ isVisible }) => (isVisible ? 1 : 0)});
    }
  }
`

export const Path = styled.svg<{ isDone: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 2;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;

  path {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .fim,
  .halo {
    opacity: ${({ isDone }) => (isDone ? 1 : 0)};
    transition: opacity 0.5s;
  }

  .fim {
    fill: ${cores.dourado};
  }

  .halo {
    fill: rgba(197, 155, 98, 0.25);
    transform-box: fill-box;
    transform-origin: center;
    ${({ isDone }) =>
      isDone &&
      css`
        animation: ${animacoes.halo} 2.4s ${transicao} infinite;
      `}
  }

  @media (max-width: ${breakpoints.escada}) {
    display: none;
  }
`

export const Step = styled.li<{ index: number; isCurrent: boolean }>`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-width: 0;

  ${Block} {
    height: ${({ index }) => 64 + index * 48}px;
    transition: transform 1.1s ${transicao};
    transition-delay: ${({ index }) => index * 140}ms;
    ${({ isCurrent }) =>
      isCurrent
        ? `background: linear-gradient(180deg, ${cores.douradoClaro}, #D9B985);`
        : ''}
  }

  ${StepBody} {
    transition: opacity 1s ${transicao}, transform 1s ${transicao};
    transition-delay: ${({ index }) => index * 140 + 260}ms;
  }

  @media (max-width: ${breakpoints.escada}) {
    position: relative;
    flex-direction: column-reverse;
    padding: 0 0 38px;

    &::before {
      content: '';
      position: absolute;
      left: -30px;
      top: 6px;
      z-index: 1;
      width: 13px;
      height: 13px;
      border-radius: 50%;
      border: 2px solid ${cores.dourado};
      background: ${({ isCurrent }) =>
        isCurrent ? cores.dourado : cores.perola};
    }

    ${Block} {
      width: calc(22% + ${({ index }) => index * 15.6}%);
      height: 5px;
      margin-bottom: 16px;
      padding: 0;
      border-radius: 4px;
      transform-origin: left;

      span {
        display: none;
      }
    }

    ${StepBody} {
      padding: 0;

      p {
        max-width: 56ch;
        font-size: 0.98rem;
      }
    }
  }
`

export const Company = styled.p`
  && {
    margin-bottom: 10px;
    font-size: 0.84rem;
    font-weight: 700;
    color: ${cores.douradoEscuro};
  }
`

export const YearMobile = styled.span`
  display: none;
  margin-bottom: 6px;
  font-family: ${fontes.titulo};
  font-size: 1.5rem;
  line-height: 1.1;

  @media (max-width: ${breakpoints.escada}) {
    display: block;
  }
`

export const Now = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 12px;
  padding: 3px 10px 3px 8px;
  border-radius: 999px;
  border: 1px solid ${cores.douradoClaro};
  background: ${cores.branco};
  font-size: 0.76rem;
  font-weight: 700;
  color: ${cores.preto};
`

export const Live = styled.span`
  flex: none;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${cores.sucesso};
  animation: ${animacoes.aoVivo} 2.4s ${transicao} infinite;
`

export const Base = styled.div`
  height: 1px;
  background: rgba(42, 35, 38, 0.3);

  @media (max-width: ${breakpoints.escada}) {
    display: none;
  }
`
