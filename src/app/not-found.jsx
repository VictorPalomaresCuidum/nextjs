import Link from "next/link";
import Navbar from "@/com/navbar";
export default function NotFound() {
  return (
    <div className="container mx-auto ">
    <Navbar />
    <div className="h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-xl mb-8">La página que buscas no existe.</p>
        <Link href="/" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">Volver al Inicio</Link>
      </div>
    </div>
    </div>
  );
}
