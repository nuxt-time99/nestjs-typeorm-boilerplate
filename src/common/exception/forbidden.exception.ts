import { ErrorCode } from "@constant/error-code.constant";
import { BaseException } from "./base.exception";
import { StatusCode } from "@constant/status-code.constant";

export class ForbiddenException extends BaseException {
	constructor(details?: string) {
		super(
			"Forbidden: You do not have permission to access this resource.",
			ErrorCode.FORBIDDEN,
			StatusCode.FORBIDDEN,
			details
		);
	}
}
