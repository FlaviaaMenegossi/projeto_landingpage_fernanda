import * as S from './styles'

export type IconName =
  | 'arrow'
  | 'arrowUpRight'
  | 'check'
  | 'close'
  | 'trash'
  | 'plus'
  | 'heart'
  | 'instagram'
  | 'linkedin'
  | 'whatsapp'
  | 'mail'
  | 'sell'
  | 'target'
  | 'perf'
  | 'clinic'
  | 'people'
  | 'bulb'
  | 'layers'
  | 'network'
  | 'calendar'

// Traço 1.5 em grade de 24px, como no modelo
const desenhos: Record<IconName, JSX.Element> = {
  arrow: (
    <>
      <path d="M4.5 12h15" />
      <path d="M13.5 6l6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17L17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  trash: <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />,
  plus: <path d="M12 5v14M5 12h14" />,
  heart: (
    <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
      <path d="M8 10.5V16.5" />
      <path d="M8 7.5v.01" />
      <path d="M11.5 16.5v-6" />
      <path d="M11.5 13.3c0-1.7 1.1-2.8 2.5-2.8s2.4 1 2.4 2.8v3.2" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20.2l1.3-3.9A8.3 8.3 0 1 1 8.4 19.3L4 20.2z" />
      <path d="M9.2 8.3c-.4 2.9 3.4 6.8 6.5 6.4l.8-1.5-2-1.1-1 .9a4.6 4.6 0 0 1-2.4-2.4l.9-1-1.1-2-1.7.7z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.8 6.8l8.2 6 8.2-6" />
    </>
  ),
  sell: (
    <>
      <path d="M7.5 20V4.5" />
      <path d="M3.5 8.5l4-4 4 4" />
      <path d="M16.5 4v15.5" />
      <path d="M12.5 15.5l4 4 4-4" />
    </>
  ),
  target: (
    <>
      <circle cx="11" cy="13" r="8" />
      <circle cx="11" cy="13" r="4" />
      <path d="M11 13l8.5-8.5" />
      <path d="M16.5 4.5h3v3" />
    </>
  ),
  perf: (
    <>
      <path d="M3.5 16.5l5-5 3.5 3 8-8" />
      <path d="M15 6.5h5v5" />
      <path d="M3.5 20.5h17" />
    </>
  ),
  clinic: (
    <>
      <path d="M4.5 20.5V9l7.5-5 7.5 5v11.5" />
      <path d="M9.5 20.5v-5h5v5" />
      <path d="M3 20.5h18" />
      <path d="M12 8.5v3.5M10.25 10.25h3.5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 20c.6-3.4 2.8-5.5 5.5-5.5s4.9 2.1 5.5 5.5" />
      <path d="M15.5 5.6a3 3 0 0 1 0 5.8" />
      <path d="M17.3 14.8c1.7.7 2.8 2.5 3.2 5.2" />
    </>
  ),
  bulb: (
    <>
      <path d="M9.5 18h5" />
      <path d="M10.5 21h3" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.2 1.1 2V16h5v-.2c0-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8 12 3.5z" />
      <path d="M3.5 12.2l8.5 4.5 8.5-4.5" />
      <path d="M3.5 16.2l8.5 4.5 8.5-4.5" />
    </>
  ),
  network: (
    <>
      <circle cx="5.5" cy="12" r="2.5" />
      <circle cx="18.5" cy="5.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
      <path d="M7.7 10.9l8.6-4.3M7.7 13.1l8.6 4.3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14.5h3" />
    </>
  )
}

type Props = {
  name: IconName
  size?: number
  className?: string
}

const Icon = ({ name, size = 20, className }: Props) => (
  <S.Svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {desenhos[name]}
  </S.Svg>
)

export default Icon
