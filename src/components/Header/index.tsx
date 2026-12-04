import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAoRolar, useSecaoAtiva } from '../../hooks'
import { useAppDispatch, useAppSelector } from '../../store'
import { open } from '../../store/reducers/cart'
import { contatos, limitar, linkWhatsapp, navegacao } from '../../utils'
import Button from '../Button'
import Icon from '../Icon'
import * as S from './styles'

const ids = [...navegacao.map((item) => item.id), 'metodo', 'topo']

const Header = () => {
  const dispatch = useAppDispatch()
  const quantidade = useAppSelector((state) => state.cart.items.length)
  const { pathname } = useLocation()
  const secao = useSecaoAtiva(ids)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const progresso = useRef<HTMLDivElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  const primeiroLink = useRef<HTMLAnchorElement>(null)

  // "Como eu trabalho" faz parte do "Sobre" no menu
  const ativa =
    pathname !== '/' ? '' : secao === 'metodo' ? 'apresentacao' : secao

  useAoRolar(() => {
    const y = window.scrollY
    setIsScrolled(y > 24)
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (progresso.current) {
      progresso.current.style.transform = `scaleX(${
        max > 0 ? limitar(y / max) : 0
      })`
    }
  })

  useEffect(() => {
    document.body.classList.toggle('sem-rolagem', isOpen)
    if (!isOpen) return
    const foco = setTimeout(
      () => primeiroLink.current?.focus({ preventScroll: true }),
      80
    )
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
        burger.current?.focus()
      }
    }
    const aoRedimensionar = () => window.innerWidth > 980 && setIsOpen(false)
    window.addEventListener('keydown', aoTeclar)
    window.addEventListener('resize', aoRedimensionar)
    return () => {
      clearTimeout(foco)
      window.removeEventListener('keydown', aoTeclar)
      window.removeEventListener('resize', aoRedimensionar)
    }
  }, [isOpen])

  const fecharMenu = () => setIsOpen(false)

  return (
    <>
      <S.HeaderBar isScrolled={isScrolled}>
        <S.Inner className="container">
          <S.Logo
            smooth
            to="/#topo"
            aria-label="menegossi.co, voltar ao início"
            onClick={fecharMenu}
          >
            menegossi<span>.co</span>
          </S.Logo>

          <S.Nav aria-label="Principal">
            {navegacao.map((item) => (
              <S.NavLink
                key={item.id}
                smooth
                to={`/#${item.id}`}
                isActive={ativa === item.id}
              >
                {item.label}
              </S.NavLink>
            ))}
          </S.Nav>

          <S.Actions>
            {quantidade > 0 && (
              <S.Temas
                type="button"
                onClick={() => dispatch(open())}
                aria-label={`Ver temas escolhidos: ${quantidade}`}
              >
                <Icon name="heart" size={18} />
                <S.Contagem key={quantidade}>{quantidade}</S.Contagem>
              </S.Temas>
            )}
            <S.Cta>
              <Button
                to="/#contato"
                title="Vamos conversar"
                icon="arrow"
                size="sm"
              >
                Vamos conversar
              </Button>
            </S.Cta>
            <S.Burger
              ref={burger}
              type="button"
              aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isOpen}
              aria-controls="menu"
              onClick={() => setIsOpen(!isOpen)}
            >
              <span />
              <span />
            </S.Burger>
          </S.Actions>
        </S.Inner>
        <S.Progress ref={progresso} aria-hidden="true" />
      </S.HeaderBar>

      <S.Menu id="menu" isOpen={isOpen} aria-hidden={!isOpen}>
        <nav aria-label="Menu móvel">
          <ol>
            {navegacao.map((item, i) => (
              <li key={item.id}>
                <S.MenuLink
                  smooth
                  to={`/#${item.id}`}
                  ref={i === 0 ? primeiroLink : undefined}
                  onClick={fecharMenu}
                  tabIndex={isOpen ? 0 : -1}
                >
                  {item.label}
                </S.MenuLink>
              </li>
            ))}
          </ol>
        </nav>
        <S.MenuFoot>
          <Button
            to="/#contato"
            title="Vamos conversar"
            icon="arrow"
            onClick={fecharMenu}
          >
            Vamos conversar
          </Button>
          <S.Social>
            <a
              href={contatos.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              tabIndex={isOpen ? 0 : -1}
            >
              <Icon name="instagram" />
            </a>
            <a
              href={contatos.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              tabIndex={isOpen ? 0 : -1}
            >
              <Icon name="linkedin" />
            </a>
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              tabIndex={isOpen ? 0 : -1}
            >
              <Icon name="whatsapp" />
            </a>
          </S.Social>
        </S.MenuFoot>
        <S.MenuLine viewBox="0 0 420 220" aria-hidden="true">
          <path d="M0 210 L80 180 L130 192 L200 140 L260 150 L330 80 L420 20" />
        </S.MenuLine>
      </S.Menu>
    </>
  )
}

export default Header
