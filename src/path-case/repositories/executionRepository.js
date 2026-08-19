import { apiClient } from '../../helpers'

export class TestCaseProgressRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async create(payload) {
    const { data } = await this.httpClient.post('/test-case-progresses', payload)

    return data
  }

  async getByTestCase(testCaseId, params) {
    const { data } = await this.httpClient.get(
      `/test-case-progresses/test-case/${testCaseId}`,
      { params },
    )

    return data
  }

  async getById(id) {
    const { data } = await this.httpClient.get(`/test-case-progresses/${id}`)

    return data
  }

  async update(id, payload) {
    const { data } = await this.httpClient.patch(
      `/test-case-progresses/${id}`,
      payload,
    )

    return data
  }

  async delete(id) {
    const { data } = await this.httpClient.delete(`/test-case-progresses/${id}`)

    return data
  }
}

export const testCaseProgressRepository = new TestCaseProgressRepository()
