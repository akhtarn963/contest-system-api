/*
  Warnings:

  - A unique constraint covering the columns `[participantId,questionId,optionId]` on the table `Answer` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `contest` ADD COLUMN `bannerImage` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `question` ADD COLUMN `order` INTEGER NOT NULL DEFAULT 1;

-- CreateIndex
CREATE UNIQUE INDEX `Answer_participantId_questionId_optionId_key` ON `Answer`(`participantId`, `questionId`, `optionId`);
