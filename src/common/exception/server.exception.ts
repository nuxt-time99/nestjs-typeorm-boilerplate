import { ErrorCode } from "@constant/error-code.constant";
import { BaseException } from "./base.exception";
import { StatusCode } from "@constant/status-code.constant";

export class ServerException extends BaseException {
	constructor(details?: string) {
		super(
			"Server Exception: An unexpected error occured on the server.",
			ErrorCode.INTERNAL_SERVER_ERROR,
			StatusCode.INTERNAL_SERVER_ERROR,
			details
		);
	}
}
