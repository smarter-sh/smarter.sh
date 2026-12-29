import { EXPLAINER_VIDEO_EMBED } from '@/common/constants'
import { rise } from './Blocks'

// The five-minute explainer video, on the right of the cover: the problem, then the solution, told
// without technical jargon. The player is YouTube's privacy-enhanced one, and loads lazily, because
// on a phone it is below the first screen.
const Video = () => (
  <div className="home-video home-rise" style={rise(3)}>
    <iframe
      src={EXPLAINER_VIDEO_EMBED}
      title="The Smarter Project, in five minutes"
      loading="lazy"
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
)
export default Video
