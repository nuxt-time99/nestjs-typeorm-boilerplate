import { BadRequestException } from "@exception/bad-request.exception";
import { ArgumentMetadata, Injectable, PipeTransform } from "@nestjs/common";
import { ZodAny } from "zod";

@Injectable()
export class ZodValidationPipe implements PipeTransform {
	constructor(private readonly schema: ZodAny) {}

	transform(value: unknown, metadata: ArgumentMetadata) {
		const parsed = this.schema.safeParse(value);

		if (!parsed.success) {
			throw new BadRequestException(parsed.error.message);
		}

		return parsed.data;
	}
}
