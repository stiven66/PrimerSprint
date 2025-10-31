// tasks/task.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';

//Task es una tabla en la base de datos que representa una tarea.
@Entity()
export class Task { //El decorador @Entity marca esta clase como una entidad de base de datos. Tiene 4 columnas: id, title, description y completed.
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: false })
  completed: boolean;

  @ManyToOne(() => User, (user) => user.tasks, { eager: false })
  user: User;
}
