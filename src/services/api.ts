import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.api.interceptors.request.use(
      (config) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          this.removeToken();
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/login';
          }
        }
        return Promise.reject(error);
      }
    );
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  private removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }

  async register(data: any) {
    return this.api.post('/register', data);
  }

  async login(data: any) {
    return this.api.post('/login', data);
  }

  async logout() {
    return this.api.post('/logout');
  }

  async getMe() {
    return this.api.get('/me');
  }

  async refreshToken() {
    return this.api.post('/refresh');
  }

  async searchFlights(params: any) {
    return this.api.post('/flights/search', params);
  }

  async getFlights(params?: any) {
    return this.api.get('/flights', { params });
  }

  async getFlight(id: number) {
    return this.api.get(`/flights/${id}`);
  }

  async searchHotels(params: any) {
    return this.api.post('/hotels/search', params);
  }

  async getHotels(params?: any) {
    return this.api.get('/hotels', { params });
  }

  async getHotel(id: number) {
    return this.api.get(`/hotels/${id}`);
  }

  async searchCars(params: any) {
    return this.api.post('/cars/search', params);
  }

  async getCars(params?: any) {
    return this.api.get('/cars', { params });
  }

  async getCar(id: number) {
    return this.api.get(`/cars/${id}`);
  }

  async getCruises(params?: any) {
    return this.api.get('/cruises', { params });
  }

  async getCruise(id: number) {
    return this.api.get(`/cruises/${id}`);
  }

  async getCircuits(params?: any) {
    return this.api.get('/circuits', { params });
  }

  async getCircuit(id: number) {
    return this.api.get(`/circuits/${id}`);
  }

  async createBooking(data: any) {
    return this.api.post('/bookings', data);
  }

  async getBookings(params?: any) {
    return this.api.get('/bookings', { params });
  }

  async getBooking(id: number) {
    return this.api.get(`/bookings/${id}`);
  }

  async cancelBooking(id: number) {
    return this.api.post(`/bookings/${id}/cancel`);
  }

  async initializePayment(data: any) {
    return this.api.post('/payments/initialize', data);
  }

  async getPayments(params?: any) {
    return this.api.get('/payments', { params });
  }

  async getPayment(id: number) {
    return this.api.get(`/payments/${id}`);
  }

  async checkPaymentStatus(transactionId: string) {
    return this.api.get(`/payments/status/${transactionId}`);
  }

  async createReview(data: any) {
    return this.api.post('/reviews', data);
  }

  async getReviews(params: any) {
    return this.api.get('/reviews', { params });
  }

  async getClientDashboard() {
    return this.api.get('/dashboard/client');
  }

  async getAdminDashboard() {
    return this.api.get('/dashboard/admin');
  }
}

export default new ApiService();
