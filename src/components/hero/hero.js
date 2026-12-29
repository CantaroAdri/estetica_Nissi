import React from "react";
import Image from "next/image";
import styles from "./hero.module.css";
import Link from "next/link";

function Hero() {
  return (
    <section className={styles.heroSection}>
      <p className={styles.seccion}>NOSOTRAS</p>

      <div className={styles.heroContainer}>
        <div className={styles.perfilContainer}>
          <Image
            className={styles.perfil}
            src="/marca.jpg"
            alt="salon de belleza"
            width={300}
            height={300}
          />
        </div>
        <div className={styles.tituloContainer}>
          <h1>Bienvenidos a</h1>
          <h2>Nissi Estudio</h2>
          <h4>Dedicación, detalle y cuidado personalizado en cada servicio. Un espacio pensado para cuidarte y regalarte un momento para vos.</h4>
        </div>

        {/* <div className={styles.tarjetasContainer}>
          <article className={styles.article}>
            <h3>Atencion dedicada </h3>
            <p>Turnos personalizados</p>
          </article>

          <article className={styles.article}>
            <h3>Insumos Premium </h3>
            <p>Calidad y nutricion en cada técnica</p>
          </article>

          <article className={styles.article}>
            <h3>Ambiente Acojedor </h3>
            <p>un momento exclusivo para vos</p>
          </article>
        </div> */}

        <div className={styles.botonesContainer}>
          <div className={styles.botonesHero}>
            <Link className={styles.botonPrimario} href="/nosotros">
              Nuestro Trabajo
            </Link>

            <Link className={styles.botonSecundario} href="/turnos">
              Agendá tu turno
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
