import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { useTokenExpiration } from './hooks/useTokenExpiration';
import { OAuthCallback } from './components/OAuthCallback';
import {MacbookPro} from "./screens/MacbookPro/MacbookPro.tsx";

// Wrapper component для использования хуков
const AppContent: React.FC = () => {
    useTokenExpiration(); // Проверка истечения токена

    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
            <Route path="/oauth-callback" element={<OAuthCallback />} />
            {/*<Route path="/" element={<Navigate to="/dashboard" replace />} />*/}
            <Route path="/" element={<MacbookPro />} />
            <Route
                path="*"
                element={
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-gray-900">404</h1>
                            <p className="mt-2 text-gray-600">Страница не найдена</p>
                            <a href="/" className="mt-4 inline-block text-blue-600 hover:text-blue-500">
                                Вернуться на главную
                            </a>
                        </div>
                    </div>
                }
            />
        </Routes>
    );
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default App;