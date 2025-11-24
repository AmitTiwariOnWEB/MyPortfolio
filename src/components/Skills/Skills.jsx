import './Skills.css'

export const Skills = () => {
  const skills = [
    // Frontend
    'HTML', 'CSS', 'JavaScript', 'React.js', 'Redux', 'Tailwind CSS', 'Bootstrap',
    // Backend
    'Node.js', 'Express.js', 'MongoDB', 'MySQL',
    // Tools
    'Git & GitHub', 'VS Code', 'Postman', 'Figma',
    // Other
    'Problem Solving', 'UI/UX Basics', 'REST APIs'
  ];

  return (
    <section id="skills" className="container">
      <div className="skills-inner fade-up">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map(s => (
            <div key={s} className="skill">{s}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
