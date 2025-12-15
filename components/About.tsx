import Image from 'next/image'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.title}>Sobre Mí</h2>
        <div className={styles.content}>
          <div className={styles.text}>
            <p>
              Soy Aurora Villalba, y detrás de PinkClick hay mucho más que
              una cámara: hay una enorme pasión por capturar emociones,
              historias y momentos que merecen ser recordados.
            </p>
            <p>
              Me gusta que mis fotos hablen por sí solas, que transmitan la
              naturalidad, la ternura y la alegría que viven las familias, los
              niños y las personas que confían en mí para guardar sus
              recuerdos más especiales.
            </p>
            <p>
              PinkClick nació del deseo de convertir cada instante en una
              memoria viva: los abrazos familiares, la emoción de un pre-
              cumple, la dulce espera de una madre, la ilusión de la
              Navidad o simplemente la felicidad de estar juntos.
            </p>
            <p>
              Porque para mí, las mejores fotografías no solo se ven... se
              sienten.
            </p>
          </div>
          <div className={styles.imageContainer}>
            <Image
              src="/aurora.jpg"
              alt="Aurora Villalba"
              width={400}
              height={400}
              className={styles.auroraImage}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

