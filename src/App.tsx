import { useEffect } from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter, useLocation } from 'react-router-dom'
import styled, { StyleSheetManager } from 'styled-components'
import isPropValid from '@emotion/is-prop-valid'
import Cart from './components/Cart'
import Footer from './components/Footer'
import Header from './components/Header'
import Rotas from './routes'
import { store } from './store'
import { cores, GlobalCss, transicao } from './styles'

// Props que os componentes de rota (Link/HashLink) precisam receber.
const propsDeRota = ['to', 'smooth', 'replace', 'state', 'scroll', 'elementId']

// Elementos HTML recebem só props válidas (isPropValid); componentes React
// recebem também as props de rota. Props de estilo nunca chegam ao HTML.
const shouldForwardProp = (prop: string, target: unknown) =>
  isPropValid(prop) ||
  (typeof target !== 'string' && propsDeRota.includes(prop))

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

const PularConteudo = styled.a`
  position: fixed;
  left: 16px;
  top: -60px;
  z-index: 200;
  padding: 0.6em 1em;
  border-radius: 999px;
  background: ${cores.preto};
  color: ${cores.perola};
  text-decoration: none;
  transition: top 0.3s ${transicao};

  &:focus {
    top: 16px;
  }
`

const App = () => (
  <Provider store={store}>
    <StyleSheetManager shouldForwardProp={shouldForwardProp}>
      <BrowserRouter>
        <GlobalCss />
        <ScrollToTop />
        <PularConteudo href="#conteudo">Pular para o conteúdo</PularConteudo>
        <Header />
        <main id="conteudo">
          <Rotas />
        </main>
        <Footer />
        <Cart />
      </BrowserRouter>
    </StyleSheetManager>
  </Provider>
)

export default App
