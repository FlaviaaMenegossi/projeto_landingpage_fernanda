import { ReactNode } from 'react'
import { useInView } from '../../hooks'
import * as S from './styles'

type Props = {
  children: ReactNode
  delay?: number
  direction?: S.Direction
  className?: string
}

const Reveal = ({
  children,
  delay = 0,
  direction = 'fade',
  className
}: Props) => {
  // Observa o invólucro (sem clip-path): um elemento 100% recortado
  // nunca é detectado como visível pelo IntersectionObserver.
  const [ref, isVisible] = useInView<HTMLDivElement>()

  return (
    <S.Wrapper ref={ref} className={className}>
      <S.Container isVisible={isVisible} delay={delay} direction={direction}>
        {children}
      </S.Container>
    </S.Wrapper>
  )
}

export default Reveal
