import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdatedUser1774854421976 implements MigrationInterface {
    name = 'UpdatedUser1774854421976'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20) NOT NULL, "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer, CONSTRAINT "FK_d25f1ea79e282cc8a42bd616aa3" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_address"("id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId") SELECT "id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId" FROM "address"`);
        await queryRunner.query(`DROP TABLE "address"`);
        await queryRunner.query(`ALTER TABLE "temporary_address" RENAME TO "address"`);
        await queryRunner.query(`CREATE TABLE "temporary_user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10) NOT NULL, "password" varchar(15) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "temporary_user"("id", "username", "email", "phoneNumber", "password") SELECT "id", "username", "email", "phoneNumber", "password" FROM "user"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`ALTER TABLE "temporary_user" RENAME TO "user"`);
        await queryRunner.query(`CREATE TABLE "temporary_address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20), "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer, CONSTRAINT "FK_d25f1ea79e282cc8a42bd616aa3" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_address"("id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId") SELECT "id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId" FROM "address"`);
        await queryRunner.query(`DROP TABLE "address"`);
        await queryRunner.query(`ALTER TABLE "temporary_address" RENAME TO "address"`);
        await queryRunner.query(`CREATE TABLE "temporary_user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10), "password" varchar(15) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "temporary_user"("id", "username", "email", "phoneNumber", "password") SELECT "id", "username", "email", "phoneNumber", "password" FROM "user"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`ALTER TABLE "temporary_user" RENAME TO "user"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" RENAME TO "temporary_user"`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10) NOT NULL, "password" varchar(15) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "user"("id", "username", "email", "phoneNumber", "password") SELECT "id", "username", "email", "phoneNumber", "password" FROM "temporary_user"`);
        await queryRunner.query(`DROP TABLE "temporary_user"`);
        await queryRunner.query(`ALTER TABLE "address" RENAME TO "temporary_address"`);
        await queryRunner.query(`CREATE TABLE "address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20) NOT NULL, "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer, CONSTRAINT "FK_d25f1ea79e282cc8a42bd616aa3" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "address"("id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId") SELECT "id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId" FROM "temporary_address"`);
        await queryRunner.query(`DROP TABLE "temporary_address"`);
        await queryRunner.query(`ALTER TABLE "user" RENAME TO "temporary_user"`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10) NOT NULL, "password" varchar(15) NOT NULL)`);
        await queryRunner.query(`INSERT INTO "user"("id", "username", "email", "phoneNumber", "password") SELECT "id", "username", "email", "phoneNumber", "password" FROM "temporary_user"`);
        await queryRunner.query(`DROP TABLE "temporary_user"`);
        await queryRunner.query(`ALTER TABLE "address" RENAME TO "temporary_address"`);
        await queryRunner.query(`CREATE TABLE "address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20) NOT NULL, "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer, CONSTRAINT "FK_d25f1ea79e282cc8a42bd616aa3" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "address"("id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId") SELECT "id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId" FROM "temporary_address"`);
        await queryRunner.query(`DROP TABLE "temporary_address"`);
    }

}
