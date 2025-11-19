import { apiClient, type ApiResponse } from '@utils/api'

class MonitoringService {
  async getSystemMetrics(): Promise<ApiResponse<{ metrics: Record<string, any> }>> {
    return apiClient.request('/admin/monitoring/metrics')
  }
}

export const monitoringService = new MonitoringService()

