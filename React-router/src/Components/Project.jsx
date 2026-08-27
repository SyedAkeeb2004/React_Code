export default function Project() {
  return (
    <div className="projects">
      <h2>My Projects</h2>

      <div className="project-card">
        <h3>Emotion-Based Music Recommendation System</h3>

        <p>
          A Django-based application that detects emotions using facial
          expressions, speech and text, and recommends music based on the
          detected emotion.
        </p>

        <button>View Project</button>
      </div>

      <div className="project-card">
        <h3>Portfolio Website</h3>

        <p>
          A personal portfolio website built using React.js and React Router.
        </p>

        <button>View Project</button>
      </div>
    </div>
  )
}