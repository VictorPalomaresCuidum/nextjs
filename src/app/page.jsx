
import { prisma } from '@/libs/prisma';
import Tarea from '@/com/TarjetasTarea';
import Navbar from '@/com/navbar';
async function cargarTareas() {
  return await prisma.tarea.findMany();
}
export const revalidate = 10;
export default async function Home() {
  const tareas = await cargarTareas();
  return (
    <section className="container mx-auto ">
      <Navbar />
    <div>
      <h1 className="text-4xl font-bold mb-8">Lista de Tareas</h1>
      <div id="tareas" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Tarea tareas={tareas} />
      </div>
    </div>
    </section>
  );
}


