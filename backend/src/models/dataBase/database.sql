CREATE TABLE user_refresh_token (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    refresh_token TEXT NULL,
    status BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX (user_id)
    ##FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);


CREATE TABLE `qb_stay_booking_master` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `user_id` BIGINT UNSIGNED NULL,
    `hotel_id` BIGINT UNSIGNED NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

    ##FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE SET NULL,
    ##FOREIGN KEY (`hotel_id`) REFERENCES `qb_hotels`(`id`) ON DELETE CASCADE
);


CREATE TABLE `qb_stay_booking_date` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `booking_master_id` BIGINT UNSIGNED NOT NULL,
    `start_date` DATE NOT NULL,
    `end_date` DATE NOT NULL,
    `status` BOOLEAN NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

    ##FOREIGN KEY (`booking_master_id`) REFERENCES `qb_stay_booking_master`(`id`) ON DELETE CASCADE
);



CREATE TABLE `qb_stay_booking_guests` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `booking_master_id` BIGINT UNSIGNED NOT NULL,
    `no_of_rooms` TINYINT UNSIGNED NOT NULL DEFAULT 1,
    `adults` TINYINT UNSIGNED NOT NULL DEFAULT 1,
    `children` TINYINT UNSIGNED NOT NULL DEFAULT 0,
    `infants` TINYINT UNSIGNED NOT NULL DEFAULT 0,
    `pets` TINYINT UNSIGNED NOT NULL DEFAULT 0,
    `status` BOOLEAN NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

    ##FOREIGN KEY (`booking_master_id`) REFERENCES `qb_stay_booking_master`(`id`) ON DELETE CASCADE
);


CREATE TABLE `qb_stay_booking_payment_method` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `booking_master_id` BIGINT UNSIGNED NOT NULL,
    `payment_type` TINYINT UNSIGNED NOT NULL COMMENT '1: Card, 2: UPI, 3: Cash, etc.',
    `status` BOOLEAN NOT NULL DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

    ##FOREIGN KEY (`booking_master_id`) REFERENCES `qb_stay_booking_master`(`id`) ON DELETE CASCADE
);


CREATE TABLE `qb_stay_booking_main_guest` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `booking_master_id` BIGINT UNSIGNED NOT NULL,
    `user_firstname` VARCHAR(100) NOT NULL,
    `user_lastname` VARCHAR(100) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `phone_code` VARCHAR(10) NOT NULL,
    `phone_number` VARCHAR(20) NOT NULL,
    `status` BOOLEAN DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

    ##CONSTRAINT `fk_booking_master_id` FOREIGN KEY (`booking_master_id`) REFERENCES `qb_stay_booking_master`(`id`) ON DELETE CASCADE
);


CREATE TABLE `qb_stay_booking_main_pricing` (
    `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    `booking_master_id` BIGINT UNSIGNED NOT NULL,
    `single_day_price` DECIMAL(10,2) NOT NULL,
    `no_room_selected` INT UNSIGNED NOT NULL DEFAULT 1,
    `booking_price` DECIMAL(10,2) NOT NULL,
    `gst_percentage` DECIMAL(5,2) DEFAULT 0.00,
    `gst_price` DECIMAL(10,2) DEFAULT 0.00,
    `number_of_nights` INT UNSIGNED NOT NULL,
    `platform_fee` DECIMAL(10,2) DEFAULT 0.00,
    `discount_price` DECIMAL(10,2) DEFAULT 0.00,
    `promo_code_price` DECIMAL(10,2) DEFAULT 0.00,
    `price_before_tax` DECIMAL(10,2) NOT NULL,
    `price_after_tax` DECIMAL(10,2) NOT NULL,
    `status` BOOLEAN DEFAULT 1,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

    ##CONSTRAINT `fk_booking_pricing_master_id` FOREIGN KEY (`booking_master_id`) 
        REFERENCES `qb_stay_booking_master`(`id`) ON DELETE CASCADE
);