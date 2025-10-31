// En este archivo definimos la entidad User para la base de datos usando TypeORM.
import { Entity, PrimaryGeneratedColumn, Column, OneToMany  } from 'typeorm';     // Importamos los decoradores necesarios de TypeORM
import { Task } from '../tasks/task.entity';

@Entity() // El @Entity es un decorador que sirve para definir una clase como una entidad de base de datos.

// Exportamos la clase User que representa la tabla de usuarios en la base de datos.
export class User {
  @PrimaryGeneratedColumn() // Define una columna que es la clave primaria y se genera automáticamente.
  id: number;

  @Column({ unique: true }) // Define una columna para el nombre de usuario que debe ser único.
  username: string;

  @Column()              // Define una columna para la contraseña del usuario.
  password: string;
  
  @OneToMany(() => Task, (task) => task.user)  // Relacion uno a muchos con la entidad Task
  tasks: Task[]; // Un usuario puede tener muchas tareas asociadas.
}



