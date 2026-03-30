import { Body, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import axios from 'axios';

@Controller()
export class AppController {
  // constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return {
      message: 'API Gateway works',
    };
  }

  @Get('auth/test')
  async test_auth_service(){
    const response = await axios.get('http:localhost:3000/auth/test');
      console.log(response.data);
        return response.data;
  }
  @Post('auth/register')
  async register(@Body() body: {email:string, password:string}){
       const response = await axios.post('http:localhost:3000/auth/register', body)
        return response.data
  }
  
  @Post('auth/login')
    async login(@Body() body: {email:string, password:string}){
        const response = await axios.post('http:localhost:3000/auth/login', body)
        return response.data
    }
  

}
