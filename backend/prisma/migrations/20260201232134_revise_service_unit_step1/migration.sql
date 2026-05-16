/*
  Warnings:

  - You are about to drop the column `serviceId` on the `booking` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `service` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `admin` ALTER COLUMN `role` DROP DEFAULT;

-- AlterTable
ALTER TABLE `booking` DROP COLUMN `serviceId`,
    MODIFY `email` VARCHAR(191) NULL,
    MODIFY `activityType` VARCHAR(191) NULL,
    MODIFY `startTime` VARCHAR(191) NULL,
    MODIFY `endTime` VARCHAR(191) NULL,
    MODIFY `participants` INTEGER NULL;

-- AlterTable
ALTER TABLE `service` DROP COLUMN `price`,
    ADD COLUMN `isActive` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `rentType` VARCHAR(191) NOT NULL DEFAULT 'DAILY';

-- AlterTable
ALTER TABLE `unit` ADD COLUMN `capacity` INTEGER NULL,
    ADD COLUMN `price` INTEGER NOT NULL DEFAULT 0;
