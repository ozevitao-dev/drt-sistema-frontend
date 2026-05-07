import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { clientesService } from '../services/clientes';
import { authService } from '../services/auth';
import '../styles/Clientes.css';

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    whatsapp: '',
    email: '',
    cpf_cnpj: '',
    endereco: '',
    cidade: '',
    estado: '',
    cep: '',
    bairro: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
    } else {
      carregarClientes();
    }
  }, [navigate]);

  const carregarClientes = async () => {
    setLoading(true);
    try {
      const data = await clientesService.listar(search);
      setClientes(data);
    } catch (error) {
      console.error('Erro ao carregar clientes:', error);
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
      await clientesService.criar(formData);
      setFormData({
        nome: '',
        telefone: '',
        whatsapp: '',
        email: '',
        cpf_cnpj: '',
        endereco: '',
        cidade: '',
        estado: '',
        cep: '',
        bairro: '',
      });
      setShowForm(false);
      carregarClientes();
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    carregarClientes();
  };

  return (
    <div className="clientes-container">
      <nav className="navbar">
        <div className="navbar-brand">DRT Sistema</div>
        <div className="navbar-menu">
          <a href="/dashboard">Dashboard</a>
          <a href="/orcamentos">Orçamentos</a>
          <a href="/ordens">Ordens de Serviço</a>
          <button onClick={() => { authService.logout(); navigate('/login'); }} className="logout-btn">Sair</button>
        </div>
      </nav>

      <div className="clientes-content">
        <h1>Clientes</h1>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Buscar cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit">Buscar</button>
        </form>

        <button onClick={() => setShowForm(!showForm)} className="btn-novo">
          {showForm ? 'Cancelar' : 'Novo Cliente'}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} className="cliente-form">
            <div className="form-row">
              <input
                type="text"
                name="nome"
                placeholder="Nome"
                value={formData.nome}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="telefone"
                placeholder="Telefone"
                value={formData.telefone}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="whatsapp"
                placeholder="WhatsApp"
                value={formData.whatsapp}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="cpf_cnpj"
                placeholder="CPF/CNPJ"
                value={formData.cpf_cnpj}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="endereco"
                placeholder="Endereço"
                value={formData.endereco}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="cidade"
                placeholder="Cidade"
                value={formData.cidade}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="estado"
                placeholder="Estado"
                value={formData.estado}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-row">
              <input
                type="text"
                name="cep"
                placeholder="CEP"
                value={formData.cep}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="bairro"
                placeholder="Bairro"
                value={formData.bairro}
                onChange={handleInputChange}
              />
            </div>

            <button type="submit" className="btn-submit">Salvar Cliente</button>
          </form>
        )}

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <table className="clientes-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Cidade</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.telefone}</td>
                  <td>{cliente.email}</td>
                  <td>{cliente.cidade}</td>
                  <td>
                    <button className="btn-small">Editar</button>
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