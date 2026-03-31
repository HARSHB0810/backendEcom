import { MigrationInterface, QueryRunner } from "typeorm";

export class AddingUserStatus1774869210876 implements MigrationInterface {
    name = 'AddingUserStatus1774869210876'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10), "password" varchar(15) NOT NULL, "isActive" boolean NOT NULL DEFAULT (1))`);
        await queryRunner.query(`INSERT INTO "temporary_user"("id", "username", "email", "phoneNumber", "password") SELECT "id", "username", "email", "phoneNumber", "password" FROM "user"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`ALTER TABLE "temporary_user" RENAME TO "user"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME TO "temporary_user"`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10), "password" varchar(15) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "user"("id", "username", "email", "phoneNumber", "password") SELECT "id", "username", "email", "phoneNumber", "password" FROM "temporary_user"`);
        await queryRunner.query(`DROP TABLE "temporary_user"`);
    }

}
