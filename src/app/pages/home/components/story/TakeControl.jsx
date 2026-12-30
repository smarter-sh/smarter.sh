import { PROXY_DOCS } from '@/common/constants'
import { Panel, rise } from './Blocks'
import ProxyRoute from './ProxyRoute'

// The project's first message: the Smarter Proxy Service, which puts the AI applications that an
// organization already runs under its control. It is step one; step two, building new ones, is
// the card below it (BuildYourOwn.jsx), laid out the same way. It only says what the Proxy is, for
// someone on their first visit: one sentence, one picture and one button. The details are in the docs.
const TakeControl = () => (
  <Panel
    id="take-control"
    kicker="Step one"
    title="Take control of the AI already running in your organization"
    subtitle="Smarter Proxy Service sits between your applications and the AI they use, so you control it all from one place."
    innerClassName="home-build"
  >
    <ProxyRoute />
    <div className="home-cover-buttons home-rise" style={rise(2)}>
      <a
        href={PROXY_DOCS}
        target="_blank"
        rel="noopener noreferrer"
        className="home-dark-btn home-dark-btn-brand"
      >
        Read about the Proxy
      </a>
    </div>
  </Panel>
)
export default TakeControl
