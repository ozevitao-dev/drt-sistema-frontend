import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/auth';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">DRT Sistema</div>
        <div className="navbar-menu">
          <a href="/clientes">Clientes</a>
          <a href="/orcamentos">Orçamentos</a>
          <a href="/ordens">Ordens de Serviço</a>
          <button onClick={handleLogout} className="logout-btn">Sair</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <h1>Bem-vindo, {user.name}!</h1>
        <p>Email: {user.email}</p>
        <p>Função: {user.role}</p>

        <div className="dashboard-grid">
          <div className="card">
            <h3>Clientes</h3>
            <p>Gerenciar clientes</p>
            <a href="/clientes" className="btn">Acessar</a>
          </div>

          <div className="card">
            <h3>Orçamentos</h3>
            <p>Criar e gerenciar orçamentos</p>
            <a href="/orcamentos" className="btn">Acessar</a>
          </div>

          <div className="card">
            <h3>Ordens de Serviço</h3>
            <p>Acompanhar ordens de serviço</p>
            <a href="/ordens" className="btn">Acessar</a>
          </div>
        </div>
      </div>
    </div>
  );
}