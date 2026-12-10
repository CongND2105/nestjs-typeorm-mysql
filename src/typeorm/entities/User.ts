import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Profiles } from "./Profiles";
import { Post } from "./Post";


@Entity({name: 'users'})
export class User{
    @PrimaryGeneratedColumn()
    id : number ;

    @Column({unique: true})
    username : string;

    @Column()
    password : string;

    @Column()
    createAt : Date;

    @Column({nullable : true})
    authStrategy: string;

    @OneToOne(()=> Profiles)
    @JoinColumn()
    profiles : Profiles

    @OneToMany(()=> Post,(post) => post.user)
    posts : Post[];
}