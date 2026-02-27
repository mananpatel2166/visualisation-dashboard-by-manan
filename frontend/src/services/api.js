import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchInsights = async (params = {}) => {
    try {
        const response = await api.get('/data/', { params });
        return response.data;
    } catch (error) {
        console.error('Error fetching insights:', error);
        throw error;
    }
};

export const fetchFilters = async () => {
    try {
        const response = await api.get('/data/filters/');
        return response.data;
    } catch (error) {
        console.error('Error fetching filters:', error);
        throw error;
    }
};

export const fetchStatistics = async (params = {}) => {
    try {
        const response = await api.get('/data/statistics/', { params });
        return response.data;
    } catch (error) {
        console.error('Error fetching statistics:', error);
        throw error;
    }
};

export default api;
