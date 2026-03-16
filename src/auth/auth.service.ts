import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { GoogleAuthDto } from './dto/google-auth.dto';
import { User } from '../users/entities/user.entity';
import { JwtPayload } from './strategies/jwt.strategy';

@Injectable()
export class AuthService {
  private readonly googleClient: OAuth2Client;

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {
    this.googleClient = new OAuth2Client(config.get<string>('google.clientId'));
  }

  async signUp(dto: SignUpDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new ConflictException('Email already registered');

    const password = await bcrypt.hash(dto.password, 10);
    const user = await this.usersService.create({ name: dto.name, email: dto.email, password });

    return this.buildAuthResponse(user);
  }

  async signIn(dto: SignInDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    return this.buildAuthResponse(user);
  }

  async googleAuth(dto: GoogleAuthDto) {
    const clientId = this.config.get<string>('google.clientId');
    if (!clientId) throw new BadRequestException('Google auth is not configured');

    let payload: any;
    try {
      const ticket = await this.googleClient.verifyIdToken({
        idToken: dto.idToken,
        audience: clientId,
      });
      payload = ticket.getPayload();
    } catch {
      throw new UnauthorizedException('Invalid Google token');
    }

    const { email, name } = payload;
    let user = await this.usersService.findByEmail(email);
    if (!user) {
      user = await this.usersService.create({ name, email, password: null });
    }

    return this.buildAuthResponse(user);
  }

  private buildAuthResponse(user: User) {
    const jwtPayload: JwtPayload = { sub: user.id, name: user.name, email: user.email };
    const token = this.jwtService.sign(jwtPayload);
    return { user: { id: user.id, name: user.name, email: user.email }, token };
  }
}
