import { Controller, Get, Post, Body , UsePipes, ValidationPipe} from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { IsEmail, IsNotEmpty, MinLength, IsOptional } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  name!: string;

  @MinLength(6)
  password!: string;

  // لو عندك حقول إضافية خلية هنا مع @IsOptional()
  @IsOptional()
  role?: string;
}
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {} //ندخل ال UsersService عشان نقدر نستخدم {create,findAll}

  @Post()
   @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  async create(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto);
    return { ok: true, user };
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }
} 


