import { Test, TestingModule } from '@nestjs/testing';
import { TasksController } from './tasks.controller';

// Pruebas unitarias para el TasksController
describe('TasksController', () => { // Describe el conjunto de pruebas para TasksController
  let controller: TasksController; // Variable para almacenar la instancia del controlador

  beforeEach(async () => { // Antes de cada prueba, configuramos el entorno de pruebas
    const module: TestingModule = await Test.createTestingModule({ // Creamos un modulo de pruebas
      controllers: [TasksController], // Registramos el TasksController en el modulo de pruebas
    }).compile(); // Compilamos el modulo de pruebas

    controller = module.get<TasksController>(TasksController); // Obtenemos la instancia del TasksController del modulo de pruebas
  });

  it('should be defined', () => {
    expect(controller).toBeDefined(); // Verifica que la instancia del controlador haya sido creada correctamente
  });
});
