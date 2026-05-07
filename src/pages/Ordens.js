import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ordensService } from '../services/ordens';
import { authService } from '../services/auth';
import '../styles/Ordens.css';

export default function Ordens() {
  const [ordens, setOrdens] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
    } else {
      carregarOrdens();
    }
  }, [navigate]);

  const carregarOrdens = async () => {
    setLoading(true);
    try {
      const data = await ordensService.listar(statusFilter, search);
      setOrdens(data);
    } catch (error) {
      console.error('Erro ao carregar ordens:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConcluir = async (id) => {
    try {
      await ordensService.concluir(id, 'dinheiro');
      carregarOrdens();
      alert('Ordem de serviço concluída com sucesso!');
    } catch (error) {
      console.error('Erro ao concluir ordem:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    carregarOrdens();
  };

  return (
    <div className="ordens-container">
      <nav className="navbar">
        <div className="navbar-brand">DRT Sistema</div>
        <div className="navbar-menu">
          <a href="/dashboard">Dashboard</a>
          <a href="/clientes">Clientes</a>
          <a href="/orcamentos">Orçamentos</a>
          <button onClick={() => { authService.logout(); navigate('/login'); }} className="logout-btn">Sair</button>
        </div>
      </nav>

      <div className="ordens-content">
        <h1>Ordens de Serviço</h1>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Buscar ordem..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Todos os status</option>
            <option value="aberta">Aberta</option>
            <option value="em_andamento">Em Andamento</option>
            <option value="concluida">Concluída</option>
          </select>
          <button type="submit">Buscar</button>
        </form>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <table className="ordens-table">
            <thead>
              <tr>
                <th>Número</th>
                <th>Cliente</th>
                <th>Equipamento</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Data Entrada</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {ordens.map((ordem) => (
                <tr key={ordem.id}>
                  <td>#{ordem.numero}</td>
                  <td>{ordem.cliente?.nome || 'N/A'}</td>
                  <td>{ordem.tipo_equipamento} - {ordem.marca}</td>
                  <td>R$ {parseFloat(ordem.valor_total).toFixed(2)}</td>
                  <td>
                    <span className={`status status-${ordem.status}`}>
                      {ordem.status}
                    </span>
                  </td>
                  <td>{new Date(ordem.created_at).toLocaleDateString('pt-BR')}</td>
                  <td>
                    {ordem.status !== 'concluida' && (
                      <button onClick={() => handleConcluir(ordem.id)} className="btn-small">
                        Concluir
                      </button>
                    )}
                    <button className="btn-small btn-danger">Deletar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}