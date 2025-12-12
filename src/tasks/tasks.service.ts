import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity/task.entity';
import { CreateTaskDto } from './dto/create-task.dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async findAllByUser(userId: number): Promise<Task[]> {
    return this.tasksRepository.find({ 
      where: { userId }, 
      order: { id: 'ASC' } 
    });
  }

  async create(createTaskDto: CreateTaskDto, userId: number): Promise<Task> {
    const task = this.tasksRepository.create({
      ...createTaskDto,
      userId, 
    });
    return this.tasksRepository.save(task);
  }

  async update(id: number, updateTaskDto: UpdateTaskDto, userId: number): Promise<Task | null> {

    const task = await this.tasksRepository.findOne({ where: { id } });
    
    if (!task || task.userId !== userId) {
      throw new UnauthorizedException('Task not found or unauthorized');
    }
    
    await this.tasksRepository.update(id, updateTaskDto);
    return this.tasksRepository.findOne({ where: { id } });
  }

  async remove(id: number, userId: number): Promise<void> {
    const task = await this.tasksRepository.findOne({ where: { id } });
    
    if (!task || task.userId !== userId) {
      throw new UnauthorizedException('Task not found or unauthorized');
    }
    
    await this.tasksRepository.delete(id);
  }

  async removeAllByUser(userId: number): Promise<void> {
    await this.tasksRepository.delete({ userId });
  }
}