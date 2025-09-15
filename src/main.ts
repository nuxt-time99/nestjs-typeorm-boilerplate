import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { env } from "@utils/env";
import { GlobalExceptionFilter } from "@filters/global-exception.filter";
import { Logger } from "nestjs-pino";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.useLogger(app.get(Logger));
	app.useGlobalFilters(new GlobalExceptionFilter());
	await app.listen(env.app.port);
}
bootstrap();
