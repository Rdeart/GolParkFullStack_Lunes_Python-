import Encabezado from "./components/Encabezado.jsx";
import ListaTurnos from "./components/ListaTurnos.jsx";
import PiePagina from "./components/PiePagina.jsx";
import { turnos } from "./data/turnos.js";

function App() {
  function reservar(id) {
    const turnoSeleccionado = turnos.find((item) => item.id === id);
    if (!turnoSeleccionado) {
      console.error(`No se encontró un turno con el id ${id}.`);
      return;
    }

    if (!turnoSeleccionado.disponible) {
      console.log(`${turnoSeleccionado.cancha} a las ${turnoSeleccionado.hora} ya está ocupado.`);
      return;
    }

    console.log(`Seleccionaste ${turnoSeleccionado.cancha} a las ${turnoSeleccionado.hora}.`);
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Encabezado />
      <main className="p-6">
        <h2 className="mb-4 text-xl font-bold">Turnos de hoy</h2>
        <ListaTurnos turnos={turnos} onReservar={reservar} />
      </main>
      <PiePagina />
    </div>
  );
}

export default App;