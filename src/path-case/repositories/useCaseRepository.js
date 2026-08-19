import { apiClient } from '../../helpers'

export class TestCaseRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async create(payload) {
    const { data } = await this.httpClient.post('/test-cases', payload)

    return data
  }

  async getByTest(testId, params) {
    const { data } = await this.httpClient.get(`/test-cases/test/${testId}`, {
      params,
    })

    return data
  }

  async getById(id) {
    const { data } = await this.httpClient.get(`/test-cases/${id}`)

    return data
  }

  async update(id, payload) {
    const { data } = await this.httpClient.patch(`/test-cases/${id}`, payload)

    return data
  }

  async delete(id) {
    const { data } = await this.httpClient.delete(`/test-cases/${id}`)

    return data
  }
}

export const testCaseRepository = new TestCaseRepository()
