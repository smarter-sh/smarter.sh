import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { ConsoleCard, Symbol, toneOf } from '@/components/site/ConsoleCard'
import { APP_BUILDER_DOCS } from '@/common/constants'
import { builderExamples, builderSteps } from '../data'

const stepTones = ['primary', 'success', 'info', 'warning']

// The project's second flagship product, Smarter App Builder: the four steps from a conversation to
// a working app, then the apps that organizations ask for first.
export const WhatYouBuild = () => (
  <ConsoleCard
    id="what-you-build"
    title="Smarter App Builder"
    subtitle="Build AI without engineers. Describe the application you need, and App Builder designs and builds it with you."
    bodyClassName="d-flex flex-column"
  >
    <ol className="row g-6 list-unstyled mb-0">
      {builderSteps.map((item, idx) => (
        <li key={item.title} className="col-sm-6">
          <div className="home-tile">
            <Symbol icon={item.icon} tone={stepTones[idx % stepTones.length]} />
            <h3 className="fs-5 fw-bold text-gray-900 mt-5 mb-2">{item.title}</h3>
            <p className="text-gray-700 fs-7 mb-0">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
    {/* at the card's foot, however tall the card beside it makes this one */}
    <div className="mt-auto pt-6">
      <p className="text-gray-700 fs-7 mb-4">
        <span className="fw-bold text-gray-900">What organizations ask for first:</span>{' '}
        {builderExamples.join(' · ')}
      </p>
      <a
        href={APP_BUILDER_DOCS}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm btn-primary"
      >
        Read about App Builder
      </a>
    </div>
  </ConsoleCard>
)

// Guardrails, secrets, budgets and records, which apply to every assistant: a dark card with the
// pitch deck's pipeline (story/SafeByDefault.jsx).
export { default as SafeByDefault } from './story/SafeByDefault'
