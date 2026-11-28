/*
  Warnings:

  - You are about to drop the `Student` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Teacher` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('Admin', 'Staff', 'Customer');

-- CreateEnum
CREATE TYPE "Permision" AS ENUM ('CreateStaff', 'DeleteStaff', 'UpdateStaff');

-- CreateEnum
CREATE TYPE "States" AS ENUM ('Active', 'Inactive', 'Suspend');

-- DropTable
DROP TABLE "Student";

-- DropTable
DROP TABLE "Teacher";

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "Password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'Customer',
    "image" TEXT NOT NULL DEFAULT 'https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp',
    "permision" "Permision"[] DEFAULT ARRAY[]::"Permision"[],
    "states" "States" NOT NULL DEFAULT 'Active',
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastlogin" TIMESTAMP(3),

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
