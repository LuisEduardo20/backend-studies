import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import { compare, hash } from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto, RegisterDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const { password, ...data } = dto;
    return this.prisma.user.create({
      data: {
        ...data,
        passwordHash: await hash(password, 10),
        accounts: { create: { number: Date.now().toString() } },
      },
      include: { accounts: true },
    });
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new NotFoundException('E-mail not registered');
    if (!(await compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Wrong password');
    }

    const refreshToken = this.sign(user, '90d');
    await this.prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id } });
    return { accessToken: this.sign(user, '7d'), refreshToken };
  }

  async refresh(refreshToken: string) {
    try {
      const { sub } = this.jwt.verify(refreshToken);
      const user = await this.prisma.user.findUniqueOrThrow({ where: { id: sub } });
      return { accessToken: this.sign(user, '7d'), refreshToken };
    } catch {
      throw new UnauthorizedException();
    }
  }

  async logout(refreshToken: string) {
    await this.prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
  }

  private sign(user: User, expiresIn: '7d' | '90d') {
    return this.jwt.sign({ sub: user.id, role: user.role }, { expiresIn });
  }
}
