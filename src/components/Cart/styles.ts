import styled from 'styled-components'
import { cores, fontes, transicao } from '../../styles'

type Open = { isOpen: boolean }

export const Container = styled.div<Open>`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  justify-content: flex-end;
  visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
  transition: visibility 0s linear ${({ isOpen }) => (isOpen ? '0s' : '0.6s')};

  > div:first-child {
    opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  }
`

export const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background-color: ${cores.preto}99;
  backdrop-filter: blur(4px);
  transition: opacity 0.6s ${transicao};
`

export const Sidebar = styled.aside<Open>`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 440px;
  height: 100%;
  padding: 32px;
  background-color: ${cores.perola};
  transform: translateX(${({ isOpen }) => (isOpen ? '0' : '100%')});
  transition: transform 0.6s ${transicao};
`

export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-bottom: 24px;
  border-bottom: 1px solid ${cores.nude};
`

export const Title = styled.h2`
  font-family: ${fontes.titulo};
  font-size: 34px;
  font-weight: 500;
  color: ${cores.preto};
`

export const Subtitle = styled.span`
  font-size: 13px;
  color: ${cores.textoClaro};
`

export const Close = styled.button`
  display: flex;
  padding: 8px;
  border: none;
  border-radius: 50%;
  background: none;
  color: ${cores.preto};
  cursor: pointer;
  transition: transform 0.4s ${transicao};

  &:hover {
    transform: rotate(90deg);
  }
`

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
  overflow-y: auto;
  padding: 24px 0;
`

export const Item = styled.li<Open & { delay: number }>`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background-color: ${cores.branco};
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  transform: translateX(${({ isOpen }) => (isOpen ? '0' : '40px')});
  transition: all 0.6s ${transicao} ${({ delay }) => delay + 200}ms;
`

export const ItemIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: ${cores.areia};
  color: ${cores.douradoEscuro};
`

export const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 2px;

  strong {
    font-size: 15px;
    color: ${cores.preto};
  }

  span {
    font-size: 12px;
    color: ${cores.textoClaro};
  }
`

export const Remove = styled.button`
  display: flex;
  padding: 8px;
  border: none;
  background: none;
  color: ${cores.textoClaro};
  cursor: pointer;
  transition: color 0.3s ${transicao};

  &:hover {
    color: ${cores.erro};
  }
`

export const Footer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-top: 24px;
  border-top: 1px solid ${cores.nude};

  p {
    font-size: 13px;
    line-height: 1.6;
    color: ${cores.textoClaro};
  }
`

export const Empty = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  text-align: center;
`

export const EmptyIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${cores.areia};
  color: ${cores.douradoEscuro};
`
