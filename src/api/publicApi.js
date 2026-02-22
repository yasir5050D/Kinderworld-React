import { publicApi, API_BASE_URL } from '../admin/api/axiosClient';

export function toAbsoluteUrl(url) {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${API_BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function getPublicErrorMessage(error) {
    const data = error?.response?.data;
    return (
        data?.message ||
        data?.detail ||
        data?.title ||
        error?.message ||
        'Something went wrong.'
    );
}

export const publicGalleryApi = {
    async list(params) {
        // Assuming the public endpoint is /api/gallery and accepts query params
        const response = await publicApi.get('/api/gallery', { params });
        return response.data;
    },
    async listCategories() {
        const response = await publicApi.get('/api/gallery-categories');
        return response.data;
    }
};

export const publicTeachersApi = {
    async list(params) {
        // Public endpoint for teachers
        const response = await publicApi.get('/api/teachers', { params });
        return response.data;
    }
};

export const publicNotificationsApi = {
    async list() {
        // Public endpoint for notifications
        const response = await publicApi.get('/api/notifications');
        return response.data;
    }
};
