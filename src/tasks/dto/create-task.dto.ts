import { IsString, MinLength, IsOptional } from 'class-validator';


// DTO para crear una nueva tarea. Que define las validaciones necesarias para los campos title y description.
export class CreateTaskDto {
  @IsString() // Asegura que el valor sea una cadena de texto
  @MinLength(3) // Asegura que la cadena tenga al menos 3 caracteres
  title: string; // Titulo de la tarea

  @IsOptional()
  @IsString()
  description?: string;
}