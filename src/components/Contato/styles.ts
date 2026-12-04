import styled from 'styled-components'
import {
  breakpoints,
  cores,
  fontes,
  medidas,
  sombras,
  textoApoio,
  tituloSecao,
  transicao
} from '../../styles'

export const Section = styled.section`
  padding-block: ${medidas.secao};
  overflow: hidden;
  background: ${cores.nude};
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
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

export const ChannelIcon = styled.span`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid ${cores.douradoClaro};
  background: ${cores.branco};
  color: ${cores.douradoEscuro};

  @media (max-width: ${breakpoints.mobile}) {
    width: 44px;
    height: 44px;
  }
`

export const Channels = styled.div`
  margin-top: 40px;
  border-top: 1px solid ${cores.linha};

  a {
    display: grid;
    grid-template-columns: 48px 1fr auto;
    align-items: center;
    gap: 16px;
    padding: 18px 4px;
    border-bottom: 1px solid ${cores.linha};
    text-decoration: none;
    transition: padding 0.5s ${transicao}, background-color 0.4s;

    &:hover {
      padding-left: 14px;
      background: rgba(255, 253, 250, 0.6);

      .seta {
        transform: translate(3px, -3px);
      }
    }

    @media (max-width: ${breakpoints.mobile}) {
      grid-template-columns: 44px 1fr auto;
      gap: 12px;
    }
  }

  b {
    display: block;
    font-size: 1rem;
    font-weight: 700;
  }

  span span {
    font-size: 0.9rem;
    color: ${cores.texto};
    overflow-wrap: anywhere;
  }

  .seta {
    color: ${cores.douradoEscuro};
    transition: transform 0.5s ${transicao};
  }
`

export const Card = styled.div`
  padding: clamp(24px, 4vw, 48px);
  border-radius: 24px;
  border: 1px solid rgba(197, 155, 98, 0.35);
  background: ${cores.branco};
  box-shadow: ${sombras.card};
`

export const FormTitle = styled.h3`
  margin-bottom: 6px;
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: 1.7rem;
`

export const FormText = styled.p`
  margin-bottom: 26px;
  font-size: 0.95rem;
  color: ${cores.texto};
`

export const Fields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`

export const FormFoot = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 24px;

  small {
    max-width: 32ch;
    font-size: 0.82rem;
    color: ${cores.texto};
  }

  @media (max-width: ${breakpoints.mobile}) {
    > span,
    button {
      width: 100%;
    }
  }
`
