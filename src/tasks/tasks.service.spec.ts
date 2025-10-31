import { Test, TestingModule } from '@nestjs/testing';
import { TasksService } from './tasks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Task } from './task.entity';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';

describe('TasksService', () => {
  let service: TasksService;
  let repo: Repository<Task>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        {
          provide: getRepositoryToken(Task),
          useClass: Repository,
        },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
    repo = module.get<Repository<Task>>(getRepositoryToken(Task));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a task', async () => {
    const user = { id: 1 } as User;
    const dto = { title: 'Test Task', description: 'Testing' };
    const task = { id: 1, ...dto, user };

    jest.spyOn(repo, 'create').mockReturnValue(task as any);
    jest.spyOn(repo, 'save').mockResolvedValue(task as any);

    const result = await service.create(dto, user);
    expect(result.title).toBe('Test Task');
    expect(result.user).toEqual(user);
  });
});
