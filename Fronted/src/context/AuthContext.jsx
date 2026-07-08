import React, { createContext, useContext, useState, useEffect } from 'react';

// IMPORTACIONES DE FIREBASE DESDE CDN
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { 
    getAuth, 
    signInAnonymously, 
    signInWithCustomToken, 
    onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

const AuthContext = createContext();

// Hook personalizado
export const useAuth = () => useContext(AuthContext);

// ----------------------------------------------------------------------
// PROVIDER PRINCIPAL
// ----------------------------------------------------------------------
export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Estado para el QR generado en el registro MFA
    const [qrUri, setQrUri] = useState(null);

    // Inicialización de Firebase y autenticación
    useEffect(() => {
        const firebaseConfig = typeof __firebase_config !== 'undefined' 
            ? JSON.parse(__firebase_config) 
            : null;

        const initialAuthToken = typeof __initial_auth_token !== 'undefined' 
            ? __initial_auth_token 
            : null;

        if (!firebaseConfig) {
            console.error("Firebase config not found.");
            setLoading(false);
            return;
        }

        const app = initializeApp(firebaseConfig);
        const auth = getAuth(app);

        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                setIsAuthenticated(true);
            } else if (initialAuthToken) {
                try {
                    await signInWithCustomToken(auth, initialAuthToken);
                } catch (error) {
                    console.error("Error signing in with custom token:", error);
                    await signInAnonymously(auth);
                }
            } else {
                await signInAnonymously(auth);
            }

            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = (userData) => {
        setIsAuthenticated(true);
        setUser(userData);
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
    };

    const setRegistrationQrUri = (uri) => setQrUri(uri);

    const value = {
        isAuthenticated,
        user,
        loading,
        qrUri,
        setRegistrationQrUri,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// 🔥 EXPORTACIÓN DEFAULT (CRÍTICA PARA EVITAR PANTALLA BLANCA)
export default AuthProvider;
