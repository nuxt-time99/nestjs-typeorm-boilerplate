import { ErrorCode } from "@constant/error-code.constant";
import { BaseException } from "./base.exception";
import { StatusCode } from "@constant/status-code.constant";

export class BadRequestException extends BaseException {
	constructor(details?: string) {
		super(
			"Bad Request: Invalid or missing parameters.",
			ErrorCode.BAD_REQUEST,
			StatusCode.BAD_REQUEST,
			details
		);
	}
}
