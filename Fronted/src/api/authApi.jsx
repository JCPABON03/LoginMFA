// /frontend/src/api/authApi.js
import axios from 'axios';

// URL base de tu API de FastAPI
const API_URL = 'http://localhost:8000';

// Cliente Axios configurado
const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ---------------------------------------------
// 1. Lógica de Registro (POST /register)
// ---------------------------------------------
export const registerUser = async (email, password) => {
    const response = await apiClient.post('/register', {
        email,
        password,
    });
    // Retorna el qr_uri y el mensaje
    return response.data; 
};

// ---------------------------------------------
// 2. Login - Paso 1 (POST /login-step1)
// ---------------------------------------------
export const loginStep1 = async (email, password) => {
    const response = await apiClient.post('/login-step1', {
        email,
        password,
    });
    return response.data; // Retorna mensaje de éxito
};

// ---------------------------------------------
// 3. Login - Paso 2 (POST /login-step2)
// ---------------------------------------------
export const loginStep2 = async (email, otp_token) => {
    const response = await apiClient.post('/login-step2', {
        email,
        otp_token,
    });
    // Retorna { access_token: '...', token_type: 'bearer' }
    return response.data; 
};

// ---------------------------------------------
// 4. Ruta Protegida (GET /protected)
// ---------------------------------------------
export const fetchProtectedData = async (token) => {
    const response = await apiClient.get('/protected', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};