import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orcamentosService } from '../services/orcamentos';
import { authService } from '../services/auth';
import '../styles/Orcamentos.css';

export default function Orcamentos() {
  const [orcamentos, setOrcamentos] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome_cliente: '',
    telefone_cliente: '',
    tipo_equipamento: 'notebook',
    marca: '',
    modelo: '',
    numero_serie: '',
    descricao: '',
    valor_pecas: 0,
    valor_mao_de_obra: 0,
    valor_total: 0,
    forma_pagamento: 'dinheiro',
    status: 'pendente',
    observacoes: '',
    origem: 'whatsapp',
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
    } else {
      carregarOrcamentos();
    }
  }, [navigate]);

  const carregarOrcamentos = async () => {
    setLoading(true);
    try {
      const data = await orcamentosService.listar(statusFilter, search);
      setOrcamentos(data);
    } catch (error) {
      console.error('Erro ao carregar orçamentos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const valor_total = parseFloat(formData.valor_pecas) + parseFloat(formData.valor_mao_de_obra);
      await orcamentosService.criar({ ...formData, valor_total });
      setFormData({
        nome_cliente: '',
        telefone_cliente: '',
        tipo_equipamento: 'notebook',
        marca: '',
        modelo: '',
        numero_serie: '',
        descricao: '',
        valor_pecas: 0,
        valor_mao_de_obra: 0,
        valor_total: 0,
        forma_pagamento: 'dinheiro',
        status: 'pendente',
        observacoes: '',
        origem: 'whatsapp',
      });
      setShowForm(false);
      carregarOrcamentos();
    } catch (error) {
      console.error('Erro ao criar orçamento:', error);
    }
  };

  const handleAprovar = async (id) => {
    try {
      await orcamentosService.aprovar(id);
      carregarOrcamentos();
      alert('Orçamento aprovado! Ordem de serviço criada.');
    } catch (error) {
      console.error('Erro ao aprovar orçamento:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    carregarOrcamentos();
  };

  return (
    <div className="orcamentos-container">
      <nav className="navbar">
        <div className="navbar-brand">DRT Sistema</div>
        <div className="navbar-menu">
          <a href="/dashboard">Dashboard</a>
          <a href="/clientes">Clientes</a>
          <a href="/ordens">Ordens de Serviço</a>
          <button onClick={() => { authService.logout(); navigate('/login'); }} className="logout-btn">Sair</button>
        </div>
      </nav>

      <div className="orcamentos-content">
        <h1>Orçamentos</h1>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Buscar orçamento..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Todos os status</option>
            <option value="pendente">Pendente</option>
            <option value="aprovado">Aprovado</option>
            <option value="rejeitado">Rejeitado</option>
          </select>
          <button type="submit">Buscar</button>
        </form>

        <button onClick={() => setShowForm(!showForm)} className="btn-novo">
          {showForm ? 'Cancelar' : 'Novo Orçamento'}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} className="orcamento-form">
            <div className="form-row">
              <input
                type="text"
                name="nome_cliente"
                placeholder="Nome do Cliente"
                value={formData.nome_cliente}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="telefone_cliente"
                placeholder="Telefone"
                value={formData.telefone_cliente}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <select name="tipo_equipamento" value={formData.tipo_equipamento} onChange={handleInputChange}>
                <option value="notebook">Notebook</option>
                <option value="desktop">Desktop</option>
                <option value="tablet">Tablet</option>
                <option value="smartphone">Smartphone</option>
                <option value="impressora">Impressora</option>
              </select>
              <input
                type="text"
                name="marca"
                placeholder="Marca"
                value={formData.marca}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="modelo"
                placeholder="Modelo"
                value={formData.modelo}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="numero_serie"
                placeholder="Número de Série"
                value={formData.numero_serie}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <textarea
                name="descricao"
                placeholder="Descrição do Problema"
                value={formData.descricao}
                onChange={handleInputChange}
                rows="3"
              />
            </div>

            <div className="form-row">
              <input
                type="number"
                name="valor_pecas"
                placeholder="Valor de Peças"
                value={formData.valor_pecas}
                onChange={handleInputChange}
                step="0.01"
              />
              <input
                type="number"
                name="valor_mao_de_obra"
                placeholder="Valor Mão de Obra"
                value={formData.valor_mao_de_obra}
                onChange={handleInputChange}
                step="0.01"
              />
            </div>

            <div className="form-row">
              <select name="forma_pagamento" value={formData.forma_pagamento} onChange={handleInputChange}>
                <option value="dinheiro">Dinheiro</option>
                <option value="cartao">Cartão</option>
                <option value="pix">PIX</option>
                <option value="cheque">Cheque</option>
              </select>
              <select name="origem" value={formData.origem} onChange={handleInputChange}>
                <option value="whatsapp">WhatsApp</option>
                <option value="telefone">Telefone</option>
                <option value="presencial">Presencial</option>
                <option value="email">Email</option>
              </select>
            </div>

            <div className="form-row">
              <textarea
                name="observacoes"
                placeholder="Observações"
                value={formData.observacoes}
                onChange={handleInputChange}
                rows="2"
              />
            </div>

            <button type="submit" className="btn-submit">Salvar Orçamento</button>
          </form>
        )}

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <table className="orcamentos-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Equipamento</th>
                <th>Valor Total</th>
                <th>Status</th>
                <th>Data</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {orcamentos.map((orcamento) => (
                <tr key={orcamento.id}>
                  <td>{orcamento.nome_cliente}</td>
                  <td>{orcamento.tipo_equipamento} - {orcamento.marca}</td>
                  <td>R$ {parseFloat(orcamento.valor_total).toFixed(2)}</td>
                  <td>
                    <span className={`status status-${orcamento.status}`}>
                      {orcamento.status}
                    </span>
                  </td>
                  <td>{new Date(orcamento.created_at).toLocaleDateString('pt-BR')}</td>
                  <td>
                    {orcamento.status === 'pendente' && (
                      <button onClick={() => handleAprovar(orcamento.id)} className="btn-small">
                        Aprovar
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