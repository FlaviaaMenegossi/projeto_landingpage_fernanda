import { useState } from 'react'
import { FormikProvider, useFormik } from 'formik'
import * as Yup from 'yup'
import Button from '../../components/Button'
import { motivos } from '../../components/Contato'
import Feedback from '../../components/Feedback'
import Field from '../../components/Field'
import Icon from '../../components/Icon'
import Reveal from '../../components/Reveal'
import { useEnviarMensagemMutation } from '../../services/api'
import { useAppDispatch, useAppSelector } from '../../store'
import { clear, remove } from '../../store/reducers/cart'
import * as S from './styles'

const schema = Yup.object({
  nome: Yup.string()
    .min(3, 'Informe seu nome completo')
    .required('Campo obrigatório'),
  email: Yup.string().email('E-mail inválido').required('Campo obrigatório'),
  telefone: Yup.string().min(14, 'Telefone incompleto'),
  empresa: Yup.string(),
  motivo: Yup.string().required('Selecione um motivo'),
  mensagem: Yup.string()
    .max(600, 'Máximo de 600 caracteres')
    .required('Escreva sua mensagem')
})

const Conversa = () => {
  const items = useAppSelector((state) => state.cart.items)
  const dispatch = useAppDispatch()
  const [enviar, { isLoading, isSuccess }] = useEnviarMensagemMutation()
  const [semTemas, setSemTemas] = useState(false)

  const formik = useFormik({
    initialValues: {
      nome: '',
      email: '',
      telefone: '',
      empresa: '',
      motivo: '',
      mensagem: ''
    },
    validationSchema: schema,
    onSubmit: async (values) => {
      if (items.length === 0) {
        setSemTemas(true)
        return
      }
      await enviar({ ...values, temas: items.map((item) => item.id) })
      dispatch(clear())
    }
  })

  if (isSuccess) {
    return (
      <S.Page>
        <div className="container">
          <Feedback
            title="Mensagem enviada!"
            description="Obrigada pelo contato! A Fernanda vai ler com carinho e te responder em breve."
          >
            <Button to="/#topo" title="Voltar ao início" icon="arrow">
              Voltar ao início
            </Button>
          </Feedback>
        </div>
      </S.Page>
    )
  }

  return (
    <S.Page>
      <div className="container">
        <S.Header>
          <S.Eyebrow>Vamos conversar</S.Eyebrow>
          <S.Title>
            Sobre o que você quer <em>falar?</em>
          </S.Title>
          <S.Description>
            Revise os temas escolhidos e escreva sua mensagem.
          </S.Description>
        </S.Header>

        <S.Grid>
          <Reveal direction="left">
            <S.Summary>
              <S.SummaryTitle>Temas escolhidos</S.SummaryTitle>
              {items.length === 0 ? (
                <S.Empty hasError={semTemas}>
                  Nenhum tema escolhido ainda.
                </S.Empty>
              ) : (
                <S.List>
                  {items.map((item) => (
                    <S.Item key={item.id}>
                      <S.ItemIcon>
                        <Icon name={item.icone} size={20} />
                      </S.ItemIcon>
                      <div>
                        <strong>{item.titulo}</strong>
                        <span>{item.resumo}</span>
                      </div>
                      <S.Remove
                        type="button"
                        onClick={() => dispatch(remove(item.id))}
                        aria-label={`Remover ${item.titulo}`}
                      >
                        <Icon name="close" size={16} />
                      </S.Remove>
                    </S.Item>
                  ))}
                </S.List>
              )}
              <Button
                to="/#areas"
                title="Adicionar temas"
                variant="outline"
                size="sm"
                icon="plus"
                marginTop={24}
              >
                Adicionar temas
              </Button>
            </S.Summary>
          </Reveal>

          <Reveal direction="right" delay={150}>
            <S.FormCard>
              <FormikProvider value={formik}>
                <S.Form onSubmit={formik.handleSubmit} noValidate>
                  <S.Row>
                    <Field
                      label="Nome"
                      name="nome"
                      placeholder="Seu nome completo"
                    />
                    <Field
                      label="E-mail"
                      name="email"
                      type="email"
                      placeholder="voce@email.com"
                    />
                  </S.Row>
                  <S.Row>
                    <Field
                      label="WhatsApp (opcional)"
                      name="telefone"
                      type="tel"
                      telefone
                      placeholder="(11) 99999-9999"
                    />
                    <Field
                      label="Empresa ou clínica (opcional)"
                      name="empresa"
                      placeholder="Onde você atua"
                    />
                  </S.Row>
                  <Field
                    label="Motivo do contato"
                    name="motivo"
                    as="select"
                    options={motivos}
                  />
                  <Field
                    label="Mensagem"
                    name="mensagem"
                    as="textarea"
                    placeholder="Escreva aqui..."
                  />
                  {semTemas && items.length === 0 && (
                    <S.Alert role="alert">
                      Escolha pelo menos um tema antes de enviar.
                    </S.Alert>
                  )}
                  <Button
                    type="submit"
                    title="Enviar mensagem"
                    icon="arrow"
                    fullWidth
                    disabled={isLoading}
                  >
                    {isLoading ? 'Enviando...' : 'Enviar mensagem'}
                  </Button>
                </S.Form>
              </FormikProvider>
            </S.FormCard>
          </Reveal>
        </S.Grid>
      </div>
    </S.Page>
  )
}

export default Conversa
