import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header, Medio, Footer } from "./components/LandingPage";
import { LoginForm } from "./components/Login/LoginForm";
import { Dashboard } from "./components/dashboard/Dashboard";
import { EditorPage } from "./components/editor/EditorPage"; // ✅ nuevo

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page */}
        <Route
          path="/"
          element={
            <main className="bg-gray-50 min-h-screen">
              <Header onLoginClick={() => setShowLogin(true)} />
              <section className="bg-[#EEF3FF] min-h-[calc(100vh-80px)]">
                <Medio onLoginClick={() => setShowLogin(true)} />
              </section>
              <Footer onLoginClick={() => setShowLogin(true)} />
              {showLogin && <LoginForm onClose={() => setShowLogin(false)} />}
            </main>
          }
        />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Editor visual */}
        <Route path="/editor" element={<EditorPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
