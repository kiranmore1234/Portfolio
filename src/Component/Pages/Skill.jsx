import React from 'react'
import './Skill.css'

const Skill = () => {
  const skillGroups = [
    {
      title: 'Frontend',
      items: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Bootstrap', 'Tailwind CSS']
    },
    {
      title: 'Backend',
      items: ['.NET Core', 'ASP.NET MVC', 'C#', 'REST APIs', 'Entity Framework']
    },
    {
      title: 'Database',
      items: ['SQL Server', 'Entity Framework Core', 'Database Design']
    },
    {
      title: 'DevOps',
      items: ['Azure DevOps', 'GitHub Actions', 'CI/CD', 'Deployment']
    }
  ]

  return (
    <section className='skill-section'>
      <div className='container'>
        <div className='skill-header'>
          <span className='skill-eyebrow'>Skills</span>
          <h2>Technical Stack & Expertise</h2>
          <p>Organized skill sections to highlight frontend, backend, database and DevOps capabilities for premium portfolio presentation.</p>
        </div>

        <div className='skill-grid'>
          {skillGroups.map((group) => (
            <article key={group.title} className='skill-card'>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skill
