import { useEffect, useRef, useState } from 'react'

// Diz se o elemento já entrou na tela (dispara uma vez só).
// Observe sempre um elemento SEM clip-path: o IntersectionObserver
// considera o recorte e nunca "vê" um elemento 100% recortado.
export const useInView = <T extends HTMLElement>(
  threshold = 0.05,
  rootMargin = '0px 0px -12% 0px'
) => {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin }
    )
    observer.observe(elemento)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, inView] as const
}

// Executa a função a cada quadro de rolagem/redimensionamento
export const useAoRolar = (aoRolar: () => void) => {
  const funcao = useRef(aoRolar)
  funcao.current = aoRolar

  useEffect(() => {
    let frame = 0
    const agendar = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        funcao.current()
      })
    }
    agendar()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    window.addEventListener('load', agendar)
    return () => {
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
      window.removeEventListener('load', agendar)
      cancelAnimationFrame(frame)
    }
  }, [])
}

// Seção visível no momento (para o menu)
export const useSecaoAtiva = (ids: string[]) => {
  const [ativa, setAtiva] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setAtiva(entrada.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const elemento = document.getElementById(id)
      if (elemento) observer.observe(elemento)
    })
    return () => observer.disconnect()
  }, [ids])

  return ativa
}
