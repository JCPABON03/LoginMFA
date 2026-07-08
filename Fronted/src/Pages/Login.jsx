import React, { useState } from "react";
import { loginStep1, loginStep2 } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import Card from "../Components/ui/Card";
import Input from "../Components/ui/Input";
import Button from "../Components/ui/Button";
import Title from "../Components/ui/Title";
import Subtitle from "../Components/ui/Subtitle";
import OTPInput from "../Components/ui/OTPInput";


const Login = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otpToken, setOtpToken] = useState("");
    const [error, setError] = useState("");

    const { login } = useAuth();
    const navigate = useNavigate();

    // ------------------------
    //     VALIDACIÓN STEP 1
    // ------------------------
    const handleStep1Submit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Todos los campos son obligatorios.");
            return;
        }

        try {
            await loginStep1(email, password);
            setStep(2);
        } catch (err) {
            const detail =
                err.response?.data?.detail || "Error en credenciales.";
            setError(detail);
        }
    };

    // ------------------------
    //     VALIDACIÓN STEP 2
    // ------------------------
    const handleStep2Submit = async (e) => {
        e.preventDefault();
        setError("");

        if (!otpToken.trim()) {
            setError("Debes ingresar el código MFA.");
            return;
        }

        try {
            const data = await loginStep2(email, otpToken);
            login(data.access_token);
            navigate("/dashboard");
        } catch (err) {
            const detail =
                err.response?.data?.detail || "Token inválido.";
            setError(detail);
        }
    };

    return (
        <div className="ui-page">
            <Card>
                <div className="ui-card-icon">🔐</div>

                <Title>Iniciar Sesión</Title>
                <Subtitle>
                    {step === 1 ? "Paso 1: Credenciales" : "Paso 2: Código MFA"}
                </Subtitle>

                {error && (
                    <p className="ui-error-box">{error}</p>
                )}

                {/* =====================
                    PASO 1 — CREDENCIALES
                ====================== */}
                {step === 1 && (
                    <form onSubmit={handleStep1Submit}>
                        <Input
                            placeholder="Correo electrónico"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            error={!email.trim() && error}
                        />

                        <Input
                            placeholder="Contraseña"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            error={!password.trim() && error}
                        />

                        <Button type="submit">Continuar</Button>

                        <p className="text-center mt-3">
                            ¿No tienes cuenta?{" "}
                            <span
                                className="ui-link"
                                onClick={() => navigate("/register")}
                            >
                                Regístrate aquí
                            </span>
                        </p>
                    </form>
                )}

                {/* ==========================
                    PASO 2 — TOKEN MFA
                =========================== */}
                {step === 2 && (
                    <form onSubmit={handleStep2Submit}>

                        <OTPInput
                            length={6}
                            value={otpToken}
                            onChange={setOtpToken}
                        />

                        {error && !otpToken.trim() && (
                            <p className="text-red-500 text-center -mt-3 mb-3">{error}</p>
                        )}

                        <Button type="submit">Verificar</Button>

                        <Button
                            variant="secondary"
                            type="button"
                            onClick={() => {
                                setStep(1);
                                setOtpToken("");
                            }}
                        >
                            Volver
                        </Button>
                    </form>
                )}
            </Card>
        </div>
    );
};

export default Login;
