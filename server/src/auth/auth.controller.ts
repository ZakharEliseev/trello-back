import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { GoogleAuthDto } from './dto/google-auth.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  @ApiOperation({ summary: 'Регистрация нового пользователя' })
  @ApiResponse({ status: 201, description: 'Пользователь успешно создан' })
  @ApiResponse({ status: 409, description: 'Email уже зарегистрирован' })
  @ApiResponse({ status: 422, description: 'Ошибка валидации' })
  signUp(@Body() dto: SignUpDto) {
    return this.authService.signUp(dto);
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Вход по email и паролю' })
  @ApiResponse({ status: 200, description: 'Возвращает данные пользователя и JWT-токен' })
  @ApiResponse({ status: 401, description: 'Неверные учётные данные' })
  signIn(@Body() dto: SignInDto) {
    return this.authService.signIn(dto);
  }

  @Post('google-auth')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Вход или регистрация через Google OAuth2' })
  @ApiResponse({ status: 200, description: 'Возвращает данные пользователя и JWT-токен' })
  @ApiResponse({ status: 401, description: 'Недействительный Google-токен' })
  googleAuth(@Body() dto: GoogleAuthDto) {
    return this.authService.googleAuth(dto);
  }
}
