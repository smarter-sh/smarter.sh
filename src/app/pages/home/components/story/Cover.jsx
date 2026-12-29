import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { SLACK } from '@/common/constants'
import { highlights, products } from '../../data'
import { Panel, rise, usePanel } from './Blocks'
import { useCanvasScene } from './motion'
import { loopScene } from './scenes'

const LOOP_WORDS = ['Learn', 'Build', 'Govern']

// The Smarter loop, drawing itself while its panel is on screen: people flow around it from
// learning to building to governing.
const Loop = () => {
  const { visible } = usePanel()
  const ref = useCanvasScene((w, h) => loopScene(w, h, { words: LOOP_WORDS }), visible)
  return (
    <canvas
      ref={ref}
      className="home-loop"
      role="img"
      aria-label="The Smarter loop: learn, build, govern"
    />
  )
}

// The landing page's first screen, in the look of the pitch deck's cover: the headline word by
// word, three words, the two flagship products, and the loop, in a band as wide as the window. The
// Smarter Proxy Service, for the AI that an organization already runs, comes before Smarter App
// Builder, for new applications: the order of the page.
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
      <ul
        className="home-cover-products home-rise"
        style={rise(10)}
        aria-label="Our two flagship products"
      >
        {products.map((product) => (
          <li key={product.name} className={`home-a-${product.accent}`}>
            <a href={product.href}>
              <IconifyIcon icon={product.icon} width={22} height={22} />
              <b>{product.name}</b>
              <span>{product.text}</span>
            </a>
          </li>
        ))}
      </ul>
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
    <Loop />
  </Panel>
)
export default Cover
