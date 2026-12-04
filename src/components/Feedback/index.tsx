import { ReactNode } from 'react'
import * as S from './styles'

type Props = {
  title: string
  description: string
  children?: ReactNode
  variant?: 'light' | 'dark'
}

const Feedback = ({
  title,
  description,
  children,
  variant = 'light'
}: Props) => (
  <S.Container variant={variant} role="status">
    <S.Circle>
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <circle cx="26" cy="26" r="24" />
        <path d="M15 27l7 7 15-16" />
      </svg>
    </S.Circle>
    <S.Title variant={variant}>{title}</S.Title>
    <S.Description variant={variant}>{description}</S.Description>
    {children}
  </S.Container>
)

export default Feedback
