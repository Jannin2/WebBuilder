import { useState } from "react";
import { Undo2, Redo2, Search, Eye, Save, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Elemento {
  id: number;
  tipo: string;
  contenido?: string;
  color?: string;
  x: number;
  y: number;
}

export const EditorPage = () => {
  const [elementos, setElementos] = useState<Elemento[]>([]);
  const [seleccionado, setSeleccionado] = useState<number | null>(null);
  const [dragging, setDragging] = useState<Elemento | null>(null);
  const userEmail = localStorage.getItem("userEmail");
  const navigate = useNavigate();

  // Agregar nuevo elemento
  const agregarElemento = (tipo: string) => {
    const nuevo: Elemento = {
      id: Date.now(),
      tipo,
      contenido:
        tipo === "Texto"
          ? "Nuevo texto"
          : tipo === "Botón"
          ? "Botón"
          : tipo === "Imagen"
          ? "🖼️ Imagen"
          : "",
      color: tipo === "Rectángulo" ? "#a78bfa" : "#6366f1",
      x: 100,
      y: 100,
    };
    setElementos([...elementos, nuevo]);
  };

  // Mover elemento
  const moverElemento = (id: number, dx: number, dy: number) => {
    setElementos((prev) =>
      prev.map((el) =>
        el.id === id ? { ...el, x: el.x + dx, y: el.y + dy } : el
      )
    );
  };

  // Manejar drag
  const handleMouseDown = (e: React.MouseEvent, el: Elemento) => {
    e.stopPropagation();
    setSeleccionado(el.id);
    setDragging(el);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (dragging) {
      moverElemento(dragging.id, e.movementX, e.movementY);
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
  };

  // Eliminar elemento
  const eliminarElemento = () => {
    if (seleccionado) {
      setElementos(elementos.filter((el) => el.id !== seleccionado));
      setSeleccionado(null);
    }
  };

  // Cambiar color
  const cambiarColor = (color: string) => {
    if (seleccionado) {
      setElementos((prev) =>
        prev.map((el) =>
          el.id === seleccionado ? { ...el, color } : el
        )
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-Inter flex flex-col select-none">
      {/* Header */}
      <header className="flex justify-between items-center bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold text-[#0B0B24]">WebBuilder</h1>
          <nav className="flex gap-6">
            <button
              onClick={() => navigate("/dashboard")}
              className="font-medium text-gray-700 hover:text-[#0B0B24]"
            >
              Mis Proyectos
            </button>
            <button className="font-medium text-white bg-[#0B0B24] px-4 py-2 rounded-lg hover:bg-[#1a1a40]">
              Crear Página
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-gray-700 font-medium">{userEmail}</span>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("userEmail");
              navigate("/");
            }}
            className="border border-gray-300 px-4 py-2 rounded-lg font-medium hover:bg-gray-100"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Panel izquierdo */}
        <aside className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col">
          <h2 className="text-lg font-bold mb-4">Editor Visual</h2>
          <div className="flex mb-6 bg-gray-100 rounded-xl overflow-hidden">
            <button className="w-1/3 py-2 bg-white shadow text-sm font-medium">
              Elementos
            </button>
            <button className="w-1/3 py-2 text-gray-500 text-sm font-medium">
              Plantillas
            </button>
            <button className="w-1/3 py-2 text-gray-500 text-sm font-medium">
              Capas
            </button>
          </div>

          <div className="space-y-6 overflow-y-auto">
            {/* Básicos */}
            <div>
              <h3 className="font-semibold text-sm mb-2">Básicos</h3>
              <div className="grid grid-cols-2 gap-2">
                {["Texto", "Botón", "Imagen"].map((item) => (
                  <button
                    key={item}
                    onClick={() => agregarElemento(item)}
                    className="border border-gray-300 rounded-lg py-2 text-sm font-medium hover:bg-gray-100"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Formas */}
            <div>
              <h3 className="font-semibold text-sm mb-2">Formas</h3>
              <div className="grid grid-cols-2 gap-2">
                {["Rectángulo", "Círculo"].map((item) => (
                  <button
                    key={item}
                    onClick={() => agregarElemento(item)}
                    className="border border-gray-300 rounded-lg py-2 text-sm font-medium hover:bg-gray-100"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Colores */}
            <div>
              <h3 className="font-semibold text-sm mb-2">Colores</h3>
              <div className="grid grid-cols-6 gap-2">
                {[
                  "black",
                  "white",
                  "red",
                  "blue",
                  "green",
                  "yellow",
                  "purple",
                  "orange",
                  "gray",
                  "cyan",
                  "pink",
                  "#a78bfa",
                  "#f59e0b",
                ].map((color, index) => (
                  <button
                    key={index}
                    onClick={() => cambiarColor(color)}
                    style={{ backgroundColor: color }}
                    className="w-6 h-6 rounded-md border border-gray-300"
                  ></button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Canvas */}
        <main
          className="flex-1 relative bg-gray-50 overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onClick={() => setSeleccionado(null)}
        >
          {/* Toolbar */}
          <div className="flex items-center justify-between bg-white border-b border-gray-200 px-6 py-3">
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Undo2 size={18} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Redo2 size={18} />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Search size={18} />
              </button>
              <span className="text-sm text-gray-600">100%</span>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-3 py-1.5 text-sm bg-gray-100 rounded-lg font-medium text-gray-700">
                {elementos.length} elementos
              </button>
              <button className="px-3 py-1.5 text-sm bg-gray-100 rounded-lg font-medium flex items-center gap-1">
                <Eye size={16} /> Vista Previa
              </button>
              <button className="px-3 py-1.5 text-sm bg-gray-100 rounded-lg font-medium flex items-center gap-1">
                <Save size={16} /> Guardar
              </button>
              <button className="px-3 py-1.5 text-sm bg-[#0B0B24] text-white rounded-lg font-medium flex items-center gap-1">
                <Upload size={16} /> Publicar
              </button>
            </div>
          </div>

          {/* Canvas de trabajo */}
          <div className="flex-1 h-full relative">
            {elementos.map((el) => (
              <div
                key={el.id}
                onMouseDown={(e) => handleMouseDown(e, el)}
                className={`absolute px-3 py-2 rounded-lg text-center cursor-move ${
                  seleccionado === el.id
                    ? "ring-2 ring-blue-500"
                    : "border border-transparent"
                }`}
                style={{
                  top: el.y,
                  left: el.x,
                  background:
                    el.tipo === "Rectángulo" || el.tipo === "Círculo"
                      ? el.color
                      : "transparent",
                  borderRadius: el.tipo === "Círculo" ? "50%" : "8px",
                }}
              >
                {el.contenido}
              </div>
            ))}

            {elementos.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                <p className="font-semibold text-gray-500">Canvas vacío</p>
                <p className="text-sm text-gray-400">
                  Arrastra elementos desde la barra lateral para comenzar
                </p>
              </div>
            )}
          </div>
        </main>

        {/* Panel derecho */}
        <aside className="w-72 bg-white border-l border-gray-200 p-6">
          <h3 className="font-bold text-gray-800 mb-2">Propiedades</h3>
          {seleccionado ? (
            <>
              <p className="text-gray-600 mb-4">
                Elemento seleccionado:{" "}
                <span className="font-semibold">
                  {elementos.find((e) => e.id === seleccionado)?.tipo}
                </span>
              </p>
              <button
                onClick={eliminarElemento}
                className="bg-red-100 text-red-600 w-full py-2 rounded-lg font-semibold hover:bg-red-200"
              >
                Eliminar
              </button>
            </>
          ) : (
            <p className="text-gray-500 text-sm">
              Selecciona un elemento para ver sus propiedades
            </p>
          )}
        </aside>
      </div>
    </div>
  );
};
