import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import '../index.css'; // Global styles (Tailwind)
import '../app.css';   // App styles
import AdminPage from './AdminPage';
import AdminLoginPage from './AdminLoginPage';
import RequireAuth from './RequireAuth';
import AdminShell from './AdminShell';

const container = document.getElementById('admin-root');
const root = createRoot(container);

root.render(
    <Router>
        <Routes>
            <Route path="/admin/login" element={<AdminShell><AdminLoginPage /></AdminShell>} />
            <Route path="/admin" element={<AdminShell><RequireAuth><AdminPage /></RequireAuth></AdminShell>} />
        </Routes>
    </Router>
);
