"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminPage() {

  const [reservas, setReservas] = useState<any[]>([]);
  const router = useRouter();

useEffect(() => {

  verificarSesion();

}, []);

const verificarSesion = async () => {

  const { data } = await supabase.auth.getSession();

  if (!data.session) {

    router.push("/login");

    return;
  }

  obtenerReservas();
};


  const obtenerReservas = async () => {

    const { data, error } = await supabase
      .from("reservas")
      .select("*")
      .order("id", { ascending: false });

    if (data) {
      setReservas(data);
    }

    if (error) {
      console.log(error);
    }
  };

  const eliminarReserva = async (id: number) => {

    const confirmar = confirm("¿Eliminar cita?");

    if (!confirmar) return;

    await supabase
      .from("reservas")
      .delete()
      .eq("id", id);

    obtenerReservas();
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">

      <div className="flex items-center justify-between mb-10">
      
      <h1 className="text-5xl font-bold">
          Panel Administrador
        </h1>

 <button
  onClick={async () => {

    await supabase.auth.signOut();

    router.push("/login");

  }}
  className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-2xl font-bold"
>
  Cerrar sesión
</button>

      <div className="bg-white text-black px-5 py-2 rounded-2xl font-bold">
          {reservas.length} citas
        </div>

      </div>

      <div className="grid gap-6">

        {reservas.map((reserva) => (

          <div
            key={reserva.id}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-2xl font-bold">
                  {reserva.nombre}
                </h2>

                <p className="text-gray-400 mt-2">
                  📞 {reserva.telefono}
                </p>

                <p className="text-gray-400">
                  💈 {reserva.servicio}
                </p>

                <p className="text-gray-400">
                  📅 {reserva.fecha}
                </p>

                <p className="text-gray-400">
                  ⏰ {reserva.hora}
                </p>

              </div>

              <button
                onClick={() => eliminarReserva(reserva.id)}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl"
              >
                Eliminar
              </button>

            </div>

          </div>

        ))}

      </div>

    </main>
  );
}