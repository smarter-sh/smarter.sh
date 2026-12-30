import { hostingJobs } from '../../data'

// The picture of self-hosting: Smarter does the three hard jobs of running an open-weight model, and
// all of it stays inside your own infrastructure, whose edge is a ring of wagons, slowly circling. It
// is drawn as the other two steps' pictures are (ProxyRoute.jsx, BuildingBlocks.jsx), with as little detail.
const WIDTH = 124
const HEIGHT = 62
const PITCH_X = 134
const JOBS_Y = 168

const OwnInfrastructure = () => (
  <figure className="home-blocks">
    <svg viewBox="0 0 440 332" aria-hidden="true" focusable="false">
      {/* pathLength makes 24 wagons of 10, however long the edge is */}
      <rect
        className="home-wagons"
        x="4"
        y="4"
        width="432"
        height="324"
        rx="44"
        pathLength="240"
      />
      {hostingJobs.map((job, idx) => (
        <path
          key={job}
          className="home-blocks-line"
          d={`M${24 + PITCH_X * idx + WIDTH / 2} 98V${JOBS_Y}`}
          pathLength="1"
        />
      ))}
      <g className="home-blocks-drop" style={{ '--i': 0 }}>
        <rect
          className="home-blocks-builder"
          x="24"
          y="36"
          width="392"
          height={HEIGHT}
          rx="12"
        />
        <text className="home-block-name home-blocks-builder-name" x="220" y="73">
          Smarter
        </text>
      </g>
      {hostingJobs.map((job, idx) => {
        const x = 24 + PITCH_X * idx
        return (
          <g key={job}>
            <g className="home-blocks-drop home-a-green" style={{ '--i': idx + 1 }}>
              <rect
                className="home-block-tile"
                x={x}
                y={JOBS_Y}
                width={WIDTH}
                height={HEIGHT}
                rx="10"
              />
              <text
                className="home-block-name"
                x={x + WIDTH / 2}
                y={JOBS_Y + HEIGHT / 2 + 5.5}
              >
                {job}
              </text>
            </g>
            {/* done, one job after another, once the lines have reached them */}
            <g className="home-job-done" style={{ '--i': idx }}>
              <circle cx={x + WIDTH / 2} cy={JOBS_Y + HEIGHT} r="11" />
              <path d={`M${x + WIDTH / 2 - 5} ${JOBS_Y + HEIGHT}l3.5 4 6.5-7.5`} />
            </g>
          </g>
        )
      })}
      <text className="home-block-name home-wagons-name" x="220" y="290">
        Your infrastructure
      </text>
    </svg>
    {/* the picture in words, for screen readers */}
    <figcaption className="visually-hidden">
      Inside your own infrastructure, Smarter sets up everything that an open-weight model
      needs: {hostingJobs.join(', ')}.
    </figcaption>
  </figure>
)
export default OwnInfrastructure
