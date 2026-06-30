/*
  Warnings:

  - A unique constraint covering the columns `[contestId]` on the table `Prize` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Prize_contestId_key` ON `Prize`(`contestId`);
