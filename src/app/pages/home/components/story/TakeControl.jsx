import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { PROXY_DOCS, PROXY_GETTING_STARTED } from '@/common/constants'
import { proxyControls, proxyProviders, proxyTeams } from '../../data'
import { Check, Panel, rise } from './Blocks'

// The lines between a column of four names and the proxy, as percentages of the drawing: the middle
// of each row, and the middle of the proxy. The svg stretches to the space between the columns.
const ROWS = [11, 37, 63, 89]
const lineFrom = (y) => `M0 ${y} C50 ${y} 50 50 100 50`
const lineTo = (y) => `M0 50 C50 50 50 ${y} 100 ${y}`

const Lines = ({ path, accents }) => (
  <svg
    className="home-route-lines"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    {ROWS.map((y, idx) => (
      <g key={y} className={`home-a-${accents[idx]}`}>
        <path d={path(y)} />
        <path d={path(y)} className="home-route-flow" />
      </g>
    ))}
  </svg>
)

// Every team's AI traffic takes one route, through the proxy: the picture of the docs' Smarter Proxy
// page, side by side on a wide screen and top to bottom on a phone.
const Route = () => (
  <div className="home-route home-rise" style={rise(1)}>
    <div>
      <p className="home-dark-label">Your applications</p>
      <ul aria-label="Your applications">
        {proxyTeams.map((team) => (
          <li key={team.name} className={`home-a-${team.accent}`}>
            <IconifyIcon icon={team.icon} width={18} height={18} />
            {team.name}
          </li>
        ))}
      </ul>
    </div>
    <Lines path={lineFrom} accents={proxyTeams.map((team) => team.accent)} />
    <div className="home-route-proxy">
      <IconifyIcon icon="lucide:shield-check" width={30} height={30} />
      <b>Smarter Proxy Service</b>
      <span>Keys, budgets, guardrails and records in one place</span>
    </div>
    <Lines path={lineTo} accents={proxyProviders.map(() => 'amber')} />
    <div>
      <p className="home-dark-label">Your AI providers</p>
      <ul aria-label="Your AI providers">
        {proxyProviders.map((provider) => (
          <li key={provider.name}>
            <IconifyIcon icon={provider.icon} width={18} height={18} />
            {provider.name}
          </li>
        ))}
      </ul>
    </div>
  </div>
)

// The project's first message: the Smarter Proxy Service, which puts the AI applications that an
// organization already runs under its control. It is step one; step two, building new ones, starts at the
// break below it (Chapter.jsx).
const TakeControl = () => (
  <Panel
    id="take-control"
    kicker="Step one"
    title="Take control of the AI already running in your organization"
    subtitle="Smarter Proxy Service is the quickest way to do it. It moves OpenAI, Anthropic, Gemini and other providers behind a single checkpoint, with budgets, guardrails and an audit trail. Each application changes two settings: the address it calls and the key it sends."
  >
    <Route />
    <ul className="home-safety">
      {proxyControls.map((item, idx) => (
        <li key={item.title} className="home-a-amber home-rise" style={rise(idx + 2)}>
          <Check />
          <div>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              {item.title}
            </a>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
    <div className="home-control-next home-rise" style={rise(6)}>
      <p>You can install Smarter for the Proxy alone. Build on it when you’re ready.</p>
      <div className="home-cover-buttons">
        <a
          href={PROXY_GETTING_STARTED}
          target="_blank"
          rel="noopener noreferrer"
          className="home-dark-btn home-dark-btn-brand"
        >
          Get started with the Proxy
        </a>
        <a
          href={PROXY_DOCS}
          target="_blank"
          rel="noopener noreferrer"
          className="home-dark-btn home-dark-btn-light"
        >
          Read the documentation
        </a>
      </div>
    </div>
  </Panel>
)
export default TakeControl
