"use client";

import React from "react";
import servicios from "@/data/servicio/servicio";
import { useState } from "react";
import Cal from "@calcom/embed-react";
import styles from "./turnos.module.css";


function PageTurnos() {
  const [servicioId, setServicoId] = useState("");
  const [nombre, setNombre] = useState("");
  const [fecha, setfecha] = useState("");
  const [horario, setHorario] = useState("");

  const horariosDisponibles = [
    "08:00 hs",
    "10:00 hs",
    "12:00 hs",
    "14:00 hs",
    "16:00 hs",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const telefono = "5491156559756";
    const mensaje = `hola soy ${nombre},
     quiero reservar un turno para ${servicioId},
      el dia ${fecha} 
      en el horario de ${horario}`;

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div className={styles.container}>
      <div  className={styles.titulo}>
      <h1>Turnos</h1>
      <p>Días y Horarios Disponibles</p>

      </div>

      <div>        

        <Cal className={styles.calendarioWrapper}
          namespace="turno-estetica"
          calLink="adrian-cantaro-jhglia/turno-estetica"
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{ layout: "month_view" }}
        />
      </div>
      <div className={styles.btnWhatsapp}>
          <h3>Tenes Dudas escribinos al</h3>
          <button type="submit">Escribinos por WhatsApp</button>
        </div>
    </div>
  );
}
export default PageTurnos;

// encodeURIComponent(texto);
