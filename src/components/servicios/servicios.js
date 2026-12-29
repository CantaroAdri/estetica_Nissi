"use client";

import React, { useState } from "react";
import Image from "next/image";
import servicios from "../../data/servicio/servicio";
import styles from "./servcio.module.css";
import Link from "next/link";

function Servicios() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const categorias = ["Todos", "Pestañas", "Manicura"];
  const serviciosVisibles =
    categoriaActiva === "Todos"
      ? servicios
      : servicios.filter(
          (servicio) => servicio.categoria === categoriaActiva
        );
  const grupos = [
    {
      categoria: "Pestañas",
      numero: "01",
      servicios: serviciosVisibles.filter(
        (servicio) => servicio.categoria === "Pestañas"
      ),
    },
    {
      categoria: "Manicura",
      numero: "02",
      servicios: serviciosVisibles.filter(
        (servicio) => servicio.categoria === "Manicura"
      ),
    },
  ].filter((grupo) => grupo.servicios.length > 0);

  return (
    <section id="servicios" className={styles.servicios}>
      <header className={styles.encabezado}>
        <p className={styles.seccion}>CARTA DE SERVICIOS </p>
        <h1>
          Nuestros <em>servicios</em>
        </h1>
        <p className={styles.parrafo}>
          Tratamientos personalizados diseñados para realzar tu belleza natural
          con técnicas de autor.
        </p>
      </header>

      <div className={styles.portada}>
        <Image
          src="/modern_spa.webp"
          alt="Tratamiento de manicura"
          width={736}
          height={753}
          priority
        />
        <span className={styles.badge}>
          <b>★ 4.9</b> · Atención personalizada
        </span>
      </div>

      <div className={styles.filtros} aria-label="Filtrar servicios">
        {categorias.map((categoria) => (
          <button
            type="button"
            key={categoria}
            className={
              categoriaActiva === categoria
                ? `${styles.filtro} ${styles.filtroActivo}`
                : styles.filtro
            }
            onClick={() => setCategoriaActiva(categoria)}
          >
            {categoria}
          </button>
        ))}
      </div>

      <div className={styles.serviciosGrid}>
        {grupos.map((grupo) => (
          <section className={styles.grupo} key={grupo.categoria}>
            <h2 className={styles.tituloGrupo}>
              <span>{grupo.numero}</span> · {grupo.categoria}
            </h2>
            {grupo.servicios.map((servicio) => (
              <article className={styles.servicioCard} key={servicio.id}>
                <h3 className={styles.nombreServicio}>
                  {servicio.nombreServicio}
                </h3>
                <span className={styles.detalle}>
                  {servicio.tiempo} — ${servicio.precio.toLocaleString("es-AR")}
                </span>
              </article>
            ))}
          </section>
        ))}
      </div>

      <Link className={styles.cta} href="/turnos">
        AGENDAR TURNO · Ver disponibilidad <span>→</span>
      </Link>
    </section>
  );
}

export default Servicios;
