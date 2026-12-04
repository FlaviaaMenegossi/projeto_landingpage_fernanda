import styled from 'styled-components'
import { animacoes, cores, fontes, transicao } from '../../styles'

export const Page = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 120px 24px;
  text-align: center;
  animation: ${animacoes.fadeUp} 1s ${transicao} both;
`

export const Code = styled.h1`
  font-family: ${fontes.titulo};
  font-size: 160px;
  font-style: italic;
  font-weight: 500;
  line-height: 1;
  color: ${cores.douradoEscuro};
`

export const Text = styled.p`
  max-width: 420px;
  margin-top: 16px;
  font-size: 18px;
  line-height: 1.6;
`
