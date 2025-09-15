import { ErrorCode } from "@constant/error-code.constant";
import { BaseException } from "./base.exception";
import { StatusCode } from "@constant/status-code.constant";

export class UnauthorizedException extends BaseException {
	constructor(details?: string) {
		super(
			"Unauthorized: Login required to do action.",
			ErrorCode.UNAUTHORIZED,
			StatusCode.UNAUTHORIZED,
			details
		);
	}
}
