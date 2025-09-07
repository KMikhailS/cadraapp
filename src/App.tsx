import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useTokenExpiration } from './hooks/useTokenExpiration';
import { OAuthCallback } from './components/OAuthCallback';
// import {Dashboard} from "./components/Dashboard.tsx";
import {Landing} from "./components/Landing.tsx";
// import {Statistic} from "./components/Statistic.tsx";
import {DashboardContent} from "./components/DashboardContent.tsx";
import {StatisticsContent} from "./components/StatisticsContent.tsx";
import {Layout} from "./components/Layout.tsx";
import {Profile} from "./components/Profile.tsx";

// Wrapper component для использования хуков
const AppContent: React.FC = () => {
    useTokenExpiration(); // Проверка истечения токена

    return (
        <Routes>
            {/*<Route path="/login" element={<Login />} />*/}
            {/*<Route*/}
            {/*    path="/dashboard"*/}
            {/*    element={*/}
            {/*        <ProtectedRoute>*/}
            {/*            <Dashboard />*/}
            {/*            <Statistic />*/}
            {/*        </ProtectedRoute>*/}
            {/*    }*/}
            {/*/>*/}
            {/* Protected routes with shared layout */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <DashboardContent />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/statistics"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <StatisticsContent />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <Profile />
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/faq"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <div className="p-6">
                                <h1 className="text-2xl font-bold">FAQ</h1>
                                {/* FAQ content */}
                            </div>
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/subscription"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <div className="p-6">
                                <h1 className="text-2xl font-bold">Подписка</h1>
                                {/* Subscription content */}
                            </div>
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route path="/oauth-callback" element={<OAuthCallback />} />
            {/*<Route path="/" element={<Navigate to="/dashboard" replace />} />*/}
            <Route path="/" element={<Landing />} />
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