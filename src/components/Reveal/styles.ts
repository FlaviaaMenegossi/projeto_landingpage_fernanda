import styled from 'styled-components'
import { transicao } from '../../styles'

export type Direction = 'rise' | 'fade' | 'scale' | 'left' | 'right'

// Estado inicial (escondido) e final (visível) de cada efeito do modelo
const efeitos: Record<Direction, { de: string; para: string }> = {
  // Título sobe de trás de uma "cortina"
  rise: {
    de: 'clip-path: inset(0 0 100% 0); transform: translateY(28px);',
    para: 'clip-path: inset(-20% -5% -25% -5%); transform: none;'
  },
  fade: {
    de: 'opacity: 0; transform: translateY(16px);',
    para: 'opacity: 1; transform: none;'
  },
  scale: {
    de: 'opacity: 0; transform: translateY(24px) scale(0.97);',
    para: 'opacity: 1; transform: none;'
  },
  left: {
    de: 'opacity: 0; transform: translateX(-30px);',
    para: 'opacity: 1; transform: none;'
  },
  right: {
    de: 'opacity: 0; transform: translateX(30px);',
    para: 'opacity: 1; transform: none;'
  }
}

type Props = {
  isVisible: boolean
  delay: number
  direction: Direction
}

export const Container = styled.div<Props>`
  ${({ isVisible, direction }: Props) =>
    isVisible ? efeitos[direction].para : efeitos[direction].de}
  transition: opacity 1s ${transicao}, transform 1.1s ${transicao},
    clip-path 1.2s ${transicao};
  transition-delay: ${({ delay }: Props) => delay}ms;
`

export const Wrapper = styled.div``
