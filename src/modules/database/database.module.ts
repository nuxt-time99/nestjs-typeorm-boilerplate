import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { env } from "@utils/env";

@Module({
	imports: [
		TypeOrmModule.forRoot({
			type: "postgres",
			host: env.db.host,
			port: env.db.port,
			username: env.db.username,
			password: env.db.password,
			database: env.db.name,
			entities: [],
			synchronize: true,
		}),
	],
})
export class DatabaseModule {}
