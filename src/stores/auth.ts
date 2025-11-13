import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'


interface User {
  id: number
  name: string
  email: string
  [key: string]: any
}

interface SigninCredentials {
  email?: string
  username?: string
  password: string
}

interface RegisterData {
  name?: string
  email: string
  password: string
  [key: string]: any
}

interface ApiResponse {
  user: User
  [key: string]: any
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => !!user.value)
  const currentUser = computed(() => user.value)

  async function signin(credentials: SigninCredentials): Promise<ApiResponse> {
    loading.value = true
    error.value = null

    try {
      const response = await api.post(
        '/apihttp://localhost:3000/api/v1/auth/signin',
        JSON.stringify(credentials)
      )

      if (response.status !== 200) {
        const errorData = await response.data;
        throw new Error(errorData.message || 'Signin failed')
      }

      const data: ApiResponse = await response.data
      user.value = data.user
      return data
    } catch (err: any) {
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(userData: RegisterData): Promise<ApiResponse> {
    loading.value = true
    error.value = null
  
    try {
      const response = await api.post('http://localhost:3000/api/v1/auth/register', userData)
  
      const data: ApiResponse = response.data
      user.value = data.user
      return data
    } catch (err: any) {
      if (err.response) {
        const errorData = err.response.data
        throw new Error(errorData.message || 'User Registration failed')
      }
      error.value = err.message
      throw err
    } finally {
      loading.value = false
    }
  }
  
  async function logout(): Promise<void> {
    loading.value = true
    try {
      await api.post('http://localhost:3000/api/v1/auth/logout')
    } catch (err) {
      console.error('Logout error occurred:', err)
    } finally {
      user.value = null
      error.value = null
      loading.value = false
    }
  }
  
  async function fetchUser(): Promise<void> {
    loading.value = true
    try {
      const response = await api.get('http://localhost:3000/api/v1/auth/me')
      const data: ApiResponse = response.data
      user.value = data.user
    } catch (err: any) {
      user.value = null
      error.value = null
    } finally {
      loading.value = false
    }
  }
  

  return {
    user,
    loading,
    error,
    isAuthenticated,
    currentUser,
    signin,
    register,
    logout,
    fetchUser,
  }
}
);
