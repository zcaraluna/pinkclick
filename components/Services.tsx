import styles from './Services.module.css'

export default function Services() {
  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <h2 className={styles.title}>Paquetes y Servicios</h2>
        <p className={styles.subtitle}>
          Estudio climatizado ubicado en Guarambaré
        </p>

        <div className={styles.packages}>
          <div className={styles.package}>
            <h3 className={styles.packageTitle}>Sesión Pre Cumple en Estudio</h3>
            <div className={styles.packageContent}>
              <div className={styles.packageOption}>
                <h4>Paquete 1</h4>
                <ul>
                  <li>40 minutos de sesión</li>
                  <li>Globos con la edad de la persona agasajada</li>
                  <li>Un tono de globos a elección</li>
                  <li>10 fotos con retoques básicos</li>
                </ul>
                <p className={styles.price}>200.000 Gs</p>
              </div>
              <div className={styles.packageOption}>
                <h4>Paquete 2</h4>
                <ul>
                  <li>Una hora de sesión</li>
                  <li>Globos con la edad de la persona agasajada</li>
                  <li>Dos tonos de globos a elección</li>
                  <li>Dos cambios de ropa</li>
                  <li>20 fotos con retoques básicos</li>
                  <li>Incluye: Minitorta</li>
                </ul>
                <p className={styles.price}>350.000 Gs</p>
              </div>
            </div>
          </div>

          <div className={styles.package}>
            <h3 className={styles.packageTitle}>Sesión Pre Cumple Niños</h3>
            <div className={styles.packageContent}>
              <div className={styles.packageOption}>
                <h4>Paquete 1</h4>
                <ul>
                  <li>40 minutos de sesión</li>
                  <li>Globos con la edad del niño agasajado</li>
                  <li>Dos tonos de globos a elección</li>
                  <li>15 fotos con retoques básicos - incluye a los padres</li>
                </ul>
                <p className={styles.price}>300.000 Gs</p>
              </div>
              <div className={styles.packageOption}>
                <h4>Paquete 2</h4>
                <ul>
                  <li>Una hora de sesión</li>
                  <li>Decoración de globos con temática personalizada (personajes) o globo metalizado con la edad</li>
                  <li>Dos tonos de globos a elección</li>
                  <li>Minitorta</li>
                  <li>20 fotos con retoques básicos - incluye a los padres</li>
                </ul>
                <p className={styles.price}>500.000 Gs</p>
              </div>
            </div>
          </div>

          <div className={styles.package}>
            <h3 className={styles.packageTitle}>Sesión Maternidad</h3>
            <div className={styles.packageContent}>
              <div className={styles.packageOption}>
                <ul>
                  <li>45 minutos de sesión</li>
                  <li>Incluye la embarazada y una persona más</li>
                  <li>Set acorde a la sesión</li>
                  <li>15 fotos con retoques básicos</li>
                  <li className={styles.note}>Obs.: El vestuario queda a cargo de la futura mami</li>
                </ul>
                <p className={styles.price}>350.000 Gs</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.info}>
          <h3 className={styles.infoTitle}>Información importante</h3>
          <ul className={styles.infoList}>
            <li>Para concretar el servicio de fotografía, se realiza el abono del 50% del total.</li>
            <li>El saldo se cancela el día de la sesión.</li>
            <li>La seña no es reembolsable.</li>
            <li>En caso de imprevistos, se puede reagendar en otra fecha (a coordinar).</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

