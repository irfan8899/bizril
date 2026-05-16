/*
  Warnings:

  - You are about to alter the column `role` on the `admin` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(0))`.
  - You are about to alter the column `status` on the `booking` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(6))`.
  - You are about to alter the column `status` on the `bookinglog` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(6))`.
  - You are about to alter the column `status` on the `payment` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(5))`.
  - You are about to alter the column `rentType` on the `service` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(1))`.
  - You are about to alter the column `status` on the `unit` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(2))`.
  - Added the required column `type` to the `Payment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `admin` MODIFY `role` ENUM('SUPER_ADMIN', 'ADMIN_OPS') NOT NULL DEFAULT 'ADMIN_OPS';

-- AlterTable
ALTER TABLE `booking` ADD COLUMN `dpAmount` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `dpPercent` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `note` VARCHAR(191) NULL,
    ADD COLUMN `participants` INTEGER NULL,
    ADD COLUMN `remainingAmount` INTEGER NOT NULL DEFAULT 0,
    MODIFY `status` ENUM('PENDING_PAYMENT', 'PENDING_PAYMENT', 'PAID', 'CONFIRMED', 'REJECTED', 'CANCELLED') NOT NULL DEFAULT 'PENDING_PAYMENT';

-- AlterTable
ALTER TABLE `bookinglog` MODIFY `status` ENUM('PENDING_PAYMENT', 'PENDING_PAYMENT', 'PAID', 'CONFIRMED', 'REJECTED', 'CANCELLED') NOT NULL;

-- AlterTable
ALTER TABLE `payment` ADD COLUMN `type` ENUM('DP', 'FULL') NOT NULL,
    MODIFY `status` ENUM('PAID', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PAID';

-- AlterTable
ALTER TABLE `service` MODIFY `rentType` ENUM('DAILY', 'HOURLY', 'MONTHLY', 'YEARLY') NOT NULL DEFAULT 'DAILY';

-- AlterTable
ALTER TABLE `unit` MODIFY `status` ENUM('AVAILABLE', 'MAINTENANCE', 'BOOKED') NOT NULL DEFAULT 'AVAILABLE';
