import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy'; //Importamos la estrategia JWT que hemos definido para manejar la autenticacion basada en tokens JWT.


@Module({
  imports: [UsersModule, JwtModule.register({ //Aca generamos un token JWT al registrar un usuario.
      secret: 'mi_clave_secreta', // cámbiala por una más segura en producción
      signOptions: { expiresIn: '1h' },
    }),], 
  providers: [AuthService, JwtStrategy], //Registramos el servicio de autenticacion como proveedor dentro del modulo de autenticacion.
  controllers: [AuthController] //Registramos el controlador de autenticacion dentro del modulo de autenticacion.
})
export class AuthModule {}


