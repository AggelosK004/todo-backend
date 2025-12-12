import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto/update-task.dto';


@Controller('tasks')
@UseGuards(AuthGuard('jwt')) 
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(@Request() req) {

    return this.tasksService.findAllByUser(req.user.id);
  }

  @Post()
  create(@Body() createTaskDto: CreateTaskDto, @Request() req) {
  
    return this.tasksService.create(createTaskDto, req.user.id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateTaskDto: UpdateTaskDto,
    @Request() req,
  ) {
    return this.tasksService.update(+id, updateTaskDto, req.user.id);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    return this.tasksService.remove(+id, req.user.id);
  }

  @Delete()
  removeAll(@Request() req) {
    return this.tasksService.removeAllByUser(req.user.id);
  }
}