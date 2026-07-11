/**
 * Generic API response shapes.
 */
export interface ApiResponse<T> {
  /** Indicates whether the request succeeded. */
  success: boolean;
  /** Payload returned by the API. */
  data?: T;
  /** Error message when applicable. */
  error?: string;
}

export interface ApiError {
  /** Error message. */
  message: string;
}
