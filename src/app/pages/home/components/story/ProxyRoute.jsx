import { proxyProviders, proxyTeams } from '../../data'

// The picture of the Smarter Proxy Service: every application's AI traffic goes through one box on
// its way to the providers. It is drawn as App Builder's picture is (BuildingBlocks.jsx), with the
// same tiles and amber box, and as little detail: three names a side stand for all of
// them, in words large enough to read on a phone, so one drawing serves every width.
const WIDTH = 140
const HEIGHT = 62
const PITCH_X = 148
const PROXY_Y = 135
const PROVIDERS_Y = 268

// A row of three tiles. They appear in order, from the first one's --i.
const Row = ({ items, y, from }) =>
  items.map((item, idx) => (
    <g
      key={item.name}
      className={`home-blocks-drop home-a-${item.accent}`}
      style={{ '--i': from + idx }}
    >
      <rect
        className="home-block-tile"
        x={2 + PITCH_X * idx}
        y={y}
        width={WIDTH}
        height={HEIGHT}
        rx="10"
      />
      <text
        className="home-block-name"
        x={2 + PITCH_X * idx + WIDTH / 2}
        y={y + HEIGHT / 2 + 5.5}
      >
        {item.name}
      </text>
    </g>
  ))

// The lines straight down from a row of tiles to the next, one under each tile's middle: a faint
// path, and the requests that flow along it, glowing in the line's accent.
const Lines = ({ accents, from, to }) =>
  accents.map((accent, idx) => {
    const d = `M${2 + PITCH_X * idx + WIDTH / 2} ${from}V${to}`
    return (
      <g key={idx} className={`home-flow home-a-${accent}`}>
        <path className="home-flow-path" d={d} />
        <path className="home-flow-requests" d={d} />
      </g>
    )
  })

const ProxyRoute = () => (
  <figure className="home-blocks">
    <svg viewBox="0 0 440 332" aria-hidden="true" focusable="false">
      <Lines
        accents={proxyTeams.map((team) => team.accent)}
        from={2 + HEIGHT}
        to={PROXY_Y}
      />
      <Lines
        accents={proxyProviders.map(() => 'amber')}
        from={PROXY_Y + HEIGHT}
        to={PROVIDERS_Y}
      />
      <Row items={proxyTeams} y={2} from={0} />
      <g className="home-blocks-drop" style={{ '--i': 3 }}>
        <rect
          className="home-blocks-builder"
          x="2"
          y={PROXY_Y}
          width="436"
          height={HEIGHT}
          rx="12"
        />
        <text
          className="home-block-name home-blocks-builder-name"
          x="220"
          y={PROXY_Y + 37}
        >
          Smarter Proxy Service
        </text>
      </g>
      <Row items={proxyProviders} y={PROVIDERS_Y} from={4} />
    </svg>
    {/* the picture in words, for screen readers */}
    <figcaption className="visually-hidden">
      <p>
        Every request from your applications goes through the Smarter Proxy Service on its
        way to your AI providers.
      </p>
      <ul aria-label="Your applications">
        {proxyTeams.map((team) => (
          <li key={team.name}>{team.name}</li>
        ))}
      </ul>
      <ul aria-label="Your AI providers">
        {proxyProviders.map((provider) => (
          <li key={provider.name}>{provider.name}</li>
        ))}
      </ul>
    </figcaption>
  </figure>
)
export default ProxyRoute
