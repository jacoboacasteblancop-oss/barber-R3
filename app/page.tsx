"use client";

import { supabase } from "../lib/supabase";
import { useState, useEffect } from "react";

export default function Home() {

const [nombre, setNombre] = useState("");
const [telefono, setTelefono] = useState("");
const [servicio, setServicio] = useState("");
const [fecha, setFecha] = useState("");
const [hora, setHora] = useState("");
const [barbero, setBarbero] = useState("");

const [loading, setLoading] = useState(false);

const [horasOcupadas, setHorasOcupadas] = useState<string[]>([]);

const horasDisponibles = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
];

useEffect(() => {
  if (fecha && barbero) {
    obtenerHorasOcupadas();
  }
}, [fecha, barbero]);

const obtenerHorasOcupadas = async () => {

  const { data, error } = await supabase
    .from("reservas")
    .select("hora")
    .eq("fecha", fecha)
    .eq("barbero", barbero);

  if (data) {
    setHorasOcupadas(data.map((reserva) => reserva.hora));
  }

  if (error) {
    console.log(error);
  }
};

const guardarCita = async () => {

  if (
    !nombre ||
    !telefono ||
    !servicio ||
    !fecha ||
    !hora ||
    !barbero
  ) {
    alert("Completa todos los campos");
    return;
  }

  if (telefono.length < 10) {
    alert("Número inválido");
    return;
  }

  setLoading(true);

  // VERIFICAR DUPLICADOS
  const { data: existente } = await supabase
    .from("reservas")
    .select("*")
    .eq("fecha", fecha)
    .eq("hora", hora)
    .eq("barbero", barbero)
    .maybeSingle();

  if (existente) {
    alert("Esta hora ya está ocupada");
    setLoading(false);
    return;
  }

  const { error } = await 
  supabase.from("reservas").insert([
      {
        nombre,
        telefono,
        servicio,
        fecha,
        hora,
        barbero,
      },
    ]);

  if (error) {

    console.log("ERROR COMPLETO:", error);
alert(JSON.stringify(error));

    if (error.message.includes("unique")) {
      alert("Esta hora ya fue reservada");
    } else {
      alert("Error al guardar la cita");
    }

  } else {

    alert("Cita agendada 🔥");

    setNombre("");
    setTelefono("");
    setServicio("");
    setFecha("");
    setHora("");
    setBarbero("");

    setHorasOcupadas([]);
  }

  setLoading(false);
};

  return (
    <main className="min-h-screen bg-zinc-900 text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between p-6 border-b border-gray-800">

        <h1 className="text-2xl font-bold">
          Barbería Elite
        </h1>

        <div className="flex gap-6 text-white font-medium">
  <a href="#inicio" className="hover:text-yellow-400 transition">
    Inicio
  </a>

  <a href="#servicios" className="hover:text-yellow-400 transition">
    Servicios
  </a>

  <a href="#reservas" className="hover:text-yellow-400 transition">
    Reservas
  </a>

  <a href="#contacto" className="hover:text-yellow-400 transition">
    Contacto
  </a>
</div>

      </nav>

     {/* HERO PREMIUM */}

      <section className="bg-black">
        </section>

      <div
  className="relative h-screen flex items-center justify-center"
  style={{
    backgroundImage: "url('/barberia.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-black/70"></div>

  <div className="relative z-10 text-center px-6">
    <h1 className="text-7xl md:text-8xl font-extrabold text-white drop-shadow-2xl">
      BARBERÍA ELITE
    </h1>

    <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
      Cortes premium, estilo moderno y experiencia de lujo.
    </p>

   <a href="#reservas">
  <button className="mt-10 bg-yellow-400 text-black px-10 py-5 rounded-2xl text-xl font-bold hover:scale-110 hover:bg-yellow-300 transition duration-300">
    Agendar cita
  </button>
</a>

  </div>
</div>

{/* GALERÍA */}

<section
  id="galeria"
  className="px-6 py-24 bg-zinc-950"
>

  <h2 className="text-5xl font-bold text-center mb-16">
    Galería de Cortes
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="overflow-hidden rounded-3xl group">
      <img
        src="/corte 1.jpg"
        alt="Corte 1"
        className="w-full h-[450px] object-cover group-hover:scale-110 transition duration-500"
      />
    </div>

    <div className="overflow-hidden rounded-3xl group">
      <img
        src="/corte 2.jpg"
        alt="Corte 2"
        className="w-full h-[450px] object-cover group-hover:scale-110 transition duration-500"
      />
    </div>

    <div className="overflow-hidden rounded-3xl group">
      <img
        src="/corte 3.jpg"
        alt="Corte 3"
        className="w-full h-[450px] object-cover group-hover:scale-110 transition duration-500"
      />
    </div>

  </div>

</section>

{/* SERVICIOS */}

<section
  id="servicios"
  className="px-6 py-28 bg-black"
>

  <div className="max-w-6xl mx-auto">

    <h3 className="text-4xl font-bold text-center mb-16">
      Nuestros Servicios
    </h3>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-black border border-gray-800 rounded-3xl p-8 hover:scale-105 transition duration-300 hover:border-yellow-400">

        <h4 className="text-2xl font-bold mb-4">
          Fade Premium
        </h4>

        <p className="text-gray-400 mb-6">
          Corte moderno con degradado profesional y acabado premium.
        </p>

        <span className="text-3xl font-bold">
          $35.000
        </span>

      </div>

      <div className="bg-black border border-gray-800 rounded-3xl p-8 hover:scale-105 transition duration-300 hover:border-yellow-400">

        <h4 className="text-2xl font-bold mb-4">
          Barba Elite
        </h4>

        <p className="text-gray-400 mb-6">
          Perfilado y tratamiento completo para barba.
        </p>

        <span className="text-3xl font-bold">
          $20.000
        </span>

      </div>

      <div className="bg-black border border-gray-800 rounded-3xl p-8 hover:scale-105 transition duration-300 hover:border-yellow-400">

        <h4 className="text-2xl font-bold mb-4">
          Combo Premium
        </h4>

        <p className="text-gray-400 mb-6">
          Corte + barba + lavado + styling profesional.
        </p>

        <span className="text-3xl font-bold">
          $50.000
        </span>

      </div>

    </div>

  </div>

</section>

{/* RESERVAS */}

<div id="reservas" className="px-6 py-28 bg-black">

  <div className="max-w-4xl mx-auto text-center">

    <h3 className="text-5xl font-bold mb-6">
      Reserva tu cita
    </h3>

    <p className="text-gray-400 text-lg mb-12">
      Escoge tu servicio y agenda en segundos.
    </p>

    <div className="grid md:grid-cols-2 gap-6">

      <input
        type="text"
        placeholder="Tu nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="bg-zinc-900 border border-gray-700 rounded-2xl p-4"
      />

      <input
        type="text"
        placeholder="Tu teléfono"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        className="bg-zinc-900 border border-gray-700 rounded-2xl p-4"
      />

      <select
        value={servicio}
        onChange={(e) => setServicio(e.target.value)}
        className="bg-zinc-900 border border-gray-700 rounded-2xl p-4"
      >

        <option value="">Selecciona un servicio</option>

        <option>Fade Premium</option>
        <option>Barba Elite</option>
        <option>Combo Premium</option>

      </select>

      {/* NUEVO SELECT BARBERO */}

      <select
        value={barbero}
        onChange={(e) => setBarbero(e.target.value)}
        className="bg-zinc-900 border border-gray-700 rounded-2xl p-4"
      >

        <option value="">Selecciona un barbero</option>

        <option>Javier</option>
        <option>Andrés</option>

      </select>

      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        className="bg-zinc-900 border border-gray-700 rounded-2xl p-4"
      />

      {/* HORAS */}

      <select
        value={hora}
        onChange={(e) => setHora(e.target.value)}
        className="bg-zinc-900 border border-gray-700 rounded-2xl p-4"
      >

        <option value="">
          Selecciona una hora
        </option>

        {horasDisponibles.map((horaDisponible) => {

          const ocupada =
            horasOcupadas.includes(horaDisponible);

          return (

            <option
              key={horaDisponible}
              value={horaDisponible}
              disabled={ocupada}
            >

              {horaDisponible}
              {ocupada ? " (ocupada)" : ""}

            </option>

          );
        })}

      </select>

    </div>

    <button 
      onClick={guardarCita}
      disabled={loading}
      className="mt-10 bg-white text-black px-10 py-4 rounded-2xl font-bold hover:scale-105 transition disabled:opacity-50"
    >

      {loading ? "Guardando..." : "Agendar ahora"}

    </button>

  </div>

</div>

<a
  href="https://wa.me/+573138221065"
  target="_blank"
  className="fixed bottom-6 right-6 bg-green-500 text-white px-6 py-4 rounded-full font-bold shadow-2xl hover:scale-110 transition duration-300 z-50"
>
  WhatsApp
</a>

    </main>
  )
}
