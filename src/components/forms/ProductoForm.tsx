"use client";

import { FormEvent, useState } from "react";

export default function ProductoForm() {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded border p-4">
      <h2 className="text-lg font-semibold">Nuevo Producto</h2>
      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre"
        className="w-full rounded border px-3 py-2"
      />
      <input
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        placeholder="Precio"
        className="w-full rounded border px-3 py-2"
      />
      <button className="rounded bg-black px-3 py-2 text-white" type="submit">
        Guardar
      </button>
    </form>
  );
}
