import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../LandingPage/button";

interface LoginFormProps {
  onClose: () => void;
}

export const LoginForm = ({ onClose }: LoginFormProps) => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Campos comunes
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Campos para registro
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // ✅ evita recarga o cambio de ruta
    setError("");
    setLoading(true);

    try {
      const url = isLogin
        ? "http://127.0.0.1:8000/auth/login"
        : "http://127.0.0.1:8000/auth/register";

      const cleanPassword = password.trim();

      // ⚠️ Validación básica de contraseñas
      if (!isLogin && cleanPassword !== confirmPassword.trim()) {
        throw new Error("Las contraseñas no coinciden");
      }

      const body = isLogin
        ? { email, password: cleanPassword }
        : { name, email, password: cleanPassword };

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        redirect: "manual", // 🚫 evita que el navegador siga redirecciones automáticamente
      });

      // ⚠️ Si el backend intenta redirigir, lo bloqueamos
      if (response.type === "opaqueredirect" || response.redirected) {
        throw new Error("Redirección inesperada del servidor");
      }

      // ✅ Parseamos la respuesta
      const data = await response.json().catch(() => {
        throw new Error("Respuesta no válida del servidor");
      });

      // ⚠️ Si el backend devuelve un error
      if (!response.ok) {
        throw new Error(data.detail || data.message || "Error en la solicitud");
      }

      // ✅ Login exitoso
      if (isLogin) {
        localStorage.setItem("token", data.access_token || "fake_token");
        localStorage.setItem("userEmail", email);
      } else {
        localStorage.setItem("userEmail", email);
      }

      // ✅ Navegación sin recargar
      navigate("/dashboard");
      onClose();
    } catch (err) {
      setError("Error: " + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-6 relative">
        {/* Botón de cerrar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
        >
          ×
        </button>

        {/* Encabezado */}
        <h2 className="text-2xl font-bold text-[#0B0B24] mb-1">
          Accede a WebBuilder
        </h2>
        <p className="text-gray-500 mb-6">
          Inicia sesión o crea una cuenta para comenzar a crear páginas increíbles
        </p>

        {/* Tabs */}
        <div className="flex mb-6 bg-gray-100 rounded-xl overflow-hidden">
          <button
            type="button"
            className={`w-1/2 py-2 font-medium ${
              isLogin ? "bg-white shadow-md" : "text-gray-500"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            className={`w-1/2 py-2 font-medium ${
              !isLogin ? "bg-white shadow-md" : "text-gray-500"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Registrarse
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nombre completo
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B0B24]"
                placeholder="Tu nombre"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B0B24]"
              placeholder="tu@ejemplo.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={72}
              className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B0B24]"
              placeholder="********"
              required
            />
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Confirmar contraseña
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                maxLength={72}
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B0B24]"
                placeholder="********"
                required
              />
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          <Button
            text={loading ? "Cargando..." : isLogin ? "Iniciar Sesión" : "Crear Cuenta"}
            variant="primary"
            className="w-full"
          />
        </form>
      </div>
    </div>
  );
};
