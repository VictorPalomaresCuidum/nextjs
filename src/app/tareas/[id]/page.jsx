export default async function TareaPage({ params }) {
  const { id } = await params;
  async function fetchTarea() {
    return fetch(`/api/tareas/${id}`).then(res => res.json());
  }
  const tarea = await fetchTarea();
  return (
    <div>
      <h1>Tarea {id}</h1>
      <p>{tarea.descripcion}</p>
    </div>
  );
}
