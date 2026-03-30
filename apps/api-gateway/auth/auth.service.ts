import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AuthService {

  private AUTH_SERVICE_URL = 'http://localhost:3001';

  async register(email: string, password: string) {
    const response = await axios.post(
      `${this.AUTH_SERVICE_URL}/auth/register`,
      { email, password }
    );

    return response.data;
  }

  async login(email: string, password: string) {
    const response = await axios.post(
      `${this.AUTH_SERVICE_URL}/auth/login`,
      { email, password }
    );

    return response.data;
  }

  async getUsers() {
    const response = await axios.get(
      `${this.AUTH_SERVICE_URL}/auth/users`
    );

    return response.data;
  }

}