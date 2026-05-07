import api from './api';

export const orcamentosService = {
  listar: async (status = '', search = '') => {
    const response = await api.get('/api/orcamentos/', {
      params: { status_filter: status, search },
    });
    return response.data;
  },

  obter: async (id) => {
    const response = await api.get(`/api/orcamentos/${id}`);
    return response.data;
  },

  criar: async (orcamento) => {
    const response = await api.post('/api/orcamentos/', orcamento);
    return response.data;
  },

  atualizar: async (id, orcamento) => {
    const response = await api.put(`/api/orcamentos/${id}`, orcamento);
    return response.data;
  },

  aprovar: async (id) => {
    const response = await api.post(`/api/orcamentos/${id}/aprovar`);
    return response.data;
  },

  deletar: async (id) => {
    const response = await api.delete(`/api/orcamentos/${id}`);
    return response.data;
  },
};