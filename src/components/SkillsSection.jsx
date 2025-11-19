import React, { useState } from 'react'
import { categoryTabs, coursesData } from '../data/data'

function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(1)
  const [hoveredCourseId, setHoveredCourseId] = useState(null)

  const handleCategoryClick = (categoryId) => {
    setActiveCategoryId(categoryId)
  }

  const activeCategory = categoryTabs.find(cat => cat.id === activeCategoryId)
  const courses = coursesData[activeCategoryId] || []

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const stars = []
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>)
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>)
    }
    const emptyStars = 5 - Math.ceil(rating)
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>)
    }
    return stars
  }

  return (
    <section className="skills-section">
      <div className="container">
        <h2 className="section-title">Skills to transform your career and life</h2>
        <p className="section-subtitle">From critical skills to technical topics, Udemy supports your professional development.</p>
        <div className="category-tabs">
          {categoryTabs.map(category => (
            <button
              key={category.id}
              className={`category-tab ${activeCategoryId === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
        <div className="courses-carousel-container">
          <div className="courses-carousel">
            {courses.map(course => (
              <div 
                key={course.id} 
                className="course-card-wrapper"
                onMouseEnter={() => setHoveredCourseId(course.id)}
                onMouseLeave={() => setHoveredCourseId(null)}
              >
                <div className="course-card">
                  <div className="course-image" style={{ backgroundImage: course.image ? `url(${course.image})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}></div>
                  {course.badge && (
                    <div className={`course-badge ${course.badge === 'Premium' ? 'premium' : ''}`}>
                      {course.badge}
                    </div>
                  )}
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-provider">{course.provider || course.instructor}</p>
                  <div className="course-rating">
                    <span className="rating-stars">{renderStars(course.rating)}</span>
                    <span className="rating-number">{course.rating}</span>
                    <span className="rating-count">({course.ratingCount.toLocaleString()})</span>
                  </div>
                  <div className="course-price-container">
                    <span className="course-price">£{course.price.toFixed(2)}</span>
                    <span className="course-original-price">£{course.originalPrice.toFixed(2)}</span>
                  </div>
                </div>
                {hoveredCourseId === course.id && (
                  <div className="course-popup">
                    <div className="course-popup-header">
                      <h3 className="course-popup-title">{course.title}</h3>
                      <div className="course-popup-badges">
                        {course.badge && (
                          <span className={`course-popup-badge ${course.badge === 'Premium' ? 'premium' : ''}`}>
                            {course.badge}
                          </span>
                        )}
                        {course.updated && <span className="course-popup-updated">Updated {course.updated}</span>}
                      </div>
                    </div>
                    <div className="course-popup-overview">
                      <span>{course.hours} total hours</span>
                      <span>•</span>
                      <span>{course.level}</span>
                      {course.subtitles && (
                        <>
                          <span>•</span>
                          <span>Subtitles</span>
                        </>
                      )}
                    </div>
                    <p className="course-popup-topics">{course.keyTopics}</p>
                    <ul className="course-popup-outcomes">
                      {course.learningOutcomes?.map((outcome, index) => (
                        <li key={index}>
                          <span className="checkmark">✓</span>
                          {outcome}
                        </li>
                      ))}
                    </ul>
                    <button className="course-popup-btn">Add to cart</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <a href="#" className="show-all-link">
          Show all {activeCategory?.name} courses →
        </a>
      </div>
    </section>
  )
}

export default SkillsSection

