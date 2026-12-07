import * as http from './http.js'

export const login = (credentials) => http.post('/login', credentials)

export const getMe = () => http.get('/me')