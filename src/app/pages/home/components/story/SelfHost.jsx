import { LLMHOST_DOCS } from '@/common/constants'
import { Panel, rise } from './Blocks'
import OwnInfrastructure from './OwnInfrastructure'

// The project's third message: running open-weight models on your own infrastructure, which is hard
// without Smarter and simple with it. The claims are what an LLMHost does when it is deployed: it adds
// the node, runs the inference engine and downloads the weights. It is step three, a card like the
// two above it (TakeControl.jsx, BuildYourOwn.jsx).
const SelfHost = () => (
  <Panel
    id="self-host"
    kicker="Step three"
    title="Circle the wagons with your own infrastructure"
    subtitle="Running your own AI model is hard work. With Smarter, you just pick an open-weight model. It sets up the servers, installs the software and downloads the model for you. And App Builder can configure everything for you, and give you open-weight model recommendations."
    innerClassName="home-build"
  >
    <OwnInfrastructure />
    <div className="home-cover-buttons home-rise" style={rise(2)}>
      <a
        href={LLMHOST_DOCS}
        target="_blank"
        rel="noopener noreferrer"
        className="home-dark-btn home-dark-btn-brand"
      >
        Read about self-hosting
      </a>
    </div>
  </Panel>
)
export default SelfHost
