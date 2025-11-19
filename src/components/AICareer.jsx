import React from 'react'
import { aiFeatures } from '../data/data'

function AICareer() {
  return (
    <section className="ai-career">
      <div className="ai-career-container">
        <div className="ai-career-content">
          <div className="ai-career-left">
            <h2 className="ai-career-title">Reimagine your career in the AI era</h2>
            <p className="ai-career-description">Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.</p>
            <ul className="ai-features">
              {aiFeatures.map(feature => (
                <li key={feature.id} className="ai-feature">
                  <span className="ai-feature-icon">{feature.icon}</span>
                  <span>{feature.text}</span>
                </li>
              ))}
            </ul>
            <button className="ai-career-btn">Learn more</button>
            <p className="pricing-text">Starting at E£204.00/month</p>
          </div>
          <div className="ai-career-right">
            <img src="/ai-career@1x.webp" alt="AI Career" className="ai-career-image" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default AICareer

