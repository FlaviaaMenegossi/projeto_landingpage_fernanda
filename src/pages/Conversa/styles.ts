import styled from 'styled-components'
import {
  animacoes,
  breakpoints,
  cores,
  fontes,
  sombras,
  transicao
} from '../../styles'

export const Page = styled.div`
  min-height: 100vh;
  padding: 150px 0 120px;
`

export const Header = styled.div`
  max-width: 640px;
  margin-bottom: 56px;
  animation: ${animacoes.fadeUp} 1s ${transicao} both;
`

export const Eyebrow = styled.span`
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: ${cores.douradoEscuro};
`

export const Title = styled.h1`
  margin: 16px 0;
  font-family: ${fontes.titulo};
  font-size: 60px;
  font-weight: 500;
  line-height: 1.05;
  color: ${cores.preto};

  em {
    font-style: italic;
    color: ${cores.douradoEscuro};
  }

  @media (max-width: ${breakpoints.tablet}) {
    font-size: 40px;
  }
`

export const Description = styled.p`
  font-size: 17px;
  line-height: 1.7;
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  align-items: start;
  gap: 32px;

  @media (max-width: ${breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`

export const Summary = styled.div`
  padding: 32px;
  border-radius: 28px;
  background-color: ${cores.nude};
`

export const SummaryTitle = styled.h2`
  margin-bottom: 20px;
  font-family: ${fontes.titulo};
  font-size: 28px;
  font-weight: 500;
  color: ${cores.preto};
`

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Item = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  border-radius: 18px;
  background-color: ${cores.perola};
  animation: ${animacoes.fadeUp} 0.6s ${transicao} both;

  div {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 4px;
  }

  strong {
    color: ${cores.preto};
  }

  span {
    font-size: 13px;
    line-height: 1.5;
    color: ${cores.textoClaro};
  }
`

export const ItemIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: ${cores.douradoEscuro};
  color: ${cores.perola};
`

export const Remove = styled.button`
  display: flex;
  padding: 6px;
  border: none;
  background: none;
  color: ${cores.textoClaro};
  cursor: pointer;

  &:hover {
    color: ${cores.erro};
  }
`

export const Empty = styled.p<{ hasError: boolean }>`
  padding: 24px;
  border-radius: 18px;
  border: 1px dashed ${({ hasError }) => (hasError ? cores.erro : cores.areia)};
  text-align: center;
  color: ${({ hasError }) => (hasError ? cores.erro : cores.textoClaro)};
`

export const FormCard = styled.div`
  padding: 44px;
  border-radius: 28px;
  background-color: ${cores.branco};
  box-shadow: ${sombras.suave};

  @media (max-width: ${breakpoints.tablet}) {
    padding: 28px 20px;
  }
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  @media (max-width: ${breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 6px;
  }
`

export const Alert = styled.p`
  margin-bottom: 12px;
  font-size: 14px;
  color: ${cores.erro};
`
