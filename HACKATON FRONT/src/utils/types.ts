export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}
// Type pour l'erreur de ton API
export interface ApiError {
  message: string;
  statusCode: number;
  errors?: string[];
}
