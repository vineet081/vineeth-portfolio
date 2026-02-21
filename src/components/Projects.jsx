const PROJECTS = [
    {
        num: '01 /',
        name: 'AuthWave',
        desc: 'JWT auth system with OTP verification and secure session management. Handles the stuff you don\'t want to get wrong.',
        tags: ['Spring Security', 'JWT', 'MySQL'],
        github: 'https://github.com/vineetsoudri/authwave'
    },
    {
        num: '02 /',
        name: 'Spring AI Chat Hub',
        desc: 'Unified API layer for ChatGPT, Gemini, and local Ollama models. Switch providers without touching your business logic.',
        tags: ['Spring AI', 'Gemini', 'Ollama'],
        github: 'https://github.com/vineetsoudri/spring-ai-hub'
    },
    {
        num: '03 /',
        name: 'CampusConnect',
        desc: 'Android app for student-teacher communication. Real-time updates with Firebase under the hood.',
        tags: ['Android', 'Java', 'Firebase'],
        github: 'https://github.com/vineetsoudri/campusconnect'
    },
    {
        num: '04 /',
        name: 'Premier League API',
        desc: 'RESTful CRUD app for sports data. Optimized queries, JPA relationships, the works.',
        tags: ['Spring Data JPA', 'REST', 'MySQL'],
        github: 'https://github.com/vineetsoudri/premier-league-api'
    },
]

export default function Projects() {
    return (
        <section id="projects">
            <div className="container">
                <div className="section-label">Projects</div>
                <h2 className="section-title">Things I've built</h2>

                <div className="projects-grid">
                    {PROJECTS.map(p => (
                        <div className="project-card" key={p.name}>
                            <div className="project-num">{p.num}</div>
                            <div className="project-name">{p.name}</div>
                            <p className="project-desc">{p.desc}</p>
                            <div className="project-tags">
                                {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                            </div>
                            <a className="project-link" href={p.github} target="_blank" rel="noreferrer">
                                GitHub ↗
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
