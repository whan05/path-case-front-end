import { apiClient } from '../../helpers'

export class TestRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async create(payload) {
    const { data } = await this.httpClient.post('/tests', payload)

    return data
  }

  async getByProject(projectId, params) {
    const { data } = await this.httpClient.get(`/tests/project/${projectId}`, {
      params,
    })

    return data
  }

  async getById(id) {
    const { data } = await this.httpClient.get(`/tests/${id}`)

    return data
  }

  async update(id, payload) {
    const { data } = await this.httpClient.patch(`/tests/${id}`, payload)

    return data
  }

  async delete(id) {
    const { data } = await this.httpClient.delete(`/tests/${id}`)

    return data
  }
}

export const testRepository = new TestRepository()
