import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  async register(email: string, password: string) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    const passwordHash = await this.hashPassword(password);

    const newUser = await this.prisma.user.create({
      data: {
        email,
        passwordHash,
        role: 'user',
      },
    });

    return {
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
      },
    };
  }

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.comparePassword(
      password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return {
      id: user.id,
      email: user.email,
      role: user.role,
    };
  }

  async login(user: { id: string; email: string; role: string }) {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user,
    };
  }

  async getUsers() {
    const users = await this.prisma.user.findMany({
      orderBy: { createdAt: 'asc' },
    });

    return users.map((user) => ({
      id: user.id,
      email: user.email,
      role: user.role,
    }));
  }
}


// import {
//   BadRequestException,
//   Injectable,
//   UnauthorizedException,
// } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import * as bcrypt from 'bcrypt';

// type User = {
//   id: string;
//   email: string;
//   passwordHash: string;
//   role: string;
// };

// @Injectable()
// export class AuthService {
//   private users: User[] = [];

//   constructor(private readonly jwtService: JwtService) {
//     this.seedDefaultUser();
//   }

//   private async seedDefaultUser() {
//     const existingUser = this.users.find(
//       (user) => user.email === 'admin@test.com',
//     );

//     if (!existingUser) {
//       const passwordHash = await this.hashPassword('123456');

//       this.users.push({
//         id: '1',
//         email: 'admin@test.com',
//         passwordHash,
//         role: 'admin',
//       });
//     }
//   }

//   async hashPassword(password: string): Promise<string> {
//     return bcrypt.hash(password, 10);
//   }

//   async comparePassword(password: string, hash: string): Promise<boolean> {
//     return bcrypt.compare(password, hash);
//   }

//   async register(email:string, password:string){
//     const existingUser = this.users.find((user)=> user.email === email);

//     if(existingUser){
//       throw new BadRequestException('Email already exists');
//     }

//     const passwordHash = await this.hashPassword(password);
    
//     const new_user: User = {
//       id: String(this.users.length +1),
//       email,
//       passwordHash,
//       role: 'user',

//     }

//     this.users.push(new_user);

//     return {
//       message : 'User registered successfully',
//       user : {
//         id: new_user.id,
//         email:new_user.email,
//         role: new_user.role,
//       }
//     }
//   }


//   async validateUser(email: string, password: string) {
//     const user = this.users.find((item) => item.email === email);

//     if (!user) {
//       throw new UnauthorizedException('Invalid credentials');
//     }

//     const isPasswordValid = await this.comparePassword(
//       password,
//       user.passwordHash,
//     );

//     if (!isPasswordValid) {
//       throw new UnauthorizedException('Invalid credentials');
//     }

//     return {
//       id: user.id,
//       email: user.email,
//       role: user.role,
//     };
//   }

//   async login(user: { id: string; email: string; role: string }) {
//     const payload = {
//       sub: user.id,
//       email: user.email,
//       role: user.role,
//     };

//     return {
//       access_token: await this.jwtService.signAsync(payload),
//       user,
//     };
//   }

//   getUsers() {
//     return this.users.map((user) => ({
//       id: user.id,
//       email: user.email,
//       role: user.role,
//     }));
//   }
// }



