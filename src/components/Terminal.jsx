import { useState, useRef, useEffect } from 'react'

const COMMANDS = {
    help: {
        output: `available commands:
  whoami     — who is this guy
  skills     — tech stack
  projects   — things I've built
  contact    — get in touch
  clear      — clear terminal
  cat focus  — what I'm focused on right now
  history    — command history`,
        color: ''
    },
    whoami: {
        output: `Vineeth Soudri
  Java Backend Developer
  Building APIs that don't fall over.`,
        color: 'green'
    },
    skills: {
        output: `Core Stack:  Java · Spring Boot · JPA · REST · MySQL
  AI/ML:       Spring AI · OpenAI · Gemini API
  Tools:       Git · Postman · Docker (learning)
  Also:        Android (Java) · JavaScript (basics)`,
        color: ''
    },
    projects: {
        output: `01 / AuthWave        — JWT auth with OTP, Spring Security
  02 / Spring AI Hub   — Unified AI API (GPT, Gemini, Ollama)
  03 / CampusConnect   — Android app w/ Firebase
  04 / Premier League  — RESTful CRUD, JPA, MySQL`,
        color: ''
    },
    contact: {
        output: `email:    vineetsoudri@gmail.com
  github:   github.com/vineetsoudri
  linkedin: linkedin.com/in/vineetsoudri`,
        color: 'amber'
    },
    'cat focus': {
        output: `Spring Boot · JPA · REST · Spring Security
  AI integration with Spring AI & OpenAI
  Clean code over clever code.`,
        color: ''
    },
    ls: {
        output: `about.md  skills/  projects/  contact.txt  resume.pdf`,
        color: ''
    },
    pwd: {
        output: `/home/vineet`,
        color: ''
    },
    date: {
        output: new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        color: ''
    },
    uname: {
        output: `Linux vineeth 6.x.x #1 SMP x86_64 GNU/Linux`,
        color: ''
    },
}

const BOOT_LINES = [
    { type: 'cmd', text: 'whoami' },
    { type: 'out', text: 'Vineeth — Java Backend Developer\n  Building APIs that don\'t fall over.', color: 'green' },
    { type: 'cmd', text: 'cat focus.txt' },
    { type: 'out', text: 'Spring Boot · JPA · REST · Spring Security\n  AI integration with Spring AI & OpenAI\n  Clean code over clever code.', color: '' },
]

export default function Terminal({ fullPage = false }) {
    const [lines, setLines] = useState(BOOT_LINES)
    const [input, setInput] = useState('')
    const [history, setHistory] = useState([])
    const [histIdx, setHistIdx] = useState(-1)
    const inputRef = useRef(null)
    const bodyRef = useRef(null)

    useEffect(() => {
        if (bodyRef.current) {
            bodyRef.current.scrollTop = bodyRef.current.scrollHeight
        }
    }, [lines])

    const runCommand = (raw) => {
        const cmd = raw.trim().toLowerCase()
        if (!cmd) return

        const newHist = [raw, ...history].slice(0, 30)
        setHistory(newHist)
        setHistIdx(-1)

        if (cmd === 'clear') {
            setLines([])
            return
        }

        if (cmd === 'history') {
            setLines(prev => [...prev,
            { type: 'cmd', text: raw },
            { type: 'out', text: newHist.slice(1).join('\n  '), color: 'dim' }
            ])
            return
        }

        const match = COMMANDS[cmd]
        if (match) {
            setLines(prev => [...prev,
            { type: 'cmd', text: raw },
            { type: 'out', text: match.output, color: match.color }
            ])
        } else {
            setLines(prev => [...prev,
            { type: 'cmd', text: raw },
            { type: 'out', text: `command not found: ${cmd}\n  type 'help' to see available commands`, color: 'dim' }
            ])
        }
    }

    const handleKey = (e) => {
        if (e.key === 'Enter') {
            runCommand(input)
            setInput('')
        } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            const idx = histIdx + 1
            if (idx < history.length) {
                setHistIdx(idx)
                setInput(history[idx])
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault()
            const idx = histIdx - 1
            if (idx < 0) {
                setHistIdx(-1)
                setInput('')
            } else {
                setHistIdx(idx)
                setInput(history[idx])
            }
        } else if (e.key === 'Tab') {
            e.preventDefault()
            const partial = input.trim().toLowerCase()
            const match = Object.keys(COMMANDS).find(k => k.startsWith(partial))
            if (match) setInput(match)
        }
    }

    const quickCmd = (cmd) => {
        runCommand(cmd)
        inputRef.current?.focus()
    }

    return (
        <div className={`terminal-window ${fullPage ? 'terminal-page-window' : ''}`}
            onClick={() => inputRef.current?.focus()}>
            <div className="terminal-titlebar">
                <div className="term-dot close" />
                <div className="term-dot min" />
                <div className="term-dot max" />
                <span className="terminal-title-text">vineetsev — zsh</span>
            </div>

            <div className="terminal-body" ref={bodyRef}>
                {lines.map((line, i) => (
                    <div key={i} className="term-line">
                        {line.type === 'cmd' ? (
                            <span>
                                <span className="term-prompt">›</span>
                                <span className="term-cmd"> {line.text}</span>
                            </span>
                        ) : (
                            <div className={`term-output ${line.color || ''}`}>
                                {line.text}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="terminal-input-row">
                <span className="term-prompt-input">›</span>
                <input
                    ref={inputRef}
                    className="terminal-input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="type here..."
                    autoComplete="off"
                    spellCheck="false"
                    id={fullPage ? 'terminal-input-full' : 'terminal-input-about'}
                />
            </div>

            <div className="term-hint">
                {['help', 'skills', 'projects', 'contact', 'clear'].map(cmd => (
                    <span key={cmd} onClick={() => quickCmd(cmd)} style={{ marginRight: 10 }}>
                        {cmd}
                    </span>
                ))}
            </div>
        </div>
    )
}
