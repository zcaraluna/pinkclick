'use client'

import { useEffect } from 'react'
import styles from './DeveloperModal.module.css'

interface DeveloperModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function DeveloperModal({ isOpen, onClose }: DeveloperModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>
        <div className={styles.content}>
          <h3 className={styles.title}>Desarrollador</h3>
          <p className={styles.name}>GUILLERMO ANDRÉS RECALDE VALDEZ</p>
          
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}>Contacto</h4>
            <div className={styles.contactInfo}>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:recaldev.ga@bitcan.com.py" className={styles.link}>
                  recaldev.ga@bitcan.com.py
                </a>
              </p>
              <p>
                <strong>Teléfono:</strong>{' '}
                <a href="https://wa.me/595973408754" target="_blank" rel="noopener noreferrer" className={styles.link}>
                  +595 973 408 754
                </a>
              </p>
            </div>
          </div>

          <div className={styles.section}>
            <p className={styles.services}>
              Desarrollo de sistemas de gestión y empresariales a medida
            </p>
          </div>

          <div className={styles.footerLink}>
            <a 
              href="https://s1mple.cloud" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.s1mpleLink}
            >
              Visitar s1mple.cloud
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

