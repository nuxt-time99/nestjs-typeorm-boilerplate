import { BaseException } from "@exception/base.exception";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { env } from "@utils/env";
import { Request, Response } from "express";

@Catch(BaseException, HttpException)
export class GlobalExceptionFilter implements ExceptionFilter {
	catch(exception: BaseException | HttpException, host: ArgumentsHost) {
		const context = host.switchToHttp();
		const request = context.getRequest<Request>();
		const response = context.getResponse<Response>();

		if (exception instanceof BaseException) {
			response.status(exception.statusCode).json({
				success: false,
				name: exception.name,
				errorCode: exception.errorCode,
				statusCode: exception.statusCode,
				message: exception.message,
				path: request.path,
				method: request.method,
				timestamp: new Date().toISOString(),
				...(env.app.nodeEnv === "development" && { stack: exception.stack }),
			});
		} else {
			response.status(exception.getStatus()).json({
				success: false,
				name: exception.name,
				errorCode: "Error",
				statusCode: exception.getStatus(),
				message: exception.message,
				path: request.path,
				method: request.method,
				timestamp: new Date().toISOString(),
				...(env.app.nodeEnv === "development" && { stack: exception.stack }),
			});
		}
	}
}
