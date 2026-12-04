import styled, { keyframes } from 'styled-components'
import { HashLink } from 'react-router-hash-link'
import { breakpoints, cores, fontes, medidas, transicao } from '../../styles'

export const HeaderBar = styled.header<{ isScrolled: boolean }>`
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  background: ${({ isScrolled }) =>
    isScrolled ? 'rgba(250, 246, 241, 0.86)' : 'transparent'};
  backdrop-filter: ${({ isScrolled }) => (isScrolled ? 'blur(14px)' : 'none')};
  -webkit-backdrop-filter: ${({ isScrolled }) =>
    isScrolled ? 'blur(14px)' : 'none'};
  box-shadow: ${({ isScrolled }) =>
    isScrolled ? '0 1px 0 rgba(197, 155, 98, 0.28)' : 'none'};
  transition: background-color 0.5s ${transicao}, box-shadow 0.5s ${transicao};
`

export const Inner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: ${medidas.header};
`

export const Logo = styled(HashLink)`
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: baseline;
  font-family: ${fontes.titulo};
  font-size: 1.45rem;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: ${cores.preto};

  span {
    font-style: italic;
    color: ${cores.douradoEscuro};
  }
`

export const Nav = styled.nav`
  display: flex;
  gap: clamp(18px, 2.4vw, 34px);

  @media (max-width: ${breakpoints.desktop}) {
    display: none;
  }
`

export const NavLink = styled(HashLink)<{ isActive: boolean }>`
  position: relative;
  padding: 6px 0;
  font-size: 0.93rem;
  font-weight: 500;
  text-decoration: none;
  color: ${cores.preto};

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: ${cores.dourado};
    transform: scaleX(${({ isActive }) => (isActive ? 1 : 0)});
    transform-origin: ${({ isActive }) => (isActive ? 'left' : 'right')};
    transition: transform 0.5s ${transicao};
  }

  &:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
`

export const Actions = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
`

export const Cta = styled.div`
  @media (max-width: ${breakpoints.desktop}) {
    display: none;
  }
`

const pulo = keyframes`
  0% { transform: scale(0.4); }
  60% { transform: scale(1.25); }
  100% { transform: scale(1); }
`

export const Temas = styled.button`
  position: relative;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid ${cores.douradoClaro};
  background: ${cores.branco};
  color: ${cores.douradoEscuro};
  cursor: pointer;
  transition: background-color 0.35s ${transicao}, color 0.35s ${transicao};

  &:hover {
    background: ${cores.preto};
    color: ${cores.douradoClaro};
  }
`

export const Contagem = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: ${cores.preto};
  color: ${cores.perola};
  font-size: 11px;
  font-weight: 700;
  animation: ${pulo} 0.5s ${transicao};
`

export const Burger = styled.button`
  position: relative;
  display: none;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 1px solid rgba(42, 35, 38, 0.2);
  background: transparent;
  cursor: pointer;

  span {
    position: absolute;
    left: 13px;
    right: 13px;
    height: 1.5px;
    border-radius: 2px;
    background: ${cores.preto};
    transition: transform 0.5s ${transicao}, top 0.5s ${transicao};
  }

  span:nth-child(1) {
    top: 18px;
  }

  span:nth-child(2) {
    top: 26px;
  }

  &[aria-expanded='true'] span:nth-child(1) {
    top: 22px;
    transform: rotate(45deg);
  }

  &[aria-expanded='true'] span:nth-child(2) {
    top: 22px;
    transform: rotate(-45deg);
  }

  @media (max-width: ${breakpoints.desktop}) {
    display: block;
  }
`

export const Progress = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: ${cores.dourado};
  transform: scaleX(0);
  transform-origin: left;
  opacity: 0.85;
`

export const Menu = styled.div<{ isOpen: boolean }>`
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 110px clamp(20px, 5vw, 56px) 40px;
  overflow-y: auto;
  background: ${cores.perola};
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  transition: ${({ isOpen }) =>
    isOpen
      ? `opacity 0.5s ${transicao}`
      : `opacity 0.5s ${transicao}, visibility 0s linear 0.5s`};

  ol {
    counter-reset: m;
  }

  li {
    overflow: hidden;
    border-bottom: 1px solid ${cores.linha};
  }

  li a {
    transform: ${({ isOpen }) => (isOpen ? 'none' : 'translateY(105%)')};
  }

  ${[2, 3, 4, 5]
    .map(
      (n) => `li:nth-child(${n}) a { transition-delay: ${(n - 1) * 0.05}s; }`
    )
    .join('\n')}
`

export const MenuLink = styled(HashLink)`
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 14px 0;
  font-family: ${fontes.titulo};
  font-size: clamp(2rem, 8vw, 2.8rem);
  line-height: 1.15;
  text-decoration: none;
  color: ${cores.preto};
  transition: transform 0.7s ${transicao};

  &::before {
    counter-increment: m;
    content: '0' counter(m);
    font-family: ${fontes.texto};
    font-size: 0.8rem;
    font-weight: 600;
    color: ${cores.douradoEscuro};
  }
`

export const MenuFoot = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  margin-top: 36px;
`

export const Social = styled.div`
  display: flex;
  gap: 12px;

  a {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    border: 1px solid rgba(42, 35, 38, 0.2);
    color: ${cores.preto};
    transition: background-color 0.35s ${transicao}, color 0.35s ${transicao};

    &:hover {
      background: ${cores.preto};
      border-color: ${cores.preto};
      color: ${cores.perola};
    }
  }
`

export const MenuLine = styled.svg`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 70%;
  max-width: 420px;
  opacity: 0.5;
  pointer-events: none;

  path {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 1.5;
  }
`
