// src/admin/AdminShell.jsx
import React from 'react';


const AdminShell = ({ children }) => {
  return (
    <div className="admin-wrapper">
      <main className="admin-main">{children}</main>
    </div>
  );
};

export default AdminShell;
