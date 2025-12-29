import React, { useState, useEffect } from 'react';
import AdminLayout from './admin/AdminLayout';
import Login from './admin/Login';

const Admin: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // Optional: Persist session
    useEffect(() => {
        const auth = sessionStorage.getItem('admin_auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogin = () => {
        setIsAuthenticated(true);
        sessionStorage.setItem('admin_auth', 'true');
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    return <AdminLayout />;
};

export default Admin;
