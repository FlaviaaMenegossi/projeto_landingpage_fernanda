import styled, { css } from 'styled-components'
import { cores } from '../../styles'

type CampoProps = { hasError: boolean }

export const Container = styled.div<{ full: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 7px;
  grid-column: ${({ full }) => (full ? '1 / -1' : 'auto')};
`

export const Label = styled.label`
  font-size: 0.86rem;
  font-weight: 600;
  color: ${cores.preto};
`

const campo = css<CampoProps>`
  width: 100%;
  font-size: 1rem;
  color: ${cores.preto};
  background-color: ${({ hasError }) =>
    hasError ? cores.erroFundo : cores.perola};
  border: 1px solid
    ${({ hasError }) => (hasError ? cores.erroBorda : cores.areia)};
  border-radius: 12px;
  padding: 13px 15px;
  appearance: none;
  -webkit-appearance: none;
  transition: border-color 0.3s, box-shadow 0.3s, background-color 0.3s;

  &:hover {
    border-color: ${({ hasError }) =>
      hasError ? cores.erroBorda : cores.douradoClaro};
  }

  &:focus {
    outline: none;
    border-color: ${cores.dourado};
    background-color: ${cores.branco};
    box-shadow: 0 0 0 4px rgba(197, 155, 98, 0.2);
  }

  &::placeholder {
    color: ${cores.textoClaro};
  }
`

export const Input = styled.input<CampoProps>`
  ${campo}
`

export const Textarea = styled.textarea<CampoProps>`
  ${campo}
  min-height: 130px;
  resize: vertical;
`

export const Select = styled.select<CampoProps>`
  ${campo}
  padding-right: 44px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237A5C30' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 18px;
`

export const Error = styled.span`
  font-size: 0.82rem;
  color: ${cores.erro};

  &:empty {
    display: none;
  }
`
