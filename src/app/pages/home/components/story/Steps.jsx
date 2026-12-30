import { useEffect, useState } from 'react'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { cn } from '@/helpers/cn'
import BuildYourOwn from './BuildYourOwn'
import SelfHost from './SelfHost'
import TakeControl from './TakeControl'
import { useInView, useReducedMotion } from './motion'

// The project's three messages, in their order, as the tabs of one window.
const steps = [
  { id: 'step-1', label: 'Step 1', accent: 'amber', Step: TakeControl },
  { id: 'step-2', label: 'Step 2', accent: 'purple', Step: BuildYourOwn },
  { id: 'step-3', label: 'Step 3', accent: 'green', Step: SelfHost },
]

// The window moves on to the next step by itself. The timer is the line that fills up on the
// selected tab, a css animation (story.css) whose end selects the next one, so what the visitor sees
// and when it happens can't disagree. It waits while the window is off screen, or the visitor
// points at a step or has the keyboard's focus in it, and stops for good when they choose a tab.
// Someone who asked their system for less motion gets plain tabs.
const Steps = () => {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  // not in the pre-rendered page, whose animation could end before React is there to hear it
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const reduced = useReducedMotion()
  const [ref, view] = useInView(0.4)

  const choose = (index) => {
    setPlaying(false)
    setActive(index)
  }
  // the arrow keys, Home and End move between the tabs, as in the WAI-ARIA tabs pattern
  const onKeyDown = (event) => {
    const next = {
      ArrowRight: (active + 1) % steps.length,
      ArrowLeft: (active - 1 + steps.length) % steps.length,
      Home: 0,
      End: steps.length - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    choose(next)
    document.getElementById(`${steps[next].id}-tab`)?.focus()
  }
  // a finger has no hover: a tap would otherwise hold the timer until the next tap elsewhere
  const hold = {
    onPointerEnter: (event) => event.pointerType !== 'touch' && setHovered(true),
    onPointerLeave: () => setHovered(false),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  }
  const waiting = hovered || focused || !view.visible

  return (
    <div id="take-control" ref={ref} className="home-dark home-steps">
      <div className="home-steps-bar">
        <div
          role="tablist"
          aria-label="Smarter in three steps"
          className="home-steps-tabs"
          onKeyDown={onKeyDown}
          {...hold}
        >
          {steps.map(({ id, label, accent }, index) => (
            <button
              key={id}
              id={`${id}-tab`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${id}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => choose(index)}
              className={cn('home-steps-tab', `home-a-${accent}`)}
            >
              {label}
              {ready && playing && !reduced && index === active && (
                <i
                  className={cn('home-steps-timer', waiting && 'is-waiting')}
                  aria-hidden="true"
                  onAnimationEnd={() => setActive((active + 1) % steps.length)}
                />
              )}
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            className="home-steps-play"
            aria-label={playing ? 'Pause the steps' : 'Play the steps'}
            onClick={() => setPlaying(!playing)}
          >
            <IconifyIcon
              icon={playing ? 'lucide:pause' : 'lucide:play'}
              width={16}
              height={16}
            />
          </button>
        )}
      </div>
      {/* the steps share one place, so the window is as tall as the tallest and never jumps */}
      <div className="home-steps-panels" {...hold}>
        {steps.map(({ id, Step }, index) => (
          <div
            key={id}
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab`}
            hidden={index !== active}
          >
            <Step active={index === active} />
          </div>
        ))}
      </div>
    </div>
  )
}
export default Steps
