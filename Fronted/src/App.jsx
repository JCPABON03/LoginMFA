import React from 'react';

// Router v6
import { 
    BrowserRouter as Router, 
    Routes, 
    Route, 
    Navigate 
} from 'react-router-dom';

// Importaciones correctas con el export default
import AuthProvider, { useAuth } from './context/AuthContext.jsx';

import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import Dashboard from './Pages/Dashboard.jsx';
import QRSetupPage from './Pages/QRSetupPage.jsx';

// ----------------------------------------------------------------------
// ProtectedRoute
// ----------------------------------------------------------------------
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-xl font-semibold text-indigo-600 animate-pulse">
                    Cargando autenticación...
                </div>
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// ----------------------------------------------------------------------
// AppRoutes
// ----------------------------------------------------------------------
const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/qr-setup" element={<QRSetupPage />} />

            <Route 
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route 
                path="*" 
                element={
                    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
                        <h1 className="text-6xl font-extrabold text-red-600">404</h1>
                        <p className="text-xl text-gray-700 mt-2">Página no encontrada</p>
                    </div>
                } 
            />
        </Routes>
    );
};

// ----------------------------------------------------------------------
// App Principal
// ----------------------------------------------------------------------
function App() {
    return (
        <Router>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </Router>
    );
}

export default App;
