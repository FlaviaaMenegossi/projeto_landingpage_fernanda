import { contatos, linkWhatsapp, navegacao } from '../../utils'
import Icon from '../Icon'
import * as S from './styles'

const Footer = () => (
  <S.Container>
    <S.Line viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 390 L90 350 L150 366 L240 290 L310 306 L400 210 L470 228 L560 90 L600 40" />
    </S.Line>
    <div className="container">
      <S.Top>
        <S.Brand>
          <S.Logo smooth to="/#topo">
            menegossi<span>.co</span>
          </S.Logo>
          <S.Tagline>
            Relacionamento
            <i aria-hidden="true" />
            Estratégia
            <i aria-hidden="true" />
            Resultado
          </S.Tagline>
          <S.Motto>
            Fernanda Menegossi · Especialista em Negócios Aesthetic. Seu sucesso
            é o meu!
          </S.Motto>
        </S.Brand>
        <div>
          <h4>Navegue</h4>
          <S.Links>
            {navegacao.map((item) => (
              <li key={item.id}>
                <S.Link smooth to={`/#${item.id}`}>
                  {item.label}
                </S.Link>
              </li>
            ))}
          </S.Links>
        </div>
        <div>
          <h4>Conecte-se</h4>
          <S.Social>
            <a
              href={contatos.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Icon name="instagram" />
            </a>
            <a
              href={contatos.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin" />
            </a>
            <a
              href={linkWhatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <Icon name="whatsapp" />
            </a>
            <a href={`mailto:${contatos.email}`} aria-label="E-mail">
              <Icon name="mail" />
            </a>
          </S.Social>
        </div>
      </S.Top>
      <S.Bottom>
        <span>
          © {new Date().getFullYear()} Fernanda Menegossi. Todos os direitos
          reservados.
        </span>
        <S.Link smooth to="/#topo">
          Voltar ao topo <Icon name="arrow" className="topo" />
        </S.Link>
      </S.Bottom>
    </div>
  </S.Container>
)

export default Footer
