import styled from 'styled-components'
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
  background: ${cores.nude};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(40px, 7vw, 100px);
  align-items: start;

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`

export const Title = styled.h2`
  ${tituloSecao}
`

export const Lead = styled.p`
  ${textoApoio}
  margin-top: 20px;
`

export const TabList = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 40px;
  border-top: 1px solid ${cores.linha};

  @media (max-width: ${breakpoints.tablet}) {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    border-top: 0;
  }
`

export const Tab = styled.button`
  position: relative;
  display: grid;
  grid-template-columns: 52px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 20px 8px 20px 18px;
  border: 0;
  border-bottom: 1px solid ${cores.linha};
  background: transparent;
  text-align: left;
  color: ${cores.texto};
  cursor: pointer;
  transition: color 0.35s ${transicao}, background-color 0.35s ${transicao};

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 12px;
    bottom: 12px;
    width: 2px;
    background: ${cores.douradoEscuro};
    transform: scaleY(0);
    transition: transform 0.6s ${transicao};
  }

  .numero {
    font-family: ${fontes.titulo};
    font-style: italic;
    font-size: 1.15rem;
    color: ${cores.douradoEscuro};
  }

  .nome {
    font-family: ${fontes.titulo};
    font-size: clamp(1.4rem, 2.2vw, 1.85rem);
    line-height: 1.15;
  }

  svg {
    opacity: 0;
    transform: translateX(-8px);
    transition: opacity 0.4s ${transicao}, transform 0.5s ${transicao};
  }

  &:hover {
    color: ${cores.preto};
  }

  &[aria-selected='true'] {
    color: ${cores.preto};
    background: rgba(255, 253, 250, 0.55);

    &::before {
      transform: scaleY(1);
    }

    svg {
      opacity: 1;
      transform: none;
    }
  }

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: auto 1fr;
    padding: 14px;
    border: 1px solid ${cores.linha};
    border-radius: 14px;

    &::before,
    svg {
      display: none;
    }

    .nome {
      font-size: 1.25rem;
    }

    &[aria-selected='true'] {
      background: ${cores.preto};
      border-color: ${cores.preto};
      color: ${cores.perola};

      .numero {
        color: ${cores.douradoClaro};
      }
    }
  }
`

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 36px;
  min-height: 440px;
  padding: clamp(28px, 4vw, 52px);
  border-radius: 22px;
  border: 1px solid rgba(197, 155, 98, 0.35);
  background: ${cores.branco};
  box-shadow: 0 40px 80px -50px rgba(42, 35, 38, 0.35);

  @media (max-width: ${breakpoints.desktop}) {
    min-height: 0;
  }
`

export const Bars = styled.div`
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 14px;
  height: 150px;
`

export const Bar = styled.div<{ estado: 'feita' | 'atual' | 'futura' }>`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  i {
    display: block;
    border-radius: 6px 6px 2px 2px;
    background: ${({ estado }) =>
      estado === 'atual'
        ? cores.dourado
        : estado === 'feita'
        ? cores.douradoClaro
        : cores.areia};
    transition: background-color 0.6s ${transicao};
  }

  span {
    margin-top: 10px;
    font-size: 0.78rem;
    font-weight: 600;
    color: ${({ estado }) => (estado === 'futura' ? cores.texto : cores.preto)};
    transition: color 0.4s;
  }
`

export const Panel = styled.div`
  > * {
    animation: ${animacoes.painel} 0.8s ${transicao} both;
  }

  > *:nth-child(2) {
    animation-delay: 0.08s;
  }

  h3 {
    margin-bottom: 14px;
    font-family: ${fontes.titulo};
    font-weight: 400;
    font-size: clamp(2rem, 3.4vw, 2.9rem);
    line-height: 1.1;

    em {
      color: ${cores.douradoEscuro};
    }
  }

  p {
    max-width: 46ch;
    font-size: clamp(1.05rem, 1.4vw, 1.2rem);
    color: ${cores.texto};
  }
`
