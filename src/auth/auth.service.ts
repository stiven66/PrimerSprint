// auth/auth.service.ts
import { Injectable, BadRequestException, UnauthorizedException} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {} //Esta linea llama al servicio de usuarios para poder usar sus metodos dentro del servicio de autenticacion.

  async register(username: string, password: string) { //Funcion asincorna para registrar un nuevo usuario
    const existingUser = await this.usersService.findByUsername(username); // Verificamos si el usuario ya existe en la base de datos
    if (existingUser) {
      throw new BadRequestException('El usuario ya existe');
    }

    const hashedPassword = await bcrypt.hash(password, 10); // Hasheamos la contraseña con bcrypt en diez saltos
    return this.usersService.create(username, hashedPassword);  // Creamos el nuevo usuario en la base de datos
  }

   async login(username: string, password: string) {  //Funcion asincorna para autenticar a un usuario
    const user = await this.usersService.findByUsername(username);  // Buscamos el usuario en la base de datos por su nombre de usuario
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');  // Si el usuario no existe, lanzamos una excepcion de no autorizado
    }

    const passwordMatch = await bcrypt.compare(password, user.password); // Comparamos la contraseña proporcionada con la almacenada en la base de datos
    if (!passwordMatch) {
      throw new UnauthorizedException('Credenciales inválidas'); // Si las contraseñas no coinciden, lanzamos una excepcion de no autorizado
    }

    const payload = { sub: user.id, username: user.username }; // Creamos el payload para el token JWT
    const token = this.jwtService.sign(payload); // Firmamos el token JWT con el payload

    return { access_token: token }; // Devolvemos el token de acceso
  }
}

