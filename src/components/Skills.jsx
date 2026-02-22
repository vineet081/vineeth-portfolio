const SKILL_GROUPS = [
    {
        label: 'Languages',
        color: '#e8a048',
        skills: [
            { name: 'Java', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
            { name: 'Python', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
            { name: 'JavaScript', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
            { name: 'SQL', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        ]
    },
    {
        label: 'Backend Technologies',
        color: '#4ec994',
        skills: [
            { name: 'Spring', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
            { name: 'Spring Boot', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
            { name: 'MongoDB', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
            { name: 'Hibernate', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/hibernate/hibernate-plain.svg' },
            { name: 'REST API', img: 'https://cdn.simpleicons.org/fastapi/009688' },
            { name: 'Spring Security', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
        ]
    },
    {
        label: 'Automation & AI',
        color: '#7c6af7',
        skills: [
            { name: 'n8n', img: 'https://cdn.simpleicons.org/n8n/EA4B71' },
            { name: 'OpenAI API', img: 'https://cdn.simpleicons.org/openai/ffffff' },
            { name: 'Spring AI', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
            { name: 'Make', img: 'https://cdn.simpleicons.org/make/6D00CC' },
            { name: 'Zapier', img: 'https://cdn.simpleicons.org/zapier/FF4A00' },
        ]
    },
    {
        label: 'Developer Tools',
        color: '#e85d7a',
        skills: [
            { name: 'Docker', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
            { name: 'Git', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
            { name: 'GitHub', img: 'https://cdn.simpleicons.org/github/ffffff' },
            { name: 'Google Cloud', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg' },
            { name: 'VS Code', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
            { name: 'IntelliJ IDEA', img: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg' },
        ]
    },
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
                            <div
                                className="skill-card-label"
                                style={{ color: group.color, borderBottomColor: group.color + '33' }}
                            >
                                {group.label}
                            </div>
                            <div className="skill-icons">
                                {group.skills.map(s => (
                                    <div className="skill-icon" key={s.name}>
                                        <img
                                            src={s.img}
                                            alt={s.name}
                                            width={28}
                                            height={28}
                                            loading="lazy"
                                            onError={e => { e.target.style.display = 'none' }}
                                        />
                                        <span className="skill-name">{s.name}</span>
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
