import axios from 'axios'

const API_BASE_URL = 'https://b2205910-ngominhthien-project2-backend.onrender.com'

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Auth API
export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    getProfile: () => api.get('/auth/me')
}

// Books API
export const booksAPI = {
    getAll: () => api.get('/books'),
    getAvailable: () => api.get('/books/available'),
    getById: (id) => api.get(`/books/${id}`),
    create: (bookData) => api.post('/books', bookData),
    update: (id, bookData) => api.put(`/books/${id}`, bookData),
    delete: (id) => api.delete(`/books/${id}`)
}

// Borrow API
export const borrowAPI = {
    createRequest: (bookId) => api.post('/borrow', { bookId }),
    getMyRequests: () => api.get('/borrow/my-requests'),
    getAllRequests: () => api.get('/borrow/all'),
    approveRequest: (id) => api.put(`/borrow/${id}/approve`),
    markBorrowed: (id) => api.put(`/borrow/${id}/borrow`),
    markReturned: (id) => api.put(`/borrow/${id}/return`)
}

export default api
