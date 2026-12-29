import { blockFamilies } from '../../data'

// The picture of Smarter App Builder: it sets your application on top of a pyramid of building
// blocks, one for each family of Smarter's resources. It has step one's dark tiles and amber box, and
// a glowing line in the brand's orange, like the loop in the explainer video. It says as little as it
// can, in words large enough to read on a phone, so one drawing serves every width.
const WIDTH = 140
const HEIGHT = 62
const PITCH_X = 148
const PITCH_Y = 72

// where the five families stand, in blockFamilies' order: three on the ground, then two
const PLACES = [
  { x: 2 + PITCH_X * 2, y: 122 + PITCH_Y * 2 },
  { x: 2 + PITCH_X, y: 122 + PITCH_Y * 2 },
  { x: 2, y: 122 + PITCH_Y * 2 },
  { x: 2 + PITCH_X * 1.5, y: 122 + PITCH_Y },
  { x: 2 + PITCH_X * 0.5, y: 122 + PITCH_Y },
]

// A block: a dark tile with two studs on top in its accent.
const Block = ({ name, x, y }) => (
  <g>
    {[0.28, 0.72].map((at) => (
      <rect
        key={at}
        className="home-block-stud"
        x={x + WIDTH * at - 11}
        y={y - 5}
        width="22"
        height="10"
        rx="2.5"
      />
    ))}
    <rect className="home-block-tile" x={x} y={y} width={WIDTH} height={HEIGHT} rx="10" />
    <text className="home-block-name" x={x + WIDTH / 2} y={y + HEIGHT / 2 + 5.5}>
      {name}
    </text>
  </g>
)

const BuildingBlocks = () => (
  <figure className="home-blocks">
    <svg viewBox="0 0 440 332" aria-hidden="true" focusable="false">
      <path className="home-blocks-line" d="M220 64V122" pathLength="1" />
      <rect
        className="home-blocks-builder"
        x="112"
        y="2"
        width="216"
        height="62"
        rx="12"
      />
      <text className="home-block-name home-blocks-builder-name" x="220" y="39">
        Smarter App Builder
      </text>
      {blockFamilies.map((family, idx) => (
        <g
          key={family.name}
          className={`home-blocks-drop home-a-${family.accent}`}
          style={{ '--i': idx }}
        >
          <Block name={family.name} {...PLACES[idx]} />
        </g>
      ))}
      {/* without studs: nothing goes on top of it */}
      <g className="home-blocks-drop" style={{ '--i': blockFamilies.length + 1 }}>
        <rect
          className="home-blocks-app"
          x={2 + PITCH_X}
          y="122"
          width={WIDTH}
          height={HEIGHT}
          rx="10"
        />
        <text className="home-block-name" x="220" y="158.5">
          Your app
        </text>
      </g>
    </svg>
    {/* the picture in words, for screen readers, with the kinds in each family */}
    <figcaption className="visually-hidden">
      <p>
        Smarter App Builder sets your application on top of building blocks. Each block is
        a family of Smarter resources:
      </p>
      <ul>
        {blockFamilies.map((family) => (
          <li key={family.name}>
            {family.name}: {family.kinds.join(', ')}
          </li>
        ))}
      </ul>
    </figcaption>
  </figure>
)
export default BuildingBlocks
