/*
  Warnings:

  - You are about to drop the column `dpPercent` on the `booking` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `booking` DROP COLUMN `dpPercent`,
    MODIFY `status` ENUM('PENDING_PAYMENT', 'PENDING_PAYMENT', 'PAID', 'CONFIRMED', 'REJECTED', 'CANCELLED') NOT NULL DEFAULT 'WPENDING_PAYMENT';
