import React from 'react'

export default function About() {
  return (
    <div className="about-page">
      <h2>About Me</h2>

      <div className="about-card">
        <p>
          I am a Computer Science student with a strong interest in
          software development and modern technologies.
        </p>

        <p>
          I enjoy building projects, learning programming languages
          and exploring new technologies.
        </p>

        <div className="about-info">
          <div>
            <h3>Education</h3>
            <p>Computer Science Engineering</p>
          </div>

          <div>
            <h3>Interests</h3>
            <p>Web Development, Java, Python and AI</p>
          </div>
        </div>
      </div>
    </div>
  )
}