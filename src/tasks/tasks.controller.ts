import { Controller ,Patch, Delete, Post, Param, ParseIntPipe, Query, Get, Body, UseGuards, Request } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaginationDto } from './dto/pagination.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';



@ApiTags('Tasks')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
    constructor(private tasksService: TasksService) {}

    @Get()
        findAll(@Request() req, @Query() pagination: PaginationDto) { // Recibe los parametros de paginacion desde la consulta de la solicitud
        return this.tasksService.findAll(req.user, pagination); // Llama al metodo findAll del servicio de tareas, pasando el usuario autenticado y los parametros de paginacion
    }

    @Post() // Manejador de solicitudes POST a la ruta /tasks
        create(@Body() body: CreateTaskDto, @Request() req) { // Extrae el cuerpo de la solicitud y la informacion del usuario autenticado
        return this.tasksService.create(body, req.user); // Llama al metodo create del servicio de tareas, pasando el DTO y el usuario autenticado
    }

    @Get(':id')  // Solicitud get para ver una tarea por su id
        findOne(@Param('id', ParseIntPipe) id: number, @Request() req) { // Extrae el parametro id de la ruta y la informacion del usuario autenticado
        return this.tasksService.findOne(id, req.user); // Llama al metodo findOne del servicio de tareas, pasando el id de la tarea y el usuario autenticado
    }
    
    @Patch(':id')
        update(
        @Param('id', ParseIntPipe) id: number, // Extrae el parametro id de la ruta y lo convierte a numero
        @Body() body: UpdateTaskDto, // Extrae el cuerpo de la solicitud como un DTO de actualizacion de tarea
        @Request() req, // Extrae la informacion del usuario autenticado
        ) { 
        return this.tasksService.update(id, body, req.user); // LLama el servicio para actualizar la tarea con el id proporcionado, los datos del cuerpo y el usuario autenticado
    }
    
    @Delete(':id')
        remove(@Param('id', ParseIntPipe) id: number, @Request() req) { // Extrae el parametro id de la ruta y la informacion del usuario autenticado
        return this.tasksService.remove(id, req.user); // Llama al metodo remove para eliminar la tarea con el id proporcionado y el usuario autenticado
    }
}
