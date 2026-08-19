import { apiClient } from '../../helpers'

export class UserRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async getAll(params) {
    const { data } = await this.httpClient.get('/users', { params })

    return data
  }

  async getById(id) {
    const { data } = await this.httpClient.get(`/users/${id}`)

    return data
  }
}

export const userRepository = new UserRepository()
