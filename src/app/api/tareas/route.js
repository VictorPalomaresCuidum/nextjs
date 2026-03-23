import {NextResponse} from 'next/server';
import {prisma} from '@/libs/prisma';

export async function GET(request) {
    const tareas = await prisma.tarea.findMany();
    return NextResponse.json(tareas);
}
export async function POST(request) {
    const data = await request.json();
    const nuevaTarea = await prisma.tarea.create({
        data: {
            titulo: data.titulo,
            descripcion: data.descripcion,
        }
    });
    return NextResponse.json(nuevaTarea);
}
export async function PUT(request) {
    return NextResponse.json({message: 'Hola desde la API de tareas'});
}
