import { useInView } from '../../hooks'
import type { Area } from '../../services/api'
import { useGetAreasQuery } from '../../services/api'
import { useAppDispatch, useAppSelector } from '../../store'
import { open, toggle } from '../../store/reducers/cart'
import Button from '../Button'
import Icon from '../Icon'
import Reveal from '../Reveal'
import * as S from './styles'

type ItemProps = {
  area: Area
  numero: number
  selecionada: boolean
  onToggle: () => void
}

const AreaItem = ({ area, numero, selecionada, onToggle }: ItemProps) => {
  const [ref, visivel] = useInView<HTMLLIElement>()

  return (
    <S.Item ref={ref} isVisible={visivel} delay={(numero - 1) * 90}>
      <S.ItemIcon>
        <Icon name={area.icone} size={28} />
      </S.ItemIcon>
      <h3>
        {area.titulo} <small>{String(numero).padStart(2, '0')}</small>
      </h3>
      <p>{area.resumo}</p>
      <S.Toggle
        type="button"
        isActive={selecionada}
        aria-pressed={selecionada}
        onClick={onToggle}
      >
        <Icon name={selecionada ? 'check' : 'plus'} size={16} />
        {selecionada ? 'Tema adicionado' : 'Quero conversar sobre isso'}
      </S.Toggle>
    </S.Item>
  )
}

const Areas = () => {
  const { data: areas = [], isLoading, isError } = useGetAreasQuery()
  const dispatch = useAppDispatch()
  const selecionados = useAppSelector((state) => state.cart.items)

  return (
    <S.Section id="areas">
      <S.Grid className="container">
        <S.Intro>
          <Reveal direction="rise">
            <S.Title>
              Onde eu gero valor no <em>mercado estético</em>
            </S.Title>
          </Reveal>
          <Reveal delay={150}>
            <S.Lead>
              Seis frentes em que concentro energia para que cada clínica cresça
              com consistência.
            </S.Lead>
          </Reveal>
          <Reveal delay={280}>
            <S.Motto>Seu sucesso é o meu!</S.Motto>
          </Reveal>
        </S.Intro>

        <div>
          {isError && (
            <S.Message>
              Não foi possível carregar as áreas de atuação.
            </S.Message>
          )}
          {isLoading && <S.Message>Carregando...</S.Message>}
          <S.List>
            {areas.map((area, i) => (
              <AreaItem
                key={area.id}
                area={area}
                numero={i + 1}
                selecionada={selecionados.some((item) => item.id === area.id)}
                onToggle={() => dispatch(toggle(area))}
              />
            ))}
          </S.List>
        </div>
      </S.Grid>

      <S.Floating
        isVisible={selecionados.length > 0}
        aria-hidden={selecionados.length === 0}
      >
        <span>
          {selecionados.length}{' '}
          {selecionados.length === 1 ? 'tema escolhido' : 'temas escolhidos'}
        </span>
        <Button
          title="Ver temas escolhidos"
          icon="arrow"
          variant="light"
          size="sm"
          onClick={() => dispatch(open())}
        >
          Enviar mensagem
        </Button>
      </S.Floating>
    </S.Section>
  )
}

export default Areas
