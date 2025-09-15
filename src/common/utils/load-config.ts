import { z } from "zod";
import { configSchema } from "./validation";
import { ServerException } from "@exception/server.exception";

export function loadConfiguration(schema: Record<string, unknown>) {
	const config = configSchema.safeParse(schema);

	if (!config.success) {
		console.error(
			"Failed to load environment variables:",
			z.prettifyError(config.error)
		);
		throw new ServerException("Failed to load environment variables");
	}

	return config.data;
}
