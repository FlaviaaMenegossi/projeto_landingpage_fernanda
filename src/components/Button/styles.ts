import styled, { css, keyframes } from 'styled-components'
import { HashLink } from 'react-router-hash-link'
import { cores, fontes, transicao } from '../../styles'

export type StyleProps = {
  variant?: 'primary' | 'outline' | 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  marginTop?: number
}

const paletas = {
  // Botão escuro do modelo (tinta)
  primary: {
    fundo: cores.preto,
    texto: cores.perola,
    borda: 'transparent',
    hover: cores.grafite,
    textoHover: cores.perola,
    bordaHover: 'transparent',
    sombra: '0 10px 30px -14px rgba(42, 35, 38, 0.55)'
  },
  // Contorno que se preenche no hover
  outline: {
    fundo: 'transparent',
    texto: cores.preto,
    borda: 'rgba(42, 35, 38, 0.35)',
    hover: cores.preto,
    textoHover: cores.perola,
    bordaHover: cores.preto,
    sombra: 'none'
  },
  // Dourado claro
  light: {
    fundo: cores.douradoClaro,
    texto: cores.preto,
    borda: 'transparent',
    hover: '#ebd6b4',
    textoHover: cores.preto,
    bordaHover: 'transparent',
    sombra: 'none'
  },
  dark: {
    fundo: cores.preto,
    texto: cores.perola,
    borda: 'transparent',
    hover: cores.grafite,
    textoHover: cores.perola,
    bordaHover: 'transparent',
    sombra: '0 10px 30px -14px rgba(42, 35, 38, 0.55)'
  }
}

const tamanhos = {
  sm: { padding: '0.78em 1.3em', fonte: '0.9rem' },
  md: { padding: '1.02em 1.6em', fonte: '0.95rem' },
  lg: { padding: '1.1em 1.8em', fonte: '1rem' }
}

const girar = keyframes`
  to { transform: rotate(360deg); }
`

export const Magnet = styled.span<Pick<StyleProps, 'fullWidth' | 'marginTop'>>`
  display: ${({ fullWidth }) => (fullWidth ? 'flex' : 'inline-flex')};
  width: ${({ fullWidth }) => (fullWidth ? '100%' : 'auto')};
  margin-top: ${({ marginTop = 0 }) => `${marginTop}px`};
  transition: transform 0.45s ${transicao};
  will-change: transform;
`

const estilo = css<StyleProps>`
  display: inline-flex;
  width: ${({ fullWidth }: StyleProps) => (fullWidth ? '100%' : 'auto')};
  align-items: center;
  justify-content: center;
  gap: 0.75em;
  padding: ${({ size = 'md' }: StyleProps) => tamanhos[size].padding};
  font-family: ${fontes.texto};
  font-size: ${({ size = 'md' }: StyleProps) => tamanhos[size].fonte};
  font-weight: 600;
  letter-spacing: 0.01em;
  line-height: 1.4;
  text-decoration: none;
  white-space: nowrap;
  border-radius: 999px;
  border: 1px solid
    ${({ variant = 'primary' }: StyleProps) => paletas[variant].borda};
  background-color: ${({ variant = 'primary' }: StyleProps) =>
    paletas[variant].fundo};
  color: ${({ variant = 'primary' }: StyleProps) => paletas[variant].texto};
  box-shadow: ${({ variant = 'primary' }: StyleProps) =>
    paletas[variant].sombra};
  cursor: pointer;
  transition: background-color 0.35s ${transicao}, color 0.35s ${transicao},
    border-color 0.35s ${transicao};

  &:hover:not(:disabled) {
    background-color: ${({ variant = 'primary' }: StyleProps) =>
      paletas[variant].hover};
    color: ${({ variant = 'primary' }: StyleProps) =>
      paletas[variant].textoHover};
    border-color: ${({ variant = 'primary' }: StyleProps) =>
      paletas[variant].bordaHover};

    svg {
      transform: translateX(4px);
    }
  }

  &:disabled {
    opacity: 0.8;
    cursor: progress;
  }
`

export const ButtonLink = styled(HashLink)<StyleProps>`
  ${estilo}
`

export const ButtonAnchor = styled.a<StyleProps>`
  ${estilo}
`

export const ButtonElement = styled.button<StyleProps>`
  ${estilo}
`

export const Label = styled.span`
  display: inline-block;
`

export const IconWrap = styled.span`
  display: inline-flex;

  svg {
    transition: transform 0.45s ${transicao};
  }
`

export const Spinner = styled.span`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid rgba(250, 246, 241, 0.35);
  border-top-color: ${cores.perola};
  animation: ${girar} 0.8s linear infinite;
`
