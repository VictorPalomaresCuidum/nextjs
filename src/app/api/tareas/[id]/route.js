import { NextResponse } from "next/server";
import {prisma} from '@/libs/prisma';

export async function GET(request, { params }) {
  const { id } = await params;
  const tarea = await prisma.tarea.findUnique({
    where: { id: parseInt(id) },
  });
  return NextResponse.json(tarea);
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { titulo, descripcion } = await request.json();
    const tareaActualizada = await prisma.tarea.update({
      where: { id: parseInt(id) },
      data: { titulo, descripcion },
    });
    return NextResponse.json(tareaActualizada);
  } catch (error) {
    return NextResponse.json({ error: "Error al actualizar la tarea" }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const tareaEliminada = await prisma.tarea.delete({
      where: { id: parseInt(id) },
    });
    return NextResponse.json(tareaEliminada);
}
catch (error) {
    return NextResponse.json({ error: "Error al eliminar la tarea" }, { status: 500 });
}
}