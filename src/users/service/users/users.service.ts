import { HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../../../typeorm/entities/User";
import { CreateUserParams, CreateUserProfilesParam, CreatUserPostParam, UpdateUserParams } from "../../../utils/types";
import { Profiles } from "../../../typeorm/entities/Profiles";
import { Post } from "../../../typeorm/entities/Post";

@Injectable()
export class UsersService{

    constructor(@InjectRepository(User) private userRepo : Repository<User>,
                @InjectRepository(Profiles) private profilesRepo : Repository<Profiles>,
                @InjectRepository(Post) private postRepo : Repository<Post>)
                {}

    getUser(){
        return this.userRepo.find({relations: {profiles: true, posts : true}});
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
    
    async createUserProfiles(id : number, userProfiles : CreateUserProfilesParam){
        const user = await this.userRepo.findOneBy({id});
        if(!user) 
            throw new HttpException('user notfound',HttpStatus.BAD_REQUEST);
        const newUserProfiles = this.profilesRepo.create(userProfiles);
        const saveUserProfiles = await this.profilesRepo.save(newUserProfiles);
        user.profiles = saveUserProfiles;
        return this.userRepo.save(user);
    }

    async createUserPost(id: number, userPost : CreatUserPostParam){
        const user = await this.userRepo.findOneBy({id});
        if(!user)
            throw new HttpException(
                `User #${id} not found`,
                HttpStatus.BAD_REQUEST
            )
        const newPost = this.postRepo.create({
            ...userPost,
            user,
        });
        return this.postRepo.save(newPost);
    }
}