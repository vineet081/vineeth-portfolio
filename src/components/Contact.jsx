const CONTACTS = [
    {
        icon: '✉️',
        name: 'Email',
        sub: 'vineetsoudri@gmail.com',
        href: 'mailto:vineetsoudri@gmail.com',
        id: 'contact-email'
    },
    {
        icon: '🐙',
        name: 'GitHub',
        sub: '@vineetsoudri',
        href: 'https://github.com/vineetsoudri',
        id: 'contact-github'
    },
    {
        icon: '💼',
        name: 'LinkedIn',
        sub: 'Connect with me',
        href: 'https://linkedin.com/in/vineetsoudri',
        id: 'contact-linkedin'
    },
]

export default function Contact() {
    return (
        <section id="contact">
            <div className="container">
                <div className="section-label">Contact</div>
                <h2 className="section-title">Say hello</h2>

                <div className="contact-grid">
                    {CONTACTS.map(c => (
                        <a
                            key={c.name}
                            className="contact-card"
                            href={c.href}
                            target={c.href.startsWith('mailto') ? undefined : '_blank'}
                            rel="noreferrer"
                            id={c.id}
                        >
                            <div className="contact-icon">{c.icon}</div>
                            <div className="contact-name">{c.name}</div>
                            <div className="contact-sub">{c.sub}</div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
