  import { Module } from '@nestjs/common';
  import { TypeOrmModule } from '@nestjs/typeorm';
  import { AppController } from './app.controller';
  import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './typeorm/entities/User';
import { UsersModule } from './users/users.module';
import { Profiles } from './typeorm/entities/Profiles';
import { Post } from './typeorm/entities/Post';


  @Module({
    imports: [ 
      ConfigModule.forRoot({
        isGlobal: true,
      }),
      TypeOrmModule.forRootAsync(
      {
        imports:[ConfigModule],
        inject: [ConfigService],
        useFactory : (configService : ConfigService)=>({
        type : 'mysql',
        host : configService.get<string>('DB_HOST','localhost'),
        port : configService.get<number>('DB_PORT',3306),
        username:configService.get<string>('DB_USERNAME','kong'),
        password:configService.get<string>('DB_PASSWORD',''),
        database:configService.get<string>('DB_DATABASE'),
        entities: [User,Profiles,Post],
        synchronize: true,
      }),
    }),
      UsersModule,
    ],
    controllers: [AppController],
    providers: [AppService],
  })
  export class AppModule {}
