import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router';
import {AuthProvider} from './contexts/AuthContext';
import {VacancyProcessProvider} from './contexts/VacancyProcessContext';
import {ProtectedRoute} from './components/ProtectedRoute';
import {OAuthCallback} from './components/OAuthCallback';
import {Search} from "./components/Search.tsx";
import {Statistics} from "./components/Statistics.tsx";
import {Layout} from "./components/Layout.tsx";
import {LayoutMobile} from "./components/mobile/LayoutMobile.tsx";
import {Profile} from "./components/Profile.tsx";
import CadraGeneralPage from "./components/CadraGeneralPage.tsx";
import {useMediaQuery} from 'react-responsive';
import SearchMobile from "./components/mobile/SearchMobile.tsx";
import StatisticMobile from "./components/mobile/StatisticMobile.tsx";
import ProfileMobile from "./components/mobile/ProfileMobile.tsx";
import Tariffs from "./components/Tariffs.tsx";
import Offerta from "./components/Offerta.tsx";
import GeneralPage1 from "./components/mobile/GeneralPage1.tsx";
import Policy from './components/Policy.tsx';
import TarifsMobile from "./components/mobile/TarifsMobile.tsx";

const AppContent: React.FC = () => {
    const isMobile = useMediaQuery({maxWidth: 1350});

    return (
        <Routes>
            <Route
                path="/search"
                element={
                    // <LayoutMobile>
                    //     <SearchMobile/>
                    // </LayoutMobile>
                    <ProtectedRoute>
                        {isMobile ? (
                            <LayoutMobile>
                                <SearchMobile/>
                            </LayoutMobile>
                        ) : (
                            <Layout>
                                <Search/>
                            </Layout>
                        )}
                    </ProtectedRoute>
                }
            />
            <Route
                path="/statistics"
                element={
                    <ProtectedRoute>
                        {isMobile ? (
                            <LayoutMobile>
                                <StatisticMobile/>
                            </LayoutMobile>
                        ) : (
                            <Layout>
                                <Statistics/>
                            </Layout>
                        )}
                    </ProtectedRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    // <LayoutMobile>
                    //     <ProfileMobile/>
                    // </LayoutMobile>
                    <ProtectedRoute>
                        {isMobile ? (
                            <LayoutMobile>
                                <ProfileMobile/>
                            </LayoutMobile>
                        ) : (
                            <Layout>
                                <Profile/>
                            </Layout>
                        )}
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
                    // <LayoutMobile>
                    //     <TarifsMobile inside={true}/>
                    // </LayoutMobile>
                    <ProtectedRoute>
                        {isMobile ? (
                            <LayoutMobile>
                                <TarifsMobile inside={true}/>
                            </LayoutMobile>
                        ) : (
                            <Layout>
                                <Tariffs inside={true}/>
                            </Layout>
                        )}
                    </ProtectedRoute>
                }
            />
            <Route path="/oauth-callback" element={<OAuthCallback/>}/>
            <Route path="/info/oferta" element={<Offerta/>}/>
            <Route path="/info/policy" element={<Policy/>}/>
            <Route path="/" element={
                <div>
                    {isMobile ? <GeneralPage1/> : <CadraGeneralPage/>}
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
                <VacancyProcessProvider>
                    <AppContent/>
                </VacancyProcessProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;