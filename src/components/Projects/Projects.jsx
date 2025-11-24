import './Projects.css'
import proj1 from '../../assets/project1.png'
import proj2 from '../../assets/project2.png'
import proj3 from '../../assets/project3.png' // new project image

export const Projects = () => {
  const projects = [
    {
      title: 'FinTrack App',
      desc: 'Expense tracking mobile app (React Native + Node.js)',
      img: proj1,
      live: '#',
      code: '#'
    },
    {
      title: 'Mental Health Tracker',
      desc: 'MERN project with chatbot (planned)',
      img: proj2,
      live: '#',
      code: '#'
    },
    {
      title: 'Portfolio Website',
      desc: 'Personal developer portfolio built with React.js and CSS',
      img: proj3,
      live: '#',
      code: '#'
    },
  ]

  return (
    <section id="projects" className="container">
      <div className="projects-inner fade-up">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map(p => (
            <article className="project-card" key={p.title}>
              <div className="project-media">
                <img src={p.img} alt={p.title} />
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="text-muted">{p.desc}</p>
                <div className="project-actions">
                  <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Live</a>
                  <a className="btn" href={p.code} target="_blank" rel="noopener noreferrer">Code</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
