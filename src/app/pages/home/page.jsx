import {
  DidYouKnow as DidYouKnowWidget,
  Extensions as ExtensionsWidget,
  Instructors as InstructorsWidget,
} from '@smarter.sh/ui-widgets'
import PageShell from '@/components/site/PageShell'
import { ConsoleDashboard } from '@/components/site/ConsoleCard'
import Cover from './components/story/Cover'
import TakeControl from './components/story/TakeControl'
import Chapter from './components/Chapter'
import Video from './components/story/Video'
import { WorksWith } from './components/Story'
import TryIt from './components/TryIt'
import { SafeByDefault, WhatYouBuild } from './components/Governance'
import ThirtyDays from './components/story/ThirtyDays'
import { WhoItsFor, WhyOpenSource } from './components/Adoption'
import Faqs from './components/story/Faqs'
import './home.css'
import './story.css'

// The landing page. It opens with the cover of the Smarter pitch deck, a dark band as wide as the
// window, then lays out as the Smarter web console's dashboard, in its default light mode: rows of
// cards on the console's grid, with the console's own widgets (@smarter.sh/ui-widgets) where the
// story calls for them. Below the cover, as below the console's title, is the fact of the day: the
// same Did you know? fact that the console shows today, then the Smarter Proxy Service, the project's
// first message. A light band as wide as the window (Chapter) sets that message apart from the second
// one, building new applications, which opens with the five-minute explainer video. The cards after it
// show the solution at work, then the project itself. Where the deck pictures a point the page makes, the card is a dark one in
// the deck's look (components/story/, story.css).
const Home = () => {
  return (
    <PageShell>
      <Cover />
      <ConsoleDashboard className="home home-after-cover">
        <div className="row g-5 g-xl-10">
          <div className="col-12">
            <DidYouKnowWidget />
          </div>
          {/* first, control of the AI that the organization already runs */}
          <div className="col-12">
            <TakeControl />
          </div>
          {/* the break: from control of existing AI to building new applications */}
          <div className="col-12">
            <Chapter />
          </div>
          {/* the problem and the solution, in five minutes of video */}
          <div className="col-12">
            <Video />
          </div>
          {/* the solution at work: what people build, then how they learn to */}
          <div className="col-xl-6">
            <WhatYouBuild />
          </div>
          <InstructorsWidget className="col-xl-6" />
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
