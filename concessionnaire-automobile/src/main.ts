import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as figlet from 'figlet';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  const configService = app.get(ConfigService);

  app.useGlobalPipes(new ValidationPipe());

  /** Global prefix */
  app.setGlobalPrefix(configService.get('API_PREFIX'));

  /** Global validation
   * validate all requests arguments using dto files
   * */
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  // if (configService.get('NODE_ENV') !== 'production') {
  //   /** Swagger configuration */
  //   const options = new DocumentBuilder()
  //     .setTitle(configService.get('SWAGGER_TITLE'))
  //     .setVersion(configService.get('SWAGGER_VERSION'))
  //     .setDescription(configService.get('SWAGGER_DESCRIPTION'))
  //     .addServer(configService.get('SWAGGER_TARGET_SERVER'))
  //     .addBearerAuth()
  //     .build();
  //   const document = SwaggerModule.createDocument(app, options, {
  //     ignoreGlobalPrefix: true,
  //     deepScanRoutes: true,
  //   });
  //   SwaggerModule.setup(configService.get('SWAGGER_PREFIX'), app, document);

  app.enableCors();
  await app.listen(3000);

  figlet('Automobile- ENGINE', function (err, data) {
    if (err) {
      console.log('Something went wrong...');
      console.dir(err);
      return;
    }
    console.log(data);
  });
}
bootstrap();
