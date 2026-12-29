import Link from "next/link";
import styles from "./experiencia.module.css";

export default function PageExperiencia() {
  return (
    <main className={styles.experiencia}>
      <p className={styles.etiqueta}>Experiencia</p>
      <div className={styles.contenido}>
        <div>
          <h1>Una experiencia pensada para vos</h1>
          <p>
            En Nissi Estudio buscamos que cada visita sea un momento tranquilo,
            personalizado y cuidado en los detalles.
          </p>
          <Link className={styles.boton} href="/turnos">
            Agendar un turno
          </Link>
        </div>
        <div className={styles.detalle}>
          <h2>Atención personalizada</h2>
          <p>Un espacio cálido, profesional y pensado para tu comodidad.</p>
        </div>
      </div>
    </main>
  );
}