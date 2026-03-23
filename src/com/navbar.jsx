import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="bg-slate-900 p-4 mb-6 display flex items-center justify-between mb-10">
      <Link href="/"><h1 className="text-3xl font-bold text-white">Gestor de Tareas</h1></Link>
      <ul className="flex space-x-4 mt-2">
        <li>
            <Link href="/" className="bg-blue-500 text-white p-4 rounded hover:bg-blue-600">Inicio</Link>
        </li>
        <li>
            <Link href="/nuevo" className="bg-green-500 text-white p-4 rounded hover:bg-green-600">Nueva Tarea</Link>
        </li>
        <li>
            <Link href="/about" className="bg-gray-500 text-white p-4 rounded hover:bg-gray-600">Acerca de</Link>
        </li>
      </ul>
    </nav>
  );
}