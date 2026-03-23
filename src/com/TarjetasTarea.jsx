"use client";

import { format } from 'date-fns';
import {useRouter} from 'next/navigation';

export default function TarjetasTarea({ tareas }) {
  const router = useRouter();
  return (
    <>
      {tareas.map((tarea) => (
        <div onClick={() => router.push(`/tareas/edit/${tarea.id}`)} key={tarea.id} className="bg-slate-800 p-4 rounded-lg shadow-md cursor-pointer hover:bg-slate-700 transition-colors">
          <h3 className="text-2xl font-semibold">{tarea.titulo}</h3>
          <p className="text-gray-600">{tarea.descripcion || ""}</p>
          <small className="text-gray-500">Creada el: {format(new Date(tarea.creadael), 'yyyy-MM-dd HH:mm:ss')}</small>
        </div>
      ))}
    </>
  );
}
