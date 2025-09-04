import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router';

export const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
                            <Link
                                to="/"
                                className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
                            >
                                Главная
                            </Link>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                                <div className="text-sm text-gray-700">
                                    {user?.firstName} {user?.lastName}
                                </div>
                                <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium">
                                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                                </div>
                            </div>

                            <button
                                onClick={logout}
                                className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
                            >
                                Выйти
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="bg-white overflow-hidden shadow rounded-lg">
                        <div className="px-4 py-5 sm:p-6">
                            <h2 className="text-lg font-medium text-gray-900 mb-4">
                                Информация о пользователе
                            </h2>

                            <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                                <div>
                                    <dt className="text-sm font-medium text-gray-500">ID</dt>
                                    <dd className="mt-1 text-sm text-gray-900">{user?.id}</dd>
                                </div>

                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                                    <dd className="mt-1 text-sm text-gray-900">{user?.email}</dd>
                                </div>

                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Имя</dt>
                                    <dd className="mt-1 text-sm text-gray-900">{user?.firstName}</dd>
                                </div>

                                <div>
                                    <dt className="text-sm font-medium text-gray-500">Фамилия</dt>
                                    <dd className="mt-1 text-sm text-gray-900">{user?.lastName}</dd>
                                </div>

                                {user?.middleName && (
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Отчество</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.middleName}</dd>
                                    </div>
                                )}

                                {user?.roles && user.roles.length > 0 && (
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Роли</dt>
                                        <dd className="mt-1 text-sm text-gray-900">
                                            <div className="flex flex-wrap gap-2">
                                                {user.roles.map((role) => (
                                                    <span
                                                        key={role}
                                                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                                                    >
                            {role}
                          </span>
                                                ))}
                                            </div>
                                        </dd>
                                    </div>
                                )}
                            </dl>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};