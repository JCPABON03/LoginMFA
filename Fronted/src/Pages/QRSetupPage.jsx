import React from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, Navigate } from 'react-router-dom';
import '../styles/qrsetup.css'; // ⬅️ Archivo de estilos separado

const QrCodeSvg = ({ value, size = 200 }) => {
    const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(value)}`;

    if (!value) {
        return (
            <div className="qr-error-container">
                <span className="qr-error-text">Error: URI no disponible</span>
            </div>
        );
    }

    return (
        <div className="qr-wrapper">
            <img
                src={qrApiUrl}
                alt="Código QR para MFA"
                width={size}
                height={size}
                className="qr-image"
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://placehold.co/200x200/cccccc/333333?text=QR+Error";
                }}
            />
        </div>
    );
};

const QRSetupPage = () => {
    const { qrUri, setRegistrationQrUri } = useAuth();
    const navigate = useNavigate();

    if (!qrUri) {
        return <Navigate to="/register" replace />;
    }

    const handleConfirm = () => {
        setRegistrationQrUri(null);
        navigate('/login');
    };

    return (
        <div className="qr-page">
            <div className="qr-card">
                <h2 className="qr-title">¡Registro Exitoso!</h2>
                <h3 className="qr-subtitle">Paso Final: Configura tu 2FA</h3>

                <p className="qr-description">
                    Escanea el siguiente Código QR con tu aplicación de autenticación (ej: Google Authenticator).
                </p>

                {/* QR perfectamente centrado */}
                <div className="qr-center">
                    <QrCodeSvg value={qrUri} />
                </div>

                <div className="qr-uri-box">
                    <p className="qr-uri">{qrUri}</p>
                    <p>Una vez escaneado, haz clic en el botón de abajo para continuar.</p>
                </div>

                <button className="qr-btn" onClick={handleConfirm}>
                    He Escaneado el Código, Ir a Iniciar Sesión
                </button>
            </div>
        </div>
    );
};

export default QRSetupPage;
