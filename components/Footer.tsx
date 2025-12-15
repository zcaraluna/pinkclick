'use client'

import { useState } from 'react'
import DeveloperModal from './DeveloperModal'
import styles from './Footer.module.css'

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.content}>
            <p className={styles.text}>
              © {new Date().getFullYear()} PinkClick - Aurora Villalba
            </p>
            <div className={styles.links}>
              <button
                onClick={() => setIsModalOpen(true)}
                className={styles.s1mpleButton}
              >
                <span className={styles.poweredBy}>Powered by </span>
                <span className={styles.s1mpleText}>s1mple</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
      <DeveloperModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}

