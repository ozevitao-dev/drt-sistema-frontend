import api from './api';

export const ordensService = {
  listar: async (status = '', search = '') => {
    const response = await api.get('/api/ordens/', {
      params: { status_filter: status, search },
    });
    return response.data;
  },

  obter: async (id) => {
    const response = await api.get(`/api/ordens/${id}`);
    return response.data;
  },

  criar: async (ordem) => {
    const response = await api.post('/api/ordens/', ordem);
    return response.data;
  },

  atualizar: async (id, ordem) => {
    const response = await api.put(`/api/ordens/${id}`, ordem);
    return response.data;
  },

  concluir: async (id, forma_pagamento = '') => {
    const response = await api.post(`/api/ordens/${id}/concluir`, null, {
      params: { forma_pagamento },
    });
    return response.data;
  },

  deletar: async (id) => {
    const response = await api.delete(`/api/ordens/${id}`);
    return response.data;
  },
};