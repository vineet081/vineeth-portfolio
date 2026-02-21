const SKILL_GROUPS = [
    {
        label: 'Core Backend',
        skills: [
            { icon: '☕', name: 'Java' },
            { icon: '🍃', name: 'Spring Boot' },
            { icon: '🗄️', name: 'JPA / Hibernate' },
            { icon: '🔑', name: 'Spring Security' },
        ]
    },
    {
        label: 'Data & AI',
        skills: [
            { icon: '🐬', name: 'MySQL' },
            { icon: '🤖', name: 'Spring AI' },
            { icon: '◼', name: 'OpenAI API' },
        ]
    },
    {
        label: 'Tools',
        skills: [
            { icon: '🔀', name: 'Git' },
            { icon: '📮', name: 'Postman' },
            { icon: '🐳', name: 'Docker' },
        ]
    },
    {
        label: 'Also Know',
        skills: [
            { icon: '📱', name: 'Android' },
            { icon: '🔥', name: 'Firebase' },
            { icon: '🌐', name: 'JavaScript' },
        ]
    }
]

export default function Skills() {
    return (
        <section id="skills">
            <div className="container">
                <div className="section-label">Stack</div>
                <h2 className="section-title">What I use</h2>

                <div className="skills-grid">
                    {SKILL_GROUPS.map(group => (
                        <div className="skill-card" key={group.label}>
                            <div className="skill-card-label">{group.label}</div>
                            <div className="skill-icons">
                                {group.skills.map(s => (
                                    <div className="skill-icon" key={s.name}>
                                        {s.icon}
                                        <span className="tooltip">{s.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
