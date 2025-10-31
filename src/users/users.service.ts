import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {} //Aca inyectamos el repositorio de TypeORM para la entidad de usuario, lo que nos permite interactuar con la base de datos.

  async create(username: string, password: string) { //Funcion para crear un nuevo usuario en la base de datos
    const user = this.repo.create({ username, password }); // Crea una nueva instancia de usuario con el nombre de usuario y la contrasena proporcionados
    return this.repo.save(user); // Guarda el nuevo usuario en la base de datos y lo devuelve
  }

  async findByUsername(username: string) { // Nuevo metodo para encontrar un usuario por su nombre de usuario
    return this.repo.findOne({ where: { username } });
  }
}
