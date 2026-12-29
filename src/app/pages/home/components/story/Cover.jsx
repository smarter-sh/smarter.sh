import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { SLACK } from '@/common/constants'
import { highlights } from '../../data'
import { Panel, rise } from './Blocks'
import Video from './Video'

// The landing page's first screen, in the look of the pitch deck's cover: the headline word by
// word, three words, and the explainer video, in a band as wide as the window. The two flagship
// products are introduced below it, in the page's order: Smarter Proxy Service, then App Builder.
const Cover = () => (
  <Panel id="home" label="The Smarter Project" bleed innerClassName="home-cover">
    <div>
      <p className="home-kick home-k-amber home-rise" style={rise(0)}>
        The Smarter Project
      </p>
      <h1 className="home-cover-title">
        <span style={rise(0)}>Take control</span> <span style={rise(1)}>of</span>{' '}
        <span style={rise(2)}>your AI</span>
      </h1>
      <p className="home-cover-tag">
        <span className="home-c-green" style={rise(0)}>
          Simple.
        </span>{' '}
        <span className="home-c-build" style={rise(1)}>
          Fast.
        </span>{' '}
        <span className="home-c-blue" style={rise(2)}>
          Free.
        </span>
      </p>
      <ul className="home-cover-highlights home-rise" style={rise(12)}>
        {highlights.map((item) => (
          <li key={item.text}>
            <IconifyIcon icon={item.icon} width={16} height={16} />
            {item.text}
          </li>
        ))}
      </ul>
      <div className="home-cover-buttons home-rise" style={rise(14)}>
        <a href="#take-control" className="home-dark-btn home-dark-btn-brand">
          See how it works
        </a>
        <a href="#try-it" className="home-dark-btn home-dark-btn-light">
          Try it out
        </a>
        <a
          href={SLACK}
          target="_blank"
          rel="noopener noreferrer"
          className="home-dark-btn home-dark-btn-slack"
        >
          <IconifyIcon icon="simple-icons:slack" width={16} height={16} />
          Join us on Slack
        </a>
      </div>
    </div>
    <Video />
  </Panel>
)
export default Cover
