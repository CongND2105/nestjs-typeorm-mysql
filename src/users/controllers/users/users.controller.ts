import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { UsersService } from "../../service/users/users.service";
import { CreateUser } from "../../dtos/CreateUser.dto";
import { UpdateUser } from "../../dtos/UpdateUser.dto";
import { CreateUserProfiles } from "../../dtos/CreateUserProfiles.dto";
import { CreateUserPost } from "../../dtos/CreateUserPost.dto";


@Controller('users')
export class UsersController{

    constructor(private userService : UsersService){

    }

    @Get()
    getUser(){
        return this.userService.getUser();
    }

    @Post()
    createUser(@Body() userDto : CreateUser){
       return this.userService.createUser(userDto);
    }

    @Put(':id')
    async updateUser(@Param('id',ParseIntPipe) id : number, @Body() userUpdate : UpdateUser){
        await this.userService.updateUser(id,userUpdate);
    }

    @Delete(':id')
    deleteUser(@Param('id',ParseIntPipe) id : number){
        return this.userService.deleteUser(id);
    }

    @Post(':id/profiles')
    createUserProfiles(@Param('id', ParseIntPipe) id : number, @Body() userProfiles : CreateUserProfiles){
        return this.userService.createUserProfiles(id,userProfiles);
    }

    @Post(':id/posts')
    createUserPost(@Param('id', ParseIntPipe)id : number , @Body() userPost : CreateUserPost){
        return this.userService.createUserPost(id,userPost);
    }
}