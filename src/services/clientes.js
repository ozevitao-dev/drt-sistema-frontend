import api from './api';

export const clientesService = {
  listar: async (search = '') => {
    const response = await api.get('/api/clientes/', {
      params: { search },
    });
    return response.data;
  },

  obter: async (id) => {
    const response = await api.get(`/api/clientes/${id}`);
    return response.data;
  },

  criar: async (cliente) => {
    const response = await api.post('/api/clientes/', cliente);
    return response.data;
  },

  atualizar: async (id, cliente) => {
    const response = await api.put(`/api/clientes/${id}`, cliente);
    return response.data;
  },

  deletar: async (id) => {
    const response = await api.delete(`/api/clientes/${id}`);
    return response.data;
  },
};