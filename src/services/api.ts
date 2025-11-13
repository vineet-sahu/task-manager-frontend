import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
})

api.interceptors.response.use(
  response => response,
  async error => {
    if (error.response?.status === 401) {
        console.log("Not Authenticated");
    }else if (error.response?.status === 403) {
        console.log("Not Authorised");
    }
    else if (error.response?.status === 404) {
        console.log("Not Found");
    }
    else if (error.response?.status === 500) {
        console.log("Server Error");
    }
    return Promise.reject(error)
  }
)

export default api