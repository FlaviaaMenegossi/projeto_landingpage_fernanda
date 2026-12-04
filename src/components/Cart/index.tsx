import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../store'
import { close, remove } from '../../store/reducers/cart'
import Button from '../Button'
import Icon from '../Icon'
import * as S from './styles'

const Cart = () => {
  const { items, isOpen } = useAppSelector((state) => state.cart)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isOpen) return
    const aoTeclar = (e: KeyboardEvent) =>
      e.key === 'Escape' && dispatch(close())
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [isOpen, dispatch])

  const escrever = () => {
    dispatch(close())
    navigate('/conversa')
  }

  return (
    <S.Container isOpen={isOpen} aria-hidden={!isOpen}>
      <S.Overlay onClick={() => dispatch(close())} />
      <S.Sidebar
        isOpen={isOpen}
        role="dialog"
        aria-label="Temas para conversar"
      >
        <S.Header>
          <div>
            <S.Title>Quero conversar</S.Title>
            <S.Subtitle>
              {items.length}{' '}
              {items.length === 1 ? 'tema escolhido' : 'temas escolhidos'}
            </S.Subtitle>
          </div>
          <S.Close
            type="button"
            onClick={() => dispatch(close())}
            aria-label="Fechar"
          >
            <Icon name="close" />
          </S.Close>
        </S.Header>

        {items.length === 0 ? (
          <S.Empty>
            <S.EmptyIcon>
              <Icon name="heart" size={32} />
            </S.EmptyIcon>
            <p>Escolha os temas que te interessam nas áreas de atuação.</p>
            <Button
              to="/#areas"
              title="Ver áreas de atuação"
              variant="outline"
              onClick={() => dispatch(close())}
            >
              Ver áreas de atuação
            </Button>
          </S.Empty>
        ) : (
          <>
            <S.List>
              {items.map((item, i) => (
                <S.Item key={item.id} isOpen={isOpen} delay={i * 80}>
                  <S.ItemIcon>
                    <Icon name={item.icone} size={20} />
                  </S.ItemIcon>
                  <S.ItemInfo>
                    <strong>{item.titulo}</strong>
                  </S.ItemInfo>
                  <S.Remove
                    type="button"
                    onClick={() => dispatch(remove(item.id))}
                    aria-label={`Remover ${item.titulo}`}
                  >
                    <Icon name="trash" size={18} />
                  </S.Remove>
                </S.Item>
              ))}
            </S.List>
            <S.Footer>
              <p>Conte um pouco sobre você e a Fernanda retorna o contato.</p>
              <Button
                title="Escrever mensagem"
                icon="arrow"
                fullWidth
                onClick={escrever}
              >
                Escrever mensagem
              </Button>
            </S.Footer>
          </>
        )}
      </S.Sidebar>
    </S.Container>
  )
}

export default Cart
