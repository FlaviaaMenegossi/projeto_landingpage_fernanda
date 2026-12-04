import { createGlobalStyle, keyframes } from 'styled-components'

// Paleta do modelo D: marfim e nude de fundo, dourado das joias
// e tinta (quase preto) para textos e botões.
export const cores = {
  perola: '#FAF6F1',
  nude: '#F2E7DF',
  areia: '#E7D6C9',
  dourado: '#C59B62',
  douradoClaro: '#E4CBA2',
  douradoEscuro: '#7A5C30',
  preto: '#2A2326',
  grafite: '#3A3034',
  texto: '#6B5A52',
  textoClaro: '#8C7B72',
  branco: '#FFFDFA',
  linha: 'rgba(197, 155, 98, 0.42)',
  erro: '#9B2C2C',
  erroBorda: '#B3474A',
  erroFundo: '#FFF8F6',
  sucesso: '#5E8C61'
}

export const fontes = {
  titulo: "'Playfair Display', Georgia, 'Times New Roman', serif",
  texto: "'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif"
}

export const breakpoints = {
  largo: '1100px',
  desktop: '980px',
  escada: '900px',
  tablet: '700px',
  mobile: '560px'
}

export const medidas = {
  container: '1240px',
  header: '76px',
  // Respiro vertical padrão das seções
  secao: 'clamp(88px, 11vw, 156px)'
}

export const sombras = {
  suave: '0 18px 40px -22px rgba(42, 35, 38, 0.35)',
  forte: '0 40px 80px -40px rgba(42, 35, 38, 0.45)',
  card: '0 40px 90px -55px rgba(42, 35, 38, 0.45)'
}

export const transicao = 'cubic-bezier(0.22, 1, 0.36, 1)'

export const animacoes = {
  fadeUp: keyframes`
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: none; }
  `,
  fadeIn: keyframes`
    to { opacity: 1; }
  `,
  linhaSobe: keyframes`
    to { transform: none; }
  `,
  desenhar: keyframes`
    to { stroke-dashoffset: 0; }
  `,
  pop: keyframes`
    to { transform: scale(1); }
  `,
  barra: keyframes`
    to { transform: scaleY(1); }
  `,
  iris: keyframes`
    to { clip-path: circle(50% at 50% 50%); }
  `,
  anel: keyframes`
    to { opacity: 1; transform: none; }
  `,
  etiqueta: keyframes`
    from { opacity: 0; transform: translateY(12px) scale(0.96); }
    to { opacity: 1; transform: none; }
  `,
  aoVivo: keyframes`
    0% { box-shadow: 0 0 0 0 rgba(94, 140, 97, 0.45); }
    80%, 100% { box-shadow: 0 0 0 9px rgba(94, 140, 97, 0); }
  `,
  girar: keyframes`
    to { transform: rotate(360deg); }
  `,
  halo: keyframes`
    0% { transform: scale(0.6); opacity: 0.9; }
    100% { transform: scale(2.2); opacity: 0; }
  `,
  painel: keyframes`
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: none; }
  `
}

export const GlobalCss = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 84px;
    -webkit-text-size-adjust: 100%;
    overflow-x: clip;
    scrollbar-color: ${cores.dourado} ${cores.nude};
    scrollbar-width: thin;
  }

  body {
    margin: 0;
    background: ${cores.perola};
    color: ${cores.preto};
    font-family: ${fontes.texto};
    font-size: 17px;
    line-height: 1.65;
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
    caret-color: ${cores.douradoEscuro};

    @media (max-width: ${breakpoints.mobile}) {
      font-size: 16px;
    }
  }

  body.sem-rolagem {
    overflow: hidden;
  }

  ::selection {
    background: ${cores.douradoClaro};
    color: ${cores.preto};
  }

  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${cores.nude};
  }

  ::-webkit-scrollbar-thumb {
    background: ${cores.dourado};
    border-radius: 10px;
    border: 2px solid ${cores.nude};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${cores.douradoEscuro};
  }

  :focus-visible {
    outline: 2px solid ${cores.douradoEscuro};
    outline-offset: 3px;
    border-radius: 4px;
  }

  img {
    display: block;
    max-width: 100%;
  }

  a {
    color: inherit;
  }

  h1,
  h2,
  h3,
  h4,
  p,
  ol,
  ul,
  figure,
  blockquote {
    margin: 0;
  }

  ol,
  ul {
    padding: 0;
    list-style: none;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }

  section {
    position: relative;
  }

  .container {
    width: 100%;
    max-width: ${medidas.container};
    margin-inline: auto;
    padding-inline: clamp(20px, 5vw, 56px);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.001ms !important;
      animation-delay: 0s !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      transition-delay: 0s !important;
    }
  }
`

// Estilo dos títulos de seção (h2) do modelo
export const tituloSecao = `
  font-family: ${fontes.titulo};
  font-weight: 400;
  font-size: clamp(2.2rem, 4.6vw, 3.9rem);
  line-height: 1.08;
  letter-spacing: -0.012em;
  text-wrap: balance;
  color: ${cores.preto};

  em {
    font-style: italic;
    color: ${cores.douradoEscuro};
  }
`

export const textoApoio = `
  font-size: clamp(1.05rem, 1.4vw, 1.2rem);
  color: ${cores.texto};
  max-width: 56ch;
`

// Usuário pediu menos movimento?
export const reduzMovimento = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches
