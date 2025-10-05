import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router';
import {AuthProvider} from './contexts/AuthContext';
import {ProtectedRoute} from './components/ProtectedRoute';
import {OAuthCallback} from './components/OAuthCallback';
// import {Landing} from "./components/Landing.tsx";
import {Search} from "./components/Search.tsx";
import {Statistics} from "./components/Statistics.tsx";
import {Layout} from "./components/Layout.tsx";
import {Profile} from "./components/Profile.tsx";
// import Navigator1 from "./components/Navigator1.tsx";
import CadraGeneralPage from "./components/CadraGeneralPage.tsx";
import MobileGeneralPage from "./components/mobile/MobileGeneralPage.tsx";
import {useMediaQuery} from 'react-responsive';
import SearchMobile from "./components/mobile/SearchMobile.tsx";
import StatisticMobile from "./components/mobile/StatisticMobile.tsx";
import TarifsDashboardMobile from "./components/mobile/TarifsDashboardMobile.tsx";
import ProfileMobile from "./components/mobile/ProfileMobile.tsx";

// Wrapper component для использования хуков
const AppContent: React.FC = () => {
    const isMobile = useMediaQuery({maxWidth: 1350});

    return (
        <Routes>
            <Route
                path="/search"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <div>
                                {isMobile ? <SearchMobile/> : <Search/>}
                            </div>
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/statistics"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <div>
                                {isMobile ? <StatisticMobile/> : <Statistics/>}
                            </div>
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Layout>
                            <div>
                                {isMobile ? <ProfileMobile/> : <Profile/>}
                            </div>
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
                            <TarifsDashboardMobile/>
                        </Layout>
                    </ProtectedRoute>
                }
            />
            <Route path="/oauth-callback" element={<OAuthCallback/>}/>
            <Route path="/" element={
                <div>
                    {isMobile ? <MobileGeneralPage/> : <CadraGeneralPage/>}
                </div>
            }/>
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
                <AppContent/>
            </AuthProvider>
        </Router>
    );
}

export default App;