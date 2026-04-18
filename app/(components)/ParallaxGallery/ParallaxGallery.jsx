'use client'

import { useEffect } from 'react'
import styles from './ParallaxGallery.module.css'
import TextPressure from '../TextPressure'
import { ArrowBigDown, Icon } from 'lucide-react'

const scenes = [
    {
        number: '01 / 05',
        title: 'The',
        titleItalic: 'Forest Floor',
        desc: 'Fallen giants return to earth. Beneath the canopy, time moves differently — soft light filters through pink blossoms, and silence has texture.',
        bgClass: 'scene1',
        parallax: 0.2,
    },
    {
        number: '02 / 05',
        title: 'Deep',
        titleItalic: 'Water',
        desc: 'Still surfaces hold infinite depth. What we see is only a reflection of what lies beneath — layered, patient, unmoved.',
        bgClass: 'scene2',
        parallax: 0.3,
    },
    {
        number: '03 / 05',
        title: 'New',
        titleItalic: 'Growth',
        desc: 'Every clearing is an invitation. The spaces between things are where light finds its way — and where new stories take root.',
        bgClass: 'scene3',
        parallax: 0.15,
    },
    {
        number: '04 / 05',
        title: 'Last',
        titleItalic: 'Light',
        desc: 'The hour before dark is golden — not because of what it illuminates, but because of what it leaves to the imagination.',
        bgClass: 'scene4',
        parallax: 0.35,
    },
    {
        number: '05 / 05',
        title: 'The',
        titleItalic: 'Return',
        desc: "Every journey ends where another begins. The wild doesn't end at the treeline — it follows you home, living in the spaces between your thoughts.",
        bgClass: 'scene5',
        parallax: 0.22,
    },
]

export default function ParallaxGallery() {
    // Parallax on scroll
    useEffect(() => {
        const handleScroll = () => {
            const parallaxEls = document.querySelectorAll('[data-parallax]')
            parallaxEls.forEach(el => {
                const speed = parseFloat(el.dataset.parallax)
                const parent = el.parentElement
                const rect = parent.getBoundingClientRect()
                const center = rect.top + rect.height / 2
                const offset = (window.innerHeight / 2 - center) * speed
                el.style.transform = `translateY(${offset}px)`
            })
        }
        window.addEventListener('scroll', handleScroll, { passive: true })
        handleScroll()
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Intersection observer for text reveal
    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(e => {
                    if (e.isIntersecting) e.target.classList.add(styles.visible)
                })
            },
            { threshold: 0.25 }
        )
        const contents = document.querySelectorAll(`.${styles.sceneContent}`)
        contents.forEach(c => observer.observe(c))
        return () => observer.disconnect()
    }, [])

    // Mouse tilt on intro
    useEffect(() => {
        const introBg = document.querySelector(`.${styles.introBg}`)
        if (!introBg) return
        const handleMouse = e => {
            const x = (e.clientX / window.innerWidth - 0.5) * 12
            const y = (e.clientY / window.innerHeight - 0.5) * 8
            introBg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`
        }
        window.addEventListener('mousemove', handleMouse)
        return () => window.removeEventListener('mousemove', handleMouse)
    }, [])

    return (
        <div className={styles.wrapper}>

            {/* INTRO */}
            <section className={styles.intro} id="intro">
                <div className={styles.introBg} data-parallax="0.25" />
                <div className={styles.introContent}>
                    <h1 className={styles.introTitle}>
                        <TextPressure textColor="#c77dff" />
                        <div style={{ margin: "0 4rem" }}>
                            <div>turn Side Project Ideas</div>
                            into Apps People
                            <em>actually Use.</em>
                        </div>
                    </h1>
                    <p className={styles.introSub}>Getting an idea and building a prototype is easy. We give you long-running automation that handles the boring parts - so your idea survives past week one.</p>
                </div>
                <div className={styles.scrollHint}>
                    {/* <div className={styles.scrollLine} /> */}
                    <span>what are you building?</span>
                    <ArrowBigDown fill="#c77dff" />
                </div>
            </section>

            <div style={{
                height: "70vh"
            }}>
                <div className={styles.buildingContainer}>
                    <div className={styles.sceneOdd}>
                        <div
                            className={styles.sceneBg}
                            data-parallax={0.35}
                        />
                        <div style={{ fontSize: "large" }}>Describe what you're building...</div>
                        <div className={styles.buildingWrapper}>
                            <textarea style={{ overflow: "hidden" }} placeholder='An app that texts my friends when I am free after work, and notifies people when at least 5 people are free.' />
                        </div>
                        <div className={styles.buttons}>
                            <button>Make it real</button>
                            <button>Talk to us</button>
                        </div>

                    </div>
                </div>
            </div>

            {/* SCENES */}
            <div className={styles.sceneWrapper}>
                {scenes.map((scene, i) => (
                    <div key={i}>
                        <div className={`${styles.scene} ${i % 2 === 0 ? styles.sceneOdd : styles.sceneEven}`}>
                            <div
                                className={`${styles.sceneBg} ${styles[scene.bgClass]}`}
                                data-parallax={scene.parallax}
                            />
                            <div className={styles.sceneContent}>
                                <p className={styles.sceneNumber}>{scene.number}</p>
                                <h2 className={styles.sceneTitle}>
                                    {scene.title}<em>{scene.titleItalic}</em>
                                </h2>
                                <p className={styles.sceneDesc}>{scene.desc}</p>
                            </div>
                        </div>
                        {i < scenes.length - 1 && <div className={styles.sceneDivider} />}
                    </div>
                ))}
            </div>

            {/* OUTRO */}
            <section className={styles.outro}>
                <p className={styles.outroLabel}>Launch my idea:</p>
                <h2 className={styles.outroTitle}>
                    Build what you love.<br /><em>Let the worrld see it too!</em>
                </h2>
                <a href="#intro" className={styles.outroCta}>Start building.</a>
            </section>

        </div>
    )
}