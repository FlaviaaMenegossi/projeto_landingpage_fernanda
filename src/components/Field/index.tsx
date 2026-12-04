import { ChangeEvent } from 'react'
import { useField } from 'formik'
import { mascaraTelefone } from '../../utils'
import * as S from './styles'

type Props = {
  label: string
  name: string
  type?: 'text' | 'email' | 'tel'
  as?: 'input' | 'textarea' | 'select'
  placeholder?: string
  options?: string[]
  telefone?: boolean
  autoComplete?: string
  // Ocupa a linha inteira em grades de duas colunas
  full?: boolean
}

const Field = ({
  label,
  name,
  type = 'text',
  as = 'input',
  placeholder,
  options = [],
  telefone = false,
  autoComplete,
  full = false
}: Props) => {
  const [field, meta, helpers] = useField<string>(name)
  const hasError = meta.touched && !!meta.error

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    helpers.setValue(
      telefone ? mascaraTelefone(e.target.value) : e.target.value
    )
  }

  const comum = {
    ...field,
    id: name,
    onChange,
    hasError,
    'aria-invalid': hasError,
    'aria-describedby': `${name}-erro`
  }

  return (
    <S.Container full={full}>
      <S.Label htmlFor={name}>{label}</S.Label>
      {as === 'textarea' && <S.Textarea {...comum} placeholder={placeholder} />}
      {as === 'select' && (
        <S.Select {...comum}>
          <option value="">{placeholder ?? 'Selecione'}</option>
          {options.map((opcao) => (
            <option key={opcao} value={opcao}>
              {opcao}
            </option>
          ))}
        </S.Select>
      )}
      {as === 'input' && (
        <S.Input
          {...comum}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={telefone ? 'tel' : type === 'email' ? 'email' : undefined}
        />
      )}
      <S.Error id={`${name}-erro`} aria-live="polite">
        {hasError ? meta.error : ''}
      </S.Error>
    </S.Container>
  )
}

export default Field
