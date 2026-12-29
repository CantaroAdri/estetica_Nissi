"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./navBar.module.css";

function NavBar() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const linkClass = (href) =>
    `${styles.linksBtn} ${pathname === href ? styles.active : ""}`;

  return (
    <nav className={styles.navContainer}>
      <Link href="/">
        <div className={styles.brand}>
          <img className={styles.imgNavBar} src="/marca.jpg" />
        </div>
      </Link>

      <div
        className={`${styles.linksContainer} ${
          menuAbierto ? styles.menuAbierto : ""
        }`}
      >
        <Link
          className={linkClass("/nosotros")}
          href="/nosotros"
          onClick={() => setMenuAbierto(false)}
        >
          NOSOTROS
        </Link>
        <Link
          className={linkClass("/servicios")}
          href="/servicios"
          onClick={() => setMenuAbierto(false)}
        >
          SERVICIOS
        </Link>
        <Link
          className={linkClass("/experiencia")}
          href="/experiencia"
          onClick={() => setMenuAbierto(false)}
        >
          EXPERIENCIA
        </Link>
      </div>
      <Link className={styles.BtnReserva} href="/turnos">
        RESERVA TU TURNO
      </Link>
      <button
        type="button"
        className={styles.menuToggle}
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        onClick={() => setMenuAbierto((abierto) => !abierto)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

export default NavBar;   