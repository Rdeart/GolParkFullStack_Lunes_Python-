import { useState } from "react";
import Encabezado from "./components/Encabezado.jsx";
import FormularioReserva from "./components/FormularioReserva.jsx";
import ListaReservas from "./components/ListaReservas.jsx";
import ListaTurnos from "./components/ListaTurnos.jsx";
import PiePagina from "./components/PiePagina.jsx";
import { turnos } from "./data/turnos.js";

function App() {
  const [listaTurnos, setListaTurnos] = useState(turnos);
  const [idElegido, setIdElegido] = useState(null);
  const [reservas, setReservas] = useState([]);

  const turnoElegido =
    listaTurnos.find((turno) => turno.id === idElegido) ?? null;

  function reservar(id) {
    setIdElegido(id);
  }

  async function confirmarReservar(datos) {
    if (!turnoElegido || !turnoElegido.disponible) {
      return false;
    }

    setReservas((actuales) => [
      ...actuales,
      {
        ...datos,
        id: actuales.length + 1,
        turno_id: turnoElegido.id,
        cancha: turnoElegido.cancha,
        hora: turnoElegido.hora,
      },
    ]);

    setListaTurnos((actuales) =>
      actuales.map((turno) =>
        turno.id === turnoElegido.id
          ? { ...turno, disponible: false }
          : turno,
      ),
    );

    setIdElegido(null);
    return true;
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Encabezado />
      <main className="grid gap-6 p-6 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="mb-4 text-xl font-bold">Turnos de hoy</h2>
          <ListaTurnos turnos={listaTurnos} onReservar={reservar} />
        </div>
        <aside className="flex flex-col gap-6">
          {turnoElegido && (
            <FormularioReserva
              onReservar={confirmarReservar}
              deshabilitado={!turnoElegido.disponible}
            />
          )}
          <ListaReservas reservas={reservas} />
        </aside>
      </main>
      <PiePagina />
    </div>
  );
}

export default App;