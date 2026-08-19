import { apiClient } from '../../helpers'

export class CompanyRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async create(payload) {
    const { data } = await this.httpClient.post('/companies/create', payload)

    return data
  }

  async getAll(params) {
    const { data } = await this.httpClient.get('/companies', { params })

    return data
  }

  async getById(id) {
    const { data } = await this.httpClient.get(`/companies/${id}`)

    return data
  }

  async update(id, payload) {
    const { data } = await this.httpClient.patch(`/companies/${id}`, payload)

    return data
  }

  async delete(id) {
    const { data } = await this.httpClient.delete(`/companies/${id}`)

    return data
  }

  async assignUser(companyId, userId) {
    const { data } = await this.httpClient.patch(
      `/companies/${companyId}/assign-user/${userId}`,
    )

    return data
  }
}

export const companyRepository = new CompanyRepository()
