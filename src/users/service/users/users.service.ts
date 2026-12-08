import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../../../typeorm/entities/User";
import { CreateUserParams, UpdateUserParams } from "../../../utils/types";

@Injectable()
export class UsersService{

    constructor(@InjectRepository(User) private userRepo : Repository<User>){}

    getUser(){
        return this.userRepo.find();
    }

    createUser(userDetail : CreateUserParams){
        const newUser = this.userRepo.create({
            ...userDetail,
            createAt : new Date(),
        });
        return this.userRepo.save(newUser);
    }

    updateUser(id : number, userUpdate : UpdateUserParams){
        return this.userRepo.update({id}, {...userUpdate});
    }
    async deleteUser(id: number){
      const result = await this.userRepo.delete(id);
      if(result.affected===0){
        throw new NotFoundException(`User #${id} not found`);
      }
      return result;
    }
}