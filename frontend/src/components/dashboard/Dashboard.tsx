import { DashboardButton } from "./DashboardButton";
import { Edit3, Eye, Share2, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Dashboard = () => {
  const userEmail = localStorage.getItem("userEmail");
  const navigate = useNavigate();

  // Simulación de proyectos
  const projects = [
    {
      title: "Mi Portafolio Personal",
      desc: "Página personal con mis proyectos y experiencia.",
      status: "Publicado",
      edited: "Hace 2 horas",
    },
    {
      title: "Landing Page Negocio",
      desc: "Página de aterrizaje para mi nuevo negocio.",
      status: "Borrador",
      edited: "Ayer",
    },
    {
      title: "Blog Personal",
      desc: "Mi blog sobre tecnología y desarrollo.",
      status: "Publicado",
      edited: "Hace 3 días",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#0B0B24] font-Inter">
      {/* Header */}
      <header className="flex justify-between items-center bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
        <h1 className="text-2xl font-bold text-[#0B0B24]">WebBuilder</h1>
        <div className="flex items-center gap-6">
          <span className="text-gray-700 font-medium">{userEmail}</span>
          <DashboardButton
            text="Cerrar Sesión"
            variant="primary"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("userEmail");
              window.location.href = "/";
            }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-10">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">Mis Proyectos</h2>
          <DashboardButton
            text="Crear Nueva Página"
            icon={<Plus size={18} />}
            variant="primary"
            onClick={() => navigate("/editor")} // ✅ te lleva al editor visual
          />
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <p className="text-3xl font-bold">3</p>
            <p className="text-gray-500">Total de Proyectos</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <p className="text-3xl font-bold">2</p>
            <p className="text-gray-500">Páginas Publicadas</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm text-center">
            <p className="text-3xl font-bold">1.2k</p>
            <p className="text-gray-500">Visitas Este Mes</p>
          </div>
        </div>

        {/* Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg">{project.title}</h3>
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    project.status === "Publicado"
                      ? "bg-black text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{project.desc}</p>

              <div className="bg-gray-100 h-28 rounded-lg mb-4 flex items-center justify-center text-gray-400">
                🌐
              </div>
              <p className="text-sm text-gray-400 mb-4">
                Editado {project.edited}
              </p>

              <div className="flex justify-between items-center">
                <DashboardButton
                  text="Editar"
                  icon={<Edit3 size={16} />}
                  variant="primary"
                  onClick={() => navigate("/editor")} // ✅ mismo destino
                />
                <div className="flex gap-2">
                  <DashboardButton icon={<Eye size={16} />} />
                  <DashboardButton icon={<Share2 size={16} />} />
                  <DashboardButton
                    icon={<Trash2 size={16} />}
                    variant="danger"
                    onClick={() => alert("Eliminar proyecto")}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
