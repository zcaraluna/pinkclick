'use client'

import { useState } from 'react'
import styles from './Gallery.module.css'

const galleryImages = [
  { id: 1, text: 'Placeholder 1', category: 'retratos' },
  { id: 2, text: 'Placeholder 2', category: 'eventos' },
  { id: 3, text: 'Placeholder 3', category: 'retratos' },
  { id: 4, text: 'Placeholder 4', category: 'bodas' },
  { id: 5, text: 'Placeholder 5', category: 'eventos' },
  { id: 6, text: 'Placeholder 6', category: 'retratos' },
]

const categories = ['Todos', 'Retratos', 'Bodas', 'Eventos']

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredImages =
    selectedCategory === 'Todos'
      ? galleryImages
      : galleryImages.filter(
          (img) => img.category === selectedCategory.toLowerCase()
        )

  return (
    <section className={styles.gallery}>
      <div className={styles.container}>
        <h2 className={styles.title}>Galería</h2>
        <p className={styles.subtitle}>
          Descubre algunos de nuestros trabajos más destacados
        </p>

        <div className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${
                selectedCategory === category ? styles.active : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className={styles.imageWrapper}
              onClick={() => setSelectedImage(image.id)}
            >
              <div className={styles.placeholder}>
                <span className={styles.placeholderText}>{image.text}</span>
              </div>
              <div className={styles.overlay}>
                <span className={styles.viewText}>Ver más</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className={styles.modal}
          onClick={() => setSelectedImage(null)}
        >
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.closeButton}
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <div className={styles.modalPlaceholder}>
              <span className={styles.modalPlaceholderText}>
                {galleryImages.find((img) => img.id === selectedImage)?.text || 'Placeholder'}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

