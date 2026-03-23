"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";
import Navbar from "@/com/navbar";

export default function Nuevo({ params }) {
  const resolvedParams = use(params);
  const [descripcion, setDescripcion] = useState("");
  const [titulo, setTitulo] = useState("");
  const botonText = resolvedParams?.id ? "Actualizar Tarea" : "Crear Tarea";
  useEffect(() => {
    if (resolvedParams?.id) {
      fetch(`/api/tareas/${resolvedParams.id}`)
        .then((res) => res.json())
        .then((data) => {
          setTitulo(data.titulo);
          setDescripcion(data.descripcion);
          console.log("Tarea obtenida:", data);
        });
    }
  }, [resolvedParams?.id]);
  const router = useRouter();
  const BorrarTarea = async () => {
    const res = await fetch(`/api/tareas/${resolvedParams.id}`, {
      method: "DELETE",
    });
    router.refresh();
    router.push("/");
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (resolvedParams?.id) {
      const res = await fetch(`/api/tareas/${resolvedParams.id}`, {
        method: "PUT",
        body: JSON.stringify({ titulo, descripcion }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      router.refresh();
      const data = await res.json();
    } else {
      const res = await fetch("/api/tareas", {
        method: "POST",
        body: JSON.stringify({ titulo, descripcion }),
        headers: {
          "Content-Type": "application/json",
        },

      });
      const data = await res.json();
    }
    router.push("/");
  };

  return (
    <div className="container mx-auto ">
      <Navbar />
    <div className="h-screen flex items-center justify-center">
     
      <form className="bg-slate-800 p-5 w-1/4" onSubmit={handleSubmit}>
        <label className=" font-bold text-sm">Título de la tarea</label>
        <input name="title" type="text" placeholder="Título" className="border border-gray-400 p-4 mb-4 w-full " onChange={(e) => setTitulo(e.target.value)} value={titulo} />
        <label className=" font-bold text-sm">Descripción de la tarea</label>
        <textarea name="description" placeholder="Descripción" className="border border-gray-400 p-4 mb-4 w-full " onChange={(e) => setDescripcion(e.target.value)} value={descripcion}></textarea>
        <button type="submit" className="bg-blue-500 text-white p-4 rounded">{botonText}</button>
        {resolvedParams?.id && (
          <button onClick={BorrarTarea} type="button" className="bg-red-500 text-white p-4 rounded ml-2 hover:bg-red-600 margin">Borrar</button>
        )}
      </form>


    </div>
    </div>
  );
}
