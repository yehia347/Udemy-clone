import React from 'react'
import { essentialSkills } from '../data/data'

function EssentialSkills() {
  return (
    <section className="essential-skills">
      <div className="container">
        <div className="essential-skills-content">
          <div className="essential-skills-text">
            <h2 className="section-title">Learn essential career and life skills</h2>
            <p className="section-description">Udemy helps you build in-demand skills fast and advance your career in a changing job market.</p>
          </div>
          <div className="essential-skills-cards">
            {essentialSkills.map(skill => (
              <div key={skill.id} className="skill-card">
                <div 
                  className={`skill-card-image skill-card-${skill.illustration}`}
                  style={{ 
                    backgroundImage: `url('${skill.backgroundImage}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
                </div>
                <div className="skill-card-content">
                  <div className="skill-card-stats">
                    <span className="skill-card-students">{skill.students}</span>
                    <svg className="students-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M8 8C9.65685 8 11 6.65685 11 5C11 3.34315 9.65685 2 8 2C6.34315 2 5 3.34315 5 5C5 6.65685 6.34315 8 8 8Z" fill="currentColor"/>
                      <path d="M8 9C5.23858 9 3 11.2386 3 14V15H13V14C13 11.2386 10.7614 9 8 9Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <h3 className="skill-card-title">{skill.title}</h3>
                  <div className="skill-card-arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default EssentialSkills

