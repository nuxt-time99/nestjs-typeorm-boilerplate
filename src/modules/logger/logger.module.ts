import { Module } from "@nestjs/common";
import { LoggerModule as PinoLoggerModule } from "nestjs-pino";

@Module({
	imports: [
		PinoLoggerModule.forRoot({
			pinoHttp: {
				customProps: (request, response) => ({
					context: "HTTP",
				}),
				transport: {
					target: "pino-pretty",
					options: {
						colorize: true,
						ignore: "pid,hostname",
						translateTime: "SYS:Standard",
						singleLine: true,
					},
				},
			},
		}),
	],
})
export class LoggerModule {}
