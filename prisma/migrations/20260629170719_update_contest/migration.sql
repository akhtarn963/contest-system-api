/*
  Warnings:

  - You are about to drop the column `prize` on the `contest` table. All the data in the column will be lost.
  - Added the required column `prizeTitle` to the `Contest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `contest` DROP COLUMN `prize`,
    ADD COLUMN `prizeDescription` VARCHAR(191) NULL,
    ADD COLUMN `prizeTitle` VARCHAR(191) NOT NULL;
