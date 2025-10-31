import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './auth.dto';
import { ApiTags, ApiBody, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {} //En esta linea inyectamos el servicio de autenticacion para poder usar sus metodos dentro del controlador.

  @Post('register')
  @ApiBody({ type: AuthDto }) // Decorador para documentar el cuerpo de la solicitud en Swagger
  async register(@Body() body: AuthDto) { //Funcion asincorna que maneja las solicitudes POST a la ruta /auth/register.
    return this.authService.register(body.username, body.password); //Llama al metodo register del servicio de autenticacion, pasando el nombre de usuario y la contrasena del cuerpo de la solicitud.
  }

  @Post('login')
  @ApiBody({ type: AuthDto }) //Documentacion Swagger para el cuerpo de la solicitud de inicio de sesion
  async login(@Body() body: AuthDto) { //Funcion asincorna que maneja las solicitudes POST a la ruta /auth/login.
    return this.authService.login(body.username, body.password); //Llama al metodo login del servicio de autenticacion, pasando el nombre de usuario y la contrasena del cuerpo de la solicitud.
  }
}

  

