"use client";

import { FormEvent, useState } from "react";

export default function PedidoForm() {
  const [mesa, setMesa] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded border p-4">
      <h2 className="text-lg font-semibold">Nuevo Pedido</h2>
      <input
        value={mesa}
        onChange={(e) => setMesa(e.target.value)}
        placeholder="Mesa"
        className="w-full rounded border px-3 py-2"
      />
      <button className="rounded bg-black px-3 py-2 text-white" type="submit">
        Guardar
      </button>
    </form>
  );
}
