"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const login = async () => {

    if (!email || !password) {
      alert("Completa todos los campos");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert("Credenciales inválidas");
      return;
    }

    router.push("/admin");
  };

  return (

    <main className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-3xl w-full max-w-md">

        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Admin Login
        </h1>

        <div className="flex flex-col gap-6">

          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-black border border-zinc-700 rounded-2xl p-4 text-white"
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-black border border-zinc-700 rounded-2xl p-4 text-white"
          />

          <button
            onClick={login}
            disabled={loading}
            className="bg-yellow-400 text-black py-4 rounded-2xl font-bold"
          >

            {loading ? "Ingresando..." : "Ingresar"}

          </button>

        </div>

      </div>

    </main>
  );
}
