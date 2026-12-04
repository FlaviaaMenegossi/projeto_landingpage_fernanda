import { MouseEvent, ReactNode, useRef } from 'react'
import Icon, { IconName } from '../Icon'
import * as S from './styles'

export type Props = S.StyleProps & {
  children: ReactNode
  title: string
  to?: string
  href?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  icon?: IconName
}

// Só anima o "ímã" em mouse de verdade e sem pedido de menos movimento
const podeAtrair = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const Button = ({
  children,
  title,
  to,
  href,
  type = 'button',
  onClick,
  disabled,
  loading = false,
  icon,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  marginTop = 0
}: Props) => {
  const ima = useRef<HTMLSpanElement>(null)
  const estilo = { variant, size, fullWidth }

  // Efeito magnético: o botão segue levemente o cursor
  const atrair = (e: MouseEvent<HTMLSpanElement>) => {
    const el = ima.current
    if (!el || disabled || fullWidth || !podeAtrair()) return
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - r.left - r.width / 2) * 0.22
    const dy = (e.clientY - r.top - r.height / 2) * 0.32
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`
  }
  const soltar = () => {
    if (ima.current) ima.current.style.transform = ''
  }

  const conteudo = (
    <>
      <S.Label>{children}</S.Label>
      {loading ? (
        <S.Spinner aria-hidden="true" />
      ) : (
        icon && (
          <S.IconWrap>
            <Icon name={icon} size={18} />
          </S.IconWrap>
        )
      )}
    </>
  )

  let elemento
  if (to) {
    elemento = (
      <S.ButtonLink smooth to={to} title={title} onClick={onClick} {...estilo}>
        {conteudo}
      </S.ButtonLink>
    )
  } else if (href) {
    elemento = (
      <S.ButtonAnchor
        href={href}
        title={title}
        target="_blank"
        rel="noopener noreferrer"
        {...estilo}
      >
        {conteudo}
      </S.ButtonAnchor>
    )
  } else {
    elemento = (
      <S.ButtonElement
        type={type}
        title={title}
        onClick={onClick}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...estilo}
      >
        {conteudo}
      </S.ButtonElement>
    )
  }

  return (
    <S.Magnet
      ref={ima}
      fullWidth={fullWidth}
      marginTop={marginTop}
      onMouseMove={atrair}
      onMouseLeave={soltar}
    >
      {elemento}
    </S.Magnet>
  )
}

export default Button
