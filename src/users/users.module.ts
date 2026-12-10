import { Module } from '@nestjs/common';
import { UsersController } from './controllers/users/users.controller';
import { UsersService } from './service/users/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../typeorm/entities/User';
import { Profiles } from '../typeorm/entities/Profiles';
import { Post } from '../typeorm/entities/Post';

@Module({
  imports:[TypeOrmModule.forFeature([User,Profiles,Post])],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {}
