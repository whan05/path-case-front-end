import { apiClient } from '../../helpers'

export class ProjectRepository {
  constructor(httpClient = apiClient) {
    this.httpClient = httpClient
  }

  async create(payload) {
    const { data } = await this.httpClient.post('/projects', payload)

    return data
  }

  async getAll(params) {
    const { data } = await this.httpClient.get('/projects', { params })

    return data
  }

  async getById(id) {
    const { data } = await this.httpClient.get(`/projects/${id}`)

    return data
  }

  async update(id, payload) {
    const { data } = await this.httpClient.patch(`/projects/${id}`, payload)

    return data
  }

  async delete(id) {
    const { data } = await this.httpClient.delete(`/projects/${id}`)

    return data
  }

  async assignUser(projectId, userId) {
    const { data } = await this.httpClient.patch(
      `/projects/assign-user-project/${projectId}/${userId}`,
    )

    return data
  }
}

export const projectRepository = new ProjectRepository()
