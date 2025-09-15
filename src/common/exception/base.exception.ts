import { ErrorCode } from "@constant/error-code.constant";
import { StatusCode } from "@constant/status-code.constant";
import { HttpException } from "@nestjs/common";

export class BaseException extends HttpException {
	public readonly details?: string;
	public readonly isOperational: boolean;

	public readonly errorCode: ErrorCode;
	public readonly statusCode: StatusCode;
	constructor(
		message: string,
		errorCode: ErrorCode,
		statusCode: StatusCode,
		details?: string,
		isOperational: boolean = true
	) {
		super(message, statusCode, {
			cause: details,
		});

		this.name = new.target.name;
		this.details = details;
		this.errorCode = errorCode;
		this.statusCode = statusCode;
		this.isOperational = isOperational;

		if (this.name === "ServerException") {
			this.isOperational = false;
		}

		Error.captureStackTrace(this, this.constructor);
	}
}
