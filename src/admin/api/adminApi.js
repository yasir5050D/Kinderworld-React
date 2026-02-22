import { apiClient, API_BASE_URL, publicApi } from './axiosClient';

export function getApiErrorMessage(error) {
  const data = error?.response?.data;
  const validationErrors = data?.errors;
  if (validationErrors && typeof validationErrors === 'object') {
    const firstMessage = Object.values(validationErrors)
      .flat()
      .find((message) => typeof message === 'string' && message.trim().length > 0);

    if (firstMessage) {
      return firstMessage;
    }
  }

  return (
    data?.message ||
    data?.detail ||
    data?.title ||
    error?.message ||
    'Something went wrong.'
  );
}

export function toAbsoluteUrl(url) {
  if (!url) {
    return '';
  }

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export const authApi = {
  async login(payload) {
    const response = await publicApi.post('/api/auth/login', payload);
    return response.data;
  },
};

export const galleryApi = {
  async list(params) {
    const response = await apiClient.get('/api/admin/gallery', { params });
    return response.data;
  },
  async create(formData) {
    const response = await apiClient.post('/api/admin/gallery', formData);
    return response.data;
  },
  async update(id, formData) {
    try {
      const response = await apiClient.put(`/api/admin/gallery/${id}`, formData);
      return response.data;
    } catch (error) {
      if (error?.response?.status === 405) {
        const fallback = await apiClient.post(`/api/admin/gallery/${id}`, formData);
        return fallback.data;
      }

      throw error;
    }
  },
  async remove(id) {
    await apiClient.delete(`/api/admin/gallery/${id}`);
  },
};

export const galleryCategoriesApi = {
  async list() {
    const response = await apiClient.get('/api/admin/gallery-categories');
    return response.data;
  },
  async create(payload) {
    const response = await apiClient.post('/api/admin/gallery-categories', payload);
    return response.data;
  },
  async update(id, payload) {
    const response = await apiClient.put(`/api/admin/gallery-categories/${id}`, payload);
    return response.data;
  },
  async remove(id) {
    await apiClient.delete(`/api/admin/gallery-categories/${id}`);
  },
};

export const teachersApi = {
  async list(params) {
    const response = await apiClient.get('/api/admin/teachers', { params });
    return response.data;
  },
  async create(formData) {
    const response = await apiClient.post('/api/admin/teachers', formData);
    return response.data;
  },
  async update(id, formData) {
    try {
      const response = await apiClient.put(`/api/admin/teachers/${id}`, formData);
      return response.data;
    } catch (error) {
      if (error?.response?.status === 405) {
        const fallback = await apiClient.post(`/api/admin/teachers/${id}`, formData);
        return fallback.data;
      }

      throw error;
    }
  },
  async remove(id) {
    await apiClient.delete(`/api/admin/teachers/${id}`);
  },
};

export const notificationsApi = {
  async list(params) {
    const response = await apiClient.get('/api/admin/notifications', { params });
    return response.data;
  },
  async create(formData) {
    const response = await apiClient.post('/api/admin/notifications', formData);
    return response.data;
  },
  async update(id, formData) {
    try {
      const response = await apiClient.put(`/api/admin/notifications/${id}`, formData);
      return response.data;
    } catch (error) {
      if (error?.response?.status === 405) {
        const fallback = await apiClient.post(`/api/admin/notifications/${id}`, formData);
        return fallback.data;
      }

      throw error;
    }
  },
  async remove(id) {
    await apiClient.delete(`/api/admin/notifications/${id}`);
  },
};

export const notificationTypesApi = {
  async list() {
    const response = await apiClient.get('/api/admin/notification-types');
    return response.data;
  },
  async create(payload) {
    const response = await apiClient.post('/api/admin/notification-types', payload);
    return response.data;
  },
  async update(id, payload) {
    const response = await apiClient.put(`/api/admin/notification-types/${id}`, payload);
    return response.data;
  },
  async remove(id) {
    await apiClient.delete(`/api/admin/notification-types/${id}`);
  },
};
