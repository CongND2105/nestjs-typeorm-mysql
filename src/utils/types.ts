import { StringLiteral } from "typescript";

export type CreateUserParams = {
    username : string;
    password: string;
} 
export type UpdateUserParams = {
    username : string;
    password: string;
} 
export type CreateUserProfilesParam = {
    firstName : string;
    lastName : string;
    age : number;
    dob : string;
} 
export type CreatUserPostParam = {
    title : string;
    description : string;
}