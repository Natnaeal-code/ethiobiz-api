import {
  Body,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';

import { UsersService } from './users.service.js';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('employees')
@Roles('owner')
createEmployee(@Body() dto: CreateEmployeeDto) {
  return this.usersService.createEmployee(
    dto.name,
    dto.email,
    dto.password,
  );
}
}