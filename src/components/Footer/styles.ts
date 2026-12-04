import styled from 'styled-components'
import { HashLink } from 'react-router-hash-link'
import { breakpoints, cores, fontes, transicao } from '../../styles'

export const Container = styled.footer`
  position: relative;
  overflow: hidden;
  padding: clamp(64px, 8vw, 100px) 0 32px;
  background: ${cores.preto};
  color: #e9dfd4;

  h4 {
    margin: 0 0 16px;
    font-size: 0.92rem;
    font-weight: 700;
    color: ${cores.perola};
  }
`

export const Line = styled.svg`
  position: absolute;
  right: -2%;
  top: 0;
  width: 46%;
  max-width: 620px;
  height: 100%;
  opacity: 0.35;
  pointer-events: none;

  path {
    fill: none;
    stroke: ${cores.dourado};
    stroke-width: 1.2;
  }
`

export const Top = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(228, 203, 162, 0.2);

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: ${breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`

export const Brand = styled.div`
  @media (max-width: ${breakpoints.desktop}) {
    grid-column: 1 / -1;
  }
`

export const Logo = styled(HashLink)`
  font-family: ${fontes.titulo};
  font-size: 2rem;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: ${cores.perola};

  span {
    font-style: italic;
    color: ${cores.douradoClaro};
  }
`

export const Tagline = styled.p`
  margin-top: 14px;
  font-family: ${fontes.titulo};
  font-style: italic;
  font-size: 1.15rem;
  color: ${cores.douradoClaro};

  i {
    display: inline-block;
    width: 4px;
    height: 4px;
    margin: 0 0.55em;
    border-radius: 50%;
    background: ${cores.dourado};
    vertical-align: middle;
  }
`

export const Motto = styled.p`
  margin-top: 10px;
  font-size: 0.95rem;
  color: #cdbfb3;
`

export const Links = styled.ul`
  a {
    display: inline-block;
    padding: 5px 0;
    font-size: 0.95rem;
  }
`

export const Link = styled(HashLink)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: #d9ccc0;
  transition: color 0.3s;

  &:hover {
    color: ${cores.douradoClaro};
  }

  .topo {
    transform: rotate(-90deg);
  }
`

export const Social = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  a {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 50%;
    border: 1px solid rgba(228, 203, 162, 0.35);
    color: ${cores.douradoClaro};
    transition: background-color 0.35s ${transicao}, color 0.35s ${transicao},
      border-color 0.35s;

    &:hover {
      background: ${cores.douradoClaro};
      border-color: ${cores.douradoClaro};
      color: ${cores.preto};
    }
  }
`

export const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding-top: 26px;
  font-size: 0.85rem;
  color: #bfb0a4;
`
