'use client'

import Image from 'next/image'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.logoContainer}>
          <Image
            src="/pinkclick.png"
            alt="PinkClick - Aurora Villalba"
            width={300}
            height={300}
            priority
            className={styles.logo}
          />
        </div>
        <h1 className={styles.title}>Aurora Villalba</h1>
        <p className={styles.subtitle}>Fotografía con estilo propio</p>
        <button
          className={styles.ctaButton}
          onClick={() => {
            window.location.href = '/gallery'
          }}
        >
          Ver Galería
        </button>
      </div>
    </section>
  )
}

