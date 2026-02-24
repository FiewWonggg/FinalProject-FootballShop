import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { UploadModule } from './uploads/upload.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://sneaker888:sneaker888@cluster888.hj39pjl.mongodb.net/test'),
    ProductsModule,
    UploadModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}