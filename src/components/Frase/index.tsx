import { useInView } from '../../hooks'
import { contatos } from '../../utils'
import * as S from './styles'

// Trechos marcados com * ganham destaque dourado
const frase =
  'Treinamento gera conhecimento. Acompanhamento gera habilidade. *Constância* *gera* *resultado.*'
const partes = frase.split(' ').map((p) => ({
  texto: p.replace(/\*/g, ''),
  destaque: p.startsWith('*')
}))

const Frase = () => {
  const [ref, visivel] = useInView<HTMLParagraphElement>(0.35, '0px')

  return (
    <S.Section aria-label="Frase">
      <S.BgLine
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 380 L180 340 L300 360 L470 280 L600 300 L780 200 L900 220 L1080 120 L1200 140 L1440 20" />
      </S.BgLine>
      <div className="container">
        <S.Quote>
          <S.Mark
            viewBox="0 0 56 42"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 4C11 8 4 16 4 27c0 6 4 11 9.5 11S22 34 22 28.5 18 20 13 20c-1 0-2 .2-2.8.5C11.5 14 16 9 22 6.5" />
            <path d="M52 4C41 8 34 16 34 27c0 6 4 11 9.5 11S52 34 52 28.5 48 20 43 20c-1 0-2 .2-2.8.5C41.5 14 46 9 52 6.5" />
          </S.Mark>
          <S.Text ref={ref} isVisible={visivel}>
            {partes.map((palavra, i) => (
              <span key={i}>
                <S.Word
                  destaque={palavra.destaque}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  {palavra.texto}
                </S.Word>{' '}
              </span>
            ))}
          </S.Text>
          <S.Author>{contatos.instagramUsuario}</S.Author>
        </S.Quote>
      </div>
    </S.Section>
  )
}

export default Frase
