import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

import Card from "../Components/ui/Card.jsx";
import Input from "../Components/ui/Input.jsx";
import Button from "../Components/ui/Button.jsx";
import Title from "../Components/ui/Title";
import Subtitle from "../Components/ui/Subtitle";

const API_BASE_URL = "http://127.0.0.1:8000";

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const { setRegistrationQrUri } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!email.trim() || !password.trim()) {
            setMessage("Todos los campos son obligatorios.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                if (data.qr_uri) {
                    setRegistrationQrUri(data.qr_uri);
                    navigate("/qr-setup");
                } else {
                    setMessage("Registro exitoso, pero no se recibió un QR.");
                }
            } else {
                setMessage(data.detail || "Error al registrar usuario.");
            }
        } catch (err) {
            console.error(err);
            setMessage("Error de conexión. ¿Está FastAPI corriendo?");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="ui-page">
            <Card>
                <div className="ui-card-icon">📝</div>

                <Title>Crear Cuenta</Title>
                <Subtitle>Regístrate y habilita tu MFA</Subtitle>

                {message && (
                    <p
                        className="ui-error-box"
                        style={{
                            background: message.includes("exitoso")
                                ? "#dcfce7"
                                : "#fee2e2",
                            color: message.includes("exitoso")
                                ? "#166534"
                                : "#b91c1c",
                            borderColor: message.includes("exitoso")
                                ? "#86efac"
                                : "#fca5a5",
                        }}
                    >
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <Input
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={!email.trim() && message}
                    />

                    <Input
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        error={!password.trim() && message}
                    />

                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Registrando..." : "Registrar"}
                    </Button>

                    <Button
                        variant="secondary"
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        Ya tengo cuenta
                    </Button>
                </form>
            </Card>
        </div>
    );
};

export default Register;
