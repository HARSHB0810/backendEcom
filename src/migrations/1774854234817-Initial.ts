import { MigrationInterface, QueryRunner } from "typeorm";

export class Initial1774854234817 implements MigrationInterface {
    name = 'Initial1774854234817'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20) NOT NULL, "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer)`);
        await queryRunner.query(`CREATE TABLE "cartItem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quantity" integer NOT NULL, "cartId" integer)`);
        await queryRunner.query(`CREATE TABLE "cart" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer, CONSTRAINT "REL_756f53ab9466eb52a52619ee01" UNIQUE ("userId"))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "username" varchar(20) NOT NULL, "email" varchar(20) NOT NULL, "phoneNumber" varchar(10) NOT NULL, "password" varchar(15) NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "orders" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "totalAmount" decimal(10,2) NOT NULL, "status" varchar NOT NULL, "shippingAddress" varchar(30) NOT NULL, "paymentMethod" varchar NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer)`);
        await queryRunner.query(`CREATE TABLE "orderItem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "priceAtPurchase" decimal(10,2) NOT NULL, "quantity" integer NOT NULL, "orderId" integer, "productId" integer, CONSTRAINT "REL_aa1c5296e561dbd599ed0f0e86" UNIQUE ("productId"))`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" text NOT NULL, "description" text NOT NULL, "price" decimal(10,2) NOT NULL, "stockQuantity" integer NOT NULL DEFAULT (0), "available" boolean NOT NULL DEFAULT (1), "subCategoryId" integer)`);
        await queryRunner.query(`CREATE TABLE "subacategory" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "categoryId" integer)`);
        await queryRunner.query(`CREATE TABLE "category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "TypeId" integer)`);
        await queryRunner.query(`CREATE TABLE "type" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, CONSTRAINT "UQ_e23bfe7255ada131861292923fe" UNIQUE ("name"))`);
        await queryRunner.query(`CREATE TABLE "temporary_address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20) NOT NULL, "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer, CONSTRAINT "FK_d25f1ea79e282cc8a42bd616aa3" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_address"("id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId") SELECT "id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId" FROM "address"`);
        await queryRunner.query(`DROP TABLE "address"`);
        await queryRunner.query(`ALTER TABLE "temporary_address" RENAME TO "address"`);
        await queryRunner.query(`CREATE TABLE "temporary_cartItem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quantity" integer NOT NULL, "cartId" integer, CONSTRAINT "FK_758a7aa44831ea2e513bb435acd" FOREIGN KEY ("cartId") REFERENCES "cart" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_cartItem"("id", "quantity", "cartId") SELECT "id", "quantity", "cartId" FROM "cartItem"`);
        await queryRunner.query(`DROP TABLE "cartItem"`);
        await queryRunner.query(`ALTER TABLE "temporary_cartItem" RENAME TO "cartItem"`);
        await queryRunner.query(`CREATE TABLE "temporary_cart" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer, CONSTRAINT "REL_756f53ab9466eb52a52619ee01" UNIQUE ("userId"), CONSTRAINT "FK_756f53ab9466eb52a52619ee019" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_cart"("id", "createdAt", "userId") SELECT "id", "createdAt", "userId" FROM "cart"`);
        await queryRunner.query(`DROP TABLE "cart"`);
        await queryRunner.query(`ALTER TABLE "temporary_cart" RENAME TO "cart"`);
        await queryRunner.query(`CREATE TABLE "temporary_orders" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "totalAmount" decimal(10,2) NOT NULL, "status" varchar NOT NULL, "shippingAddress" varchar(30) NOT NULL, "paymentMethod" varchar NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer, CONSTRAINT "FK_151b79a83ba240b0cb31b2302d1" FOREIGN KEY ("userId") REFERENCES "user" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_orders"("id", "totalAmount", "status", "shippingAddress", "paymentMethod", "createdAt", "userId") SELECT "id", "totalAmount", "status", "shippingAddress", "paymentMethod", "createdAt", "userId" FROM "orders"`);
        await queryRunner.query(`DROP TABLE "orders"`);
        await queryRunner.query(`ALTER TABLE "temporary_orders" RENAME TO "orders"`);
        await queryRunner.query(`CREATE TABLE "temporary_orderItem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "priceAtPurchase" decimal(10,2) NOT NULL, "quantity" integer NOT NULL, "orderId" integer, "productId" integer, CONSTRAINT "REL_aa1c5296e561dbd599ed0f0e86" UNIQUE ("productId"), CONSTRAINT "FK_ef8ed42ef2c6feafd1447d96279" FOREIGN KEY ("orderId") REFERENCES "orders" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION, CONSTRAINT "FK_aa1c5296e561dbd599ed0f0e860" FOREIGN KEY ("productId") REFERENCES "product" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_orderItem"("id", "priceAtPurchase", "quantity", "orderId", "productId") SELECT "id", "priceAtPurchase", "quantity", "orderId", "productId" FROM "orderItem"`);
        await queryRunner.query(`DROP TABLE "orderItem"`);
        await queryRunner.query(`ALTER TABLE "temporary_orderItem" RENAME TO "orderItem"`);
        await queryRunner.query(`CREATE TABLE "temporary_product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" text NOT NULL, "description" text NOT NULL, "price" decimal(10,2) NOT NULL, "stockQuantity" integer NOT NULL DEFAULT (0), "available" boolean NOT NULL DEFAULT (1), "subCategoryId" integer, CONSTRAINT "FK_463d24f6d4905c488bd509164e6" FOREIGN KEY ("subCategoryId") REFERENCES "subacategory" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_product"("id", "name", "description", "price", "stockQuantity", "available", "subCategoryId") SELECT "id", "name", "description", "price", "stockQuantity", "available", "subCategoryId" FROM "product"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`ALTER TABLE "temporary_product" RENAME TO "product"`);
        await queryRunner.query(`CREATE TABLE "temporary_subacategory" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "categoryId" integer, CONSTRAINT "FK_f13caee1ee8dedefb67a0a21af4" FOREIGN KEY ("categoryId") REFERENCES "category" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_subacategory"("id", "name", "categoryId") SELECT "id", "name", "categoryId" FROM "subacategory"`);
        await queryRunner.query(`DROP TABLE "subacategory"`);
        await queryRunner.query(`ALTER TABLE "temporary_subacategory" RENAME TO "subacategory"`);
        await queryRunner.query(`CREATE TABLE "temporary_category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "TypeId" integer, CONSTRAINT "FK_c828cdb8009bece01f8527606d5" FOREIGN KEY ("TypeId") REFERENCES "type" ("id") ON DELETE CASCADE ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_category"("id", "name", "TypeId") SELECT "id", "name", "TypeId" FROM "category"`);
        await queryRunner.query(`DROP TABLE "category"`);
        await queryRunner.query(`ALTER TABLE "temporary_category" RENAME TO "category"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "category" RENAME TO "temporary_category"`);
        await queryRunner.query(`CREATE TABLE "category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "TypeId" integer)`);
        await queryRunner.query(`INSERT INTO "category"("id", "name", "TypeId") SELECT "id", "name", "TypeId" FROM "temporary_category"`);
        await queryRunner.query(`DROP TABLE "temporary_category"`);
        await queryRunner.query(`ALTER TABLE "subacategory" RENAME TO "temporary_subacategory"`);
        await queryRunner.query(`CREATE TABLE "subacategory" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "categoryId" integer)`);
        await queryRunner.query(`INSERT INTO "subacategory"("id", "name", "categoryId") SELECT "id", "name", "categoryId" FROM "temporary_subacategory"`);
        await queryRunner.query(`DROP TABLE "temporary_subacategory"`);
        await queryRunner.query(`ALTER TABLE "product" RENAME TO "temporary_product"`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" text NOT NULL, "description" text NOT NULL, "price" decimal(10,2) NOT NULL, "stockQuantity" integer NOT NULL DEFAULT (0), "available" boolean NOT NULL DEFAULT (1), "subCategoryId" integer)`);
        await queryRunner.query(`INSERT INTO "product"("id", "name", "description", "price", "stockQuantity", "available", "subCategoryId") SELECT "id", "name", "description", "price", "stockQuantity", "available", "subCategoryId" FROM "temporary_product"`);
        await queryRunner.query(`DROP TABLE "temporary_product"`);
        await queryRunner.query(`ALTER TABLE "orderItem" RENAME TO "temporary_orderItem"`);
        await queryRunner.query(`CREATE TABLE "orderItem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "priceAtPurchase" decimal(10,2) NOT NULL, "quantity" integer NOT NULL, "orderId" integer, "productId" integer, CONSTRAINT "REL_aa1c5296e561dbd599ed0f0e86" UNIQUE ("productId"))`);
        await queryRunner.query(`INSERT INTO "orderItem"("id", "priceAtPurchase", "quantity", "orderId", "productId") SELECT "id", "priceAtPurchase", "quantity", "orderId", "productId" FROM "temporary_orderItem"`);
        await queryRunner.query(`DROP TABLE "temporary_orderItem"`);
        await queryRunner.query(`ALTER TABLE "orders" RENAME TO "temporary_orders"`);
        await queryRunner.query(`CREATE TABLE "orders" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "totalAmount" decimal(10,2) NOT NULL, "status" varchar NOT NULL, "shippingAddress" varchar(30) NOT NULL, "paymentMethod" varchar NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer)`);
        await queryRunner.query(`INSERT INTO "orders"("id", "totalAmount", "status", "shippingAddress", "paymentMethod", "createdAt", "userId") SELECT "id", "totalAmount", "status", "shippingAddress", "paymentMethod", "createdAt", "userId" FROM "temporary_orders"`);
        await queryRunner.query(`DROP TABLE "temporary_orders"`);
        await queryRunner.query(`ALTER TABLE "cart" RENAME TO "temporary_cart"`);
        await queryRunner.query(`CREATE TABLE "cart" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "userId" integer, CONSTRAINT "REL_756f53ab9466eb52a52619ee01" UNIQUE ("userId"))`);
        await queryRunner.query(`INSERT INTO "cart"("id", "createdAt", "userId") SELECT "id", "createdAt", "userId" FROM "temporary_cart"`);
        await queryRunner.query(`DROP TABLE "temporary_cart"`);
        await queryRunner.query(`ALTER TABLE "cartItem" RENAME TO "temporary_cartItem"`);
        await queryRunner.query(`CREATE TABLE "cartItem" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quantity" integer NOT NULL, "cartId" integer)`);
        await queryRunner.query(`INSERT INTO "cartItem"("id", "quantity", "cartId") SELECT "id", "quantity", "cartId" FROM "temporary_cartItem"`);
        await queryRunner.query(`DROP TABLE "temporary_cartItem"`);
        await queryRunner.query(`ALTER TABLE "address" RENAME TO "temporary_address"`);
        await queryRunner.query(`CREATE TABLE "address" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "addressLineOne" varchar(20) NOT NULL, "addressLineTwo" varchar(20) NOT NULL, "landmark" varchar(20) NOT NULL, "city" varchar NOT NULL, "pincode" varchar(6) NOT NULL, "userId" integer)`);
        await queryRunner.query(`INSERT INTO "address"("id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId") SELECT "id", "addressLineOne", "addressLineTwo", "landmark", "city", "pincode", "userId" FROM "temporary_address"`);
        await queryRunner.query(`DROP TABLE "temporary_address"`);
        await queryRunner.query(`DROP TABLE "type"`);
        await queryRunner.query(`DROP TABLE "category"`);
        await queryRunner.query(`DROP TABLE "subacategory"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`DROP TABLE "orderItem"`);
        await queryRunner.query(`DROP TABLE "orders"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "cart"`);
        await queryRunner.query(`DROP TABLE "cartItem"`);
        await queryRunner.query(`DROP TABLE "address"`);
    }

}
