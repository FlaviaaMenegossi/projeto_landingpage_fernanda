import { useState } from 'react'
import { FormikProvider, useFormik } from 'formik'
import * as Yup from 'yup'
import { useEnviarMensagemMutation } from '../../services/api'
import { contatos, linkWhatsapp } from '../../utils'
import Button from '../Button'
import Feedback from '../Feedback'
import Field from '../Field'
import Icon, { IconName } from '../Icon'
import Reveal from '../Reveal'
import * as S from './styles'

export const motivos = [
  'Parceria',
  'Networking',
  'Mentoria ou treinamento',
  'Evento ou palestra',
  'Outro assunto'
]

const schema = Yup.object({
  nome: Yup.string()
    .trim()
    .min(2, 'Conte seu nome, por favor.')
    .required('Conte seu nome, por favor.'),
  email: Yup.string()
    .email('Informe um e-mail válido.')
    .required('Informe um e-mail válido.'),
  motivo: Yup.string().required('Escolha um motivo para a conversa.'),
  mensagem: Yup.string()
    .trim()
    .min(10, 'Escreva uma mensagem com pelo menos 10 caracteres.')
    .max(600, 'Máximo de 600 caracteres.')
    .required('Escreva uma mensagem com pelo menos 10 caracteres.')
})

const canais: {
  icone: IconName
  rotulo: string
  valor: string
  href: string
}[] = [
  {
    icone: 'instagram',
    rotulo: 'Instagram',
    valor: contatos.instagramUsuario,
    href: contatos.instagram
  },
  {
    icone: 'linkedin',
    rotulo: 'LinkedIn',
    valor: contatos.linkedinUsuario,
    href: contatos.linkedin
  },
  {
    icone: 'whatsapp',
    rotulo: 'WhatsApp',
    valor: 'Mensagem direta',
    href: linkWhatsapp()
  },
  {
    icone: 'mail',
    rotulo: 'E-mail',
    valor: contatos.email,
    href: `mailto:${contatos.email}`
  }
]

const Contato = () => {
  const [enviar, { isLoading, isSuccess, reset }] = useEnviarMensagemMutation()
  const [primeiroNome, setPrimeiroNome] = useState('')

  const formik = useFormik({
    initialValues: { nome: '', email: '', motivo: '', mensagem: '' },
    validationSchema: schema,
    onSubmit: async (values, { resetForm }) => {
      await enviar({ ...values, telefone: '', empresa: '', temas: [] })
      setPrimeiroNome(values.nome.trim().split(/\s+/)[0])
      resetForm()
    }
  })

  return (
    <S.Section id="contato">
      <S.Grid className="container">
        <div>
          <Reveal direction="rise">
            <S.Title>
              Vamos <em>conversar?</em>
            </S.Title>
          </Reveal>
          <Reveal delay={150}>
            <S.Lead>
              Parcerias, networking, eventos ou uma boa troca sobre o mercado
              estético. Me chama por onde preferir.
            </S.Lead>
          </Reveal>
          <Reveal delay={250}>
            <S.Channels>
              {canais.map((canal) => (
                <a
                  key={canal.rotulo}
                  href={canal.href}
                  target={canal.icone === 'mail' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                >
                  <S.ChannelIcon>
                    <Icon name={canal.icone} />
                  </S.ChannelIcon>
                  <span>
                    <b>{canal.rotulo}</b>
                    <span>{canal.valor}</span>
                  </span>
                  <Icon name="arrowUpRight" className="seta" />
                </a>
              ))}
            </S.Channels>
          </Reveal>
        </div>

        <Reveal direction="scale" delay={150}>
          <S.Card>
            {isSuccess ? (
              <Feedback
                title="Mensagem recebida!"
                description={
                  primeiroNome
                    ? `Obrigada, ${primeiroNome}. Sua mensagem chegou e em breve eu retorno.`
                    : 'Obrigada pelo contato. Em breve eu retorno.'
                }
              >
                <Button
                  title="Enviar outra mensagem"
                  variant="outline"
                  onClick={reset}
                >
                  Enviar outra mensagem
                </Button>
              </Feedback>
            ) : (
              <FormikProvider value={formik}>
                <form onSubmit={formik.handleSubmit} noValidate>
                  <S.FormTitle>Deixe sua mensagem</S.FormTitle>
                  <S.FormText>
                    Respondo pessoalmente, assim que possível.
                  </S.FormText>
                  <S.Fields>
                    <Field
                      label="Nome"
                      name="nome"
                      placeholder="Seu nome"
                      autoComplete="name"
                    />
                    <Field
                      label="E-mail"
                      name="email"
                      type="email"
                      placeholder="voce@email.com"
                      autoComplete="email"
                    />
                    <Field
                      label="Motivo"
                      name="motivo"
                      as="select"
                      placeholder="Selecione um motivo"
                      options={motivos}
                      full
                    />
                    <Field
                      label="Mensagem"
                      name="mensagem"
                      as="textarea"
                      placeholder="Conte um pouco sobre o que você tem em mente"
                      full
                    />
                  </S.Fields>
                  <S.FormFoot>
                    <small>
                      Seus dados são usados apenas para responder a esta
                      mensagem.
                    </small>
                    <Button
                      type="submit"
                      title="Enviar mensagem"
                      icon="arrow"
                      loading={isLoading}
                    >
                      Enviar mensagem
                    </Button>
                  </S.FormFoot>
                </form>
              </FormikProvider>
            )}
          </S.Card>
        </Reveal>
      </S.Grid>
    </S.Section>
  )
}

export default Contato
