import { APP_BUILDER_DOCS } from '@/common/constants'
import { Panel, rise } from './Blocks'
import BuildingBlocks from './BuildingBlocks'

// The project's second message, and its second flagship product: Smarter App Builder, which makes new
// applications out of Smarter's building blocks. It is step two, a card like step one's above it
// (TakeControl.jsx), with its words on the left and its picture on the right, as the cover has.
const BuildYourOwn = () => (
  <Panel
    id="what-you-build"
    kicker="Step two"
    title="Empower your team to build their own solutions"
    subtitle="Tell Smarter App Builder what you need. It chooses the architectural building blocks, configures them, and brings your app to life."
    innerClassName="home-build"
  >
    <BuildingBlocks />
    <div className="home-cover-buttons home-rise" style={rise(2)}>
      <a
        href={APP_BUILDER_DOCS}
        target="_blank"
        rel="noopener noreferrer"
        className="home-dark-btn home-dark-btn-brand"
      >
        Read about App Builder
      </a>
    </div>
  </Panel>
)
export default BuildYourOwn
