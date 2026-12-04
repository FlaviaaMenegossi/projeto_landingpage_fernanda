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

export const Section = styled.section`
  padding-block: ${medidas.secao};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: clamp(40px, 7vw, 110px);
  align-items: start;

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`

export const Intro = styled.div`
  position: sticky;
  top: 120px;

  @media (max-width: ${breakpoints.desktop}) {
    position: static;
  }
`

export const Title = styled.h2`
  ${tituloSecao}
`

export const Lead = styled.p`
  ${textoApoio}
  margin-top: 20px;
`

export const Motto = styled.p`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 34px;
  font-family: ${fontes.titulo};
  font-style: italic;
  font-size: 1.5rem;
  color: ${cores.douradoEscuro};

  &::before {
    content: '';
    width: 36px;
    height: 1px;
    background: ${cores.dourado};
  }
`

export const List = styled.ol`
  border-top: 1px solid ${cores.linha};
`

export const ItemIcon = styled.span`
  grid-row: span 3;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${cores.nude};
  color: ${cores.douradoEscuro};
  transition: background-color 0.5s ${transicao}, color 0.5s ${transicao},
    transform 0.6s ${transicao};

  @media (max-width: ${breakpoints.mobile}) {
    width: 44px;
    height: 44px;
  }
`

export const Item = styled.li<{ isVisible: boolean; delay: number }>`
  position: relative;
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: 4px 22px;
  padding: 28px 0;
  border-bottom: 1px solid ${cores.linha};
  opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
  transform: ${({ isVisible }) => (isVisible ? 'none' : 'translateX(-30px)')};
  transition: opacity 0.9s ${transicao}, transform 1s ${transicao};
  transition-delay: ${({ delay }) => delay}ms;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -1px;
    width: 100%;
    height: 1px;
    background: ${cores.douradoEscuro};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.8s ${transicao};
  }

  &:hover::after {
    transform: scaleX(1);
  }

  &:hover ${ItemIcon} {
    background: ${cores.preto};
    color: ${cores.douradoClaro};
    transform: rotate(-8deg);
  }

  h3 {
    display: flex;
    align-items: baseline;
    gap: 12px;
    font-family: ${fontes.titulo};
    font-weight: 500;
    font-size: clamp(1.35rem, 2vw, 1.65rem);
    line-height: 1.2;

    small {
      font-family: ${fontes.texto};
      font-size: 0.78rem;
      font-weight: 600;
      color: ${cores.douradoEscuro};
    }
  }

  p {
    max-width: 52ch;
    color: ${cores.texto};
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 44px 1fr;
    gap: 4px 16px;

    h3 {
      flex-direction: column;
      gap: 2px;
    }
  }
`

export const Toggle = styled.button<{ isActive: boolean }>`
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  padding: 6px 14px 6px 10px;
  border-radius: 999px;
  border: 1px solid
    ${({ isActive }) => (isActive ? cores.preto : cores.douradoClaro)};
  background: ${({ isActive }) => (isActive ? cores.preto : 'transparent')};
  color: ${({ isActive }) => (isActive ? cores.perola : cores.douradoEscuro)};
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.35s ${transicao}, color 0.35s ${transicao},
    border-color 0.35s ${transicao};

  &:hover {
    border-color: ${cores.preto};
    ${({ isActive }) => (isActive ? '' : `color: ${cores.preto};`)}
  }
`

export const Message = styled.p`
  padding: 20px 0;
  color: ${cores.texto};
`

// Barra que aparece quando há temas escolhidos
export const Floating = styled.div<{ isVisible: boolean }>`
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 80;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 10px 10px 10px 22px;
  border-radius: 999px;
  background: ${cores.preto};
  color: ${cores.perola};
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 20px 50px -20px rgba(42, 35, 38, 0.6);
  opacity: ${({ isVisible }) => (isVisible ? 1 : 0)};
  visibility: ${({ isVisible }) => (isVisible ? 'visible' : 'hidden')};
  transform: translate(-50%, ${({ isVisible }) => (isVisible ? '0' : '24px')});
  transition: opacity 0.5s ${transicao}, transform 0.5s ${transicao},
    visibility 0.5s;
`
