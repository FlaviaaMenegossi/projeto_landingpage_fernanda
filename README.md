# Landing page · Fernanda Menegossi

Site pessoal da **Fernanda Menegossi**, Especialista em Negócios Aesthetic com 16 anos de experiência na área comercial do mercado estético. Ele apresenta a trajetória dela, os resultados e as frentes de atuação, e leva o visitante a entrar em contato.

**[Ver o site no ar](https://projeto-landingpage-fernanda.vercel.app)**

![Página inicial do site](docs/preview.jpg)

## Sobre o projeto

Projeto feito do zero, da direção visual ao deploy. A identidade usa tons de pérola, nude e dourado, com tipografia serifada nos títulos, para combinar com o posicionamento premium do mercado estético. Todo o conteúdo foi conferido com o perfil profissional dela no LinkedIn.

### Seções

- **Hero:** apresentação com foto, um gráfico em SVG e etiquetas com parallax.
- **Sobre:** foto revelada em formato de arco ao rolar a página, os três pilares do trabalho e uma assinatura.
- **Resultados:** uma curva desenhada conforme a rolagem e contadores animados (16 anos, 153%, 3.8x, +600%).
- **Trajetória:** uma escada de carreira de 2011 até hoje, com a linha em degraus traçada em SVG.
- **Frase de destaque:** revelação palavra por palavra.
- **Método:** abas acessíveis (Presença, Leitura, Conexão, Execução).
- **Atuação:** seis frentes carregadas de uma API. O visitante marca os temas que quer conversar e eles vão para uma página de conversa.
- **Contato:** canais diretos (Instagram, LinkedIn, WhatsApp) e um formulário com validação.

## Tecnologias

- **React 18** e **TypeScript**
- **styled-components** para os estilos, com design tokens centralizados (cores, fontes, breakpoints e animações)
- **Redux Toolkit** e **RTK Query** para o estado global (temas escolhidos) e a busca das áreas de atuação
- **React Router** (`/`, `/conversa` e a página 404) e **react-router-hash-link** para a navegação entre seções
- **Formik** e **Yup** para o formulário, com máscara de telefone e mensagens de erro
- **ESLint** e **Prettier** para o padrão de código
- Deploy na **Vercel**

## Destaques técnicos

- **Animações guiadas pela rolagem**, feitas sem bibliotecas externas: hooks próprios (`useInView`, `useAoRolar`, `useSecaoAtiva`) com `IntersectionObserver` e `requestAnimationFrame`.
- **Acessibilidade:** link "pular para o conteúdo", foco visível, abas navegáveis pelo teclado, `aria-*` nos campos e respeito à preferência `prefers-reduced-motion`.
- **Responsivo** do celular ao desktop. Os efeitos de cursor só ligam em dispositivos com mouse.
- **Menu inteligente:** destaca a seção que está na tela e mostra uma barra de progresso da leitura.

## Como rodar

```bash
git clone https://github.com/FlaviaaMenegossi/projeto_landingpage_fernanda.git
cd projeto_landingpage_fernanda
npm install
npm start
```

Ele abre em `http://localhost:3000`. Outros comandos:

```bash
npm run build   # gera a versão de produção na pasta build
npm run lint    # verifica o padrão do código
```

## Estrutura

```
src/
├── components/   # seções e componentes reutilizáveis (Button, Field, Icon, Reveal...)
├── pages/        # Home, Conversa e NotFound
├── hooks/        # hooks de rolagem e visibilidade
├── services/     # API com RTK Query
├── store/        # Redux (temas escolhidos pelo visitante)
├── utils/        # contatos, navegação e máscaras
└── styles.ts     # design tokens e estilos globais
public/
└── api/areas.json  # dados das áreas de atuação
```

## Autoria

Desenvolvido por **[Flávia Menegossi](https://github.com/FlaviaaMenegossi)**.

Fotos e conteúdo pertencem a Fernanda Menegossi e são usados com autorização.
