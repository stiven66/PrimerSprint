import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { User } from '../users/user.entity';
import { PaginationDto } from './dto/pagination.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
    constructor(@InjectRepository(Task) private repo: Repository<Task>) {} //Inyectamos el repositorio de TypeORM para la entidad Task, lo que nos permite interactuar con la base de datos.

    async create(createTaskDto: CreateTaskDto, user: User) { //Funcion para crear una nueva tarea en la base de datos, asociada a un usuario especifico.
        const task = this.repo.create({ ...createTaskDto, user }); // Crea una nueva instancia de tarea con los datos proporcionados en el DTO y el usuario asociado.
        return this.repo.save(task);  // Guarda la nueva tarea en la base de datos y la devuelve.
    }
  
    async findAll(user: User, pagination: PaginationDto) { //Funcion para obtener todas las tareas asociadas a un usuario especifico, con soporte para paginacion.
        const { page = 1, limit = 10 } = pagination; // Extrae los parametros de paginacion del DTO, con valores predeterminados si no se proporcionan.

        const [tasks, total] = await this.repo.findAndCount({ // Busca las tareas en la base de datos asociadas al usuario, aplicando paginacion.
            where: { user: { id: user.id } }, // Filtra las tareas por el ID del usuario.
            skip: (page - 1) * limit, // Calcula el numero de tareas a omitir segun la pagina actual y el limite.
            take: limit, // Limita el numero de tareas devueltas segun el limite especificado.
            order: { id: 'DESC' }, // Ordena las tareas por ID en orden descendente.
        });

        return { // Devuelve un objeto que contiene las tareas, el total de tareas, la pagina actual y el limite por pagina.
            data: tasks,
            total,
            page,
            limit,
        };
    }

    async findOne(id: number, user: User) { //Funcion para obtener una tarea especifica por su ID, asegurando que pertenezca al usuario autenticado.
        const task = await this.repo.findOne({ // Busca la tarea en la base de datos por su ID y el ID del usuario asociado.
            where: { id, user: { id: user.id } },   // Asegura que la tarea pertenece al usuario autenticado
        });

        if (!task) {
            throw new Error('Tarea no encontrada o no autorizada');
        }

        return task;
    }

    async update(id: number, updateDto: UpdateTaskDto, user: User) { //Funcion para actualizar una tarea especifica por su ID, asegurando que pertenezca al usuario autenticado.
        const task = await this.repo.findOne({  // Busca la tarea en la base de datos por su ID y el ID del usuario asociado.
            where: { id, user: { id: user.id } },  // Asegura que la tarea pertenece al usuario autenticado
        });

        if (!task) {
            throw new Error('Tarea no encontrada o no autorizada');
        }

        Object.assign(task, updateDto); // Actualiza la tarea con los datos proporcionados en el DTO de actualizacion.
        return this.repo.save(task); // Guarda la tarea actualizada en la base de datos y la devuelve.
    }

    async remove(id: number, user: User) { //Funcion para eliminar una tarea especifica por su ID, asegurando que pertenezca al usuario autenticado.
        const task = await this.repo.findOne({ // Busca la tarea en la base de datos por su ID y el ID del usuario asociado.
            where: { id, user: { id: user.id } }, // Asegura que la tarea pertenece al usuario autenticado
        });

        if (!task) {
            throw new Error('Tarea no encontrada o no autorizada');
        }

        return this.repo.remove(task); // Elimina la tarea de la base de datos y la devuelve.
    }
}


