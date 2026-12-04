import Button from '../../components/Button'
import * as S from './styles'

const NotFound = () => (
  <S.Page>
    <S.Code>404</S.Code>
    <S.Text>
      Esta página não existe. Mas a próxima conexão pode estar a um clique.
    </S.Text>
    <Button to="/#topo" title="Voltar ao início" icon="arrow" marginTop={32}>
      Voltar ao início
    </Button>
  </S.Page>
)

export default NotFound
