/**
 * Contract for API client interactions.
 */
export interface ApiClient {
  /**
   * Sends a request to the configured API endpoint.
   */
  request<T>(path: string, init?: RequestInit): Promise<T>;
}
