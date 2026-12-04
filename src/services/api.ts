import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { IconName } from '../components/Icon'
import esperar from '../utils'

export type Area = {
  id: number
  icone: IconName
  titulo: string
  resumo: string
}

export type MensagemPayload = {
  nome: string
  email: string
  telefone: string
  empresa: string
  motivo: string
  mensagem: string
  temas: number[]
}

type Resposta = { ok: boolean }

const api = createApi({
  reducerPath: 'api',
  // Os dados vêm de public/api/*.json. Troque a baseUrl quando houver backend.
  baseQuery: fetchBaseQuery({ baseUrl: `${process.env.PUBLIC_URL}/api` }),
  endpoints: (builder) => ({
    getAreas: builder.query<Area[], void>({
      query: () => 'areas.json'
    }),
    // Envio simulado. Com backend: query: (body) => ({ url: 'mensagens', method: 'POST', body })
    enviarMensagem: builder.mutation<Resposta, MensagemPayload>({
      queryFn: async () => {
        await esperar(1300)
        return { data: { ok: true } }
      }
    })
  })
})

export const { useGetAreasQuery, useEnviarMensagemMutation } = api

export default api
