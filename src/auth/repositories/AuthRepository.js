import { apiClient } from '../../helpers'
import { normalizeAuthResponse } from '../helpers'

class AuthRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async register(payload) {
    const { data } = await this.httpClient.post('/auth/register', payload)

    return normalizeAuthResponse(data)
  }

  async login(payload) {
    const { data } = await this.httpClient.post('/auth/login', payload)

    return normalizeAuthResponse(data)
  }

  async getProfile() {
    const { data } = await this.httpClient.get('/auth/profile')

    return data
  }
}

export const authRepository = new AuthRepository()

export default AuthRepository
