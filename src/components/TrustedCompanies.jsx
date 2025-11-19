import React from 'react'
import { trustedCompanies } from '../data/data'

function TrustedCompanies() {
  return (
    <section className="trusted-companies">
      <div className="container">
        <p className="trusted-text">Trusted by companies of all sizes</p>
        <div className="companies-grid">
          {trustedCompanies.map(company => (
            <div key={company.id} className="company-logo">
              {company.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedCompanies

