// Esto define cómo debe ser el cuerpo del JSON cuando un usuario se registra o inicia sesión.
import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Al registrarse o iniciar sesión, el usuario debe proporcionar un nombre de usuario y una contraseña. Esto seria el DTO (Data Transfer Object) para esa información.
export class AuthDto {
  @ApiProperty({ example: 'juan' })
  @IsString()  // Asegura que el valor sea una cadena de texto
  @MinLength(3)  // Asegura que la cadena tenga al menos 3 caracteres
  username: string;

  @ApiProperty({ example: 'secreto123' })
  @IsString()
  @MinLength(6)
  password: string;
}

