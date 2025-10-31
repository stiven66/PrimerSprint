import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [ //Aca importamos los modulos necesarios para la aplicacion, incluyendo TypeORM para la conexion a la base de datos.
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [User],
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    TasksModule,
  ],
  controllers: [AppController], //Registramos el controlador principal de la aplicacion.
  providers: [AppService], //Registramos el servicio principal de la aplicacion.
})

export class AppModule {}



