import { ErrorCode } from "@constant/error-code.constant";
import { BaseException } from "./base.exception";
import { StatusCode } from "@constant/status-code.constant";

export class NotFoundException extends BaseException {
	constructor(details?: string) {
		super(
			"Not Found: Resource could not be found.",
			ErrorCode.NOT_FOUND,
			StatusCode.NOT_FOUND,
			details
		);
	}
}
