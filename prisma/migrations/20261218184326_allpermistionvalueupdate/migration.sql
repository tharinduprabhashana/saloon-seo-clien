/*
  Warnings:

  - The values [CreateStaff,DeleteStaff,UpdateStaff] on the enum `Permision` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Permision_new" AS ENUM ('ALL', 'CREATE_STAFF', 'READ_STAFF', 'UPDATE_STAFF', 'DELETE_STAFF', 'CREATE_CUSTOMER', 'READ_CUSTOMER', 'UPDATE_CUSTOMER', 'DELETE_CUSTOMER');
ALTER TABLE "public"."User" ALTER COLUMN "permision" DROP DEFAULT;
ALTER TABLE "User" ALTER COLUMN "permision" TYPE "Permision_new"[] USING ("permision"::text::"Permision_new"[]);
ALTER TYPE "Permision" RENAME TO "Permision_old";
ALTER TYPE "Permision_new" RENAME TO "Permision";
DROP TYPE "public"."Permision_old";
ALTER TABLE "User" ALTER COLUMN "permision" SET DEFAULT ARRAY[]::"Permision"[];
COMMIT;
