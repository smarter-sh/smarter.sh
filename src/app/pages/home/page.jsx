import {
  DidYouKnow as DidYouKnowWidget,
  Extensions as ExtensionsWidget,
  Instructors as InstructorsWidget,
} from '@smarter.sh/ui-widgets'
import PageShell from '@/components/site/PageShell'
import { ConsoleDashboard } from '@/components/site/ConsoleCard'
import Cover from './components/story/Cover'
import Steps from './components/story/Steps'
import { WorksWith } from './components/Story'
import TryIt from './components/TryIt'
import SafeByDefault from './components/story/SafeByDefault'
import ThirtyDays from './components/story/ThirtyDays'
import { WhoItsFor, WhyOpenSource } from './components/Adoption'
import Faqs from './components/story/Faqs'
import './home.css'
import './story.css'

// The landing page. It opens with the cover of the Smarter pitch deck, a dark band as wide as the
// window, with the five-minute explainer video on its right, then lays out as the Smarter web
// console's dashboard, in its default light mode: rows of cards on the console's grid, with the
// console's own widgets (@smarter.sh/ui-widgets) where the story calls for them. Below the cover, as
// below the console's title, is the fact of the day: the same Did you know? fact that the console
// shows today, then the project's three messages in one window of tabs: the Smarter Proxy Service,
// building new applications with Smarter App Builder, and running open-weight models on your own
// infrastructure. The cards after it show the solution at work, then the project itself. Where the
// deck pictures a point the page makes, the card is a dark one in the deck's look
// (components/story/, story.css).
const Home = () => {
  return (
    <PageShell>
      <Cover />
      <ConsoleDashboard className="home home-after-cover">
        <div className="row g-5 g-xl-10">
          <div className="col-12">
            <DidYouKnowWidget />
          </div>
          {/* the three steps, one tab each: control of the AI that the organization already runs, new
              applications from App Builder, and AI models on its own infrastructure */}
          <div className="col-12">
            <Steps />
          </div>
          {/* how people learn to, then the solution at work */}
          <InstructorsWidget className="col-12" />
          <TryIt />
          <div className="col-xl-6">
            <SafeByDefault />
          </div>
          <div id="extend" className="col-xl-6">
            <ExtensionsWidget />
          </div>
          {/* the project: what it works with, how it's licensed and run, who it's for */}
          <WorksWith />
          <WhyOpenSource />
          <WhoItsFor />
          <div className="col-12">
            <Faqs />
          </div>
          <div className="col-12">
            <ThirtyDays />
          </div>
        </div>
      </ConsoleDashboard>
    </PageShell>
  )
}
export default Home
