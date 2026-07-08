import React from "react";
import { useAuth } from "../context/AuthContext";
import Avatar from "../Components/ui/Avatar";


const Dashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div className="dashboard-page">
            {/* ======= Header ======= */}
            <header className="dashboard-header">
                <h1 className="dashboard-logo">🔐 SecurePanel</h1>

                <button className="logout-btn" onClick={logout}>
                    Cerrar Sesión
                </button>
            </header>

            {/* ======= Contenido ======= */}
            <main className="dashboard-main">
                <div className="welcome-card">
                    <h2 className="welcome-title">Bienvenido </h2>
                    <p className="welcome-text">
                        Has iniciado sesión correctamente usando tu autenticación MFA.
                    </p>

                    <div
                        className="user-box"
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            gap: "15px",
                            padding: "20px",
                        }}
                    >
                        <Avatar size={80} />

                        <div>
                            <p style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#16a34a" }}>
                                 ¡Felicidades!
                            </p>

                            <p style={{ fontSize: "1rem", color: "#555" }}>
                                Tu ingreso con MFA fue validado correctamente.
                            </p>
                        </div>
                    </div>

                </div>

                {/* === Tarjetas Muestra / Zona futura para módulos === */}
                <div className="grid-cards">
                    <div className="info-card">
                        <h3>🔒 Seguridad</h3>
                        <p>Tu cuenta está protegida con autenticación de dos factores (MFA).</p>
                    </div>

                    <div className="info-card">
                        <h3>📊 Actividad</h3>
                        <p>Próximamente podrás ver tu historial de accesos y registros.</p>
                    </div>

                    <div className="info-card">
                        <h3>⚙️ Configuración</h3>
                        <p>En un futuro podrás administrar tu perfil y opciones avanzadas.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
