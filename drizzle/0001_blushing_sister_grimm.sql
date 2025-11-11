CREATE TABLE `children` (
	`id` int AUTO_INCREMENT NOT NULL,
	`parentId` int NOT NULL,
	`firstName` varchar(100) NOT NULL,
	`avatar` varchar(50),
	`age` int,
	`preferredLanguage` enum('ar','fr','en') NOT NULL DEFAULT 'fr',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `children_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `parentSubscriptions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`parentId` int NOT NULL,
	`planId` int NOT NULL,
	`startDate` timestamp NOT NULL DEFAULT (now()),
	`endDate` timestamp,
	`status` enum('active','expired','cancelled') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `parentSubscriptions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `parents` (
	`id` int AUTO_INCREMENT NOT NULL,
	`firstName` varchar(100) NOT NULL,
	`lastName` varchar(100) NOT NULL,
	`email` varchar(320) NOT NULL,
	`passwordHash` varchar(255) NOT NULL,
	`subscriptionType` enum('free','premium') NOT NULL DEFAULT 'free',
	`maxChildren` int NOT NULL DEFAULT 3,
	`maxStoriesPerDay` int NOT NULL DEFAULT 5,
	`status` enum('active','suspended','deleted') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `parents_id` PRIMARY KEY(`id`),
	CONSTRAINT `parents_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `payments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`parentId` int NOT NULL,
	`amount` decimal(10,2) NOT NULL,
	`currency` varchar(3) NOT NULL DEFAULT 'TND',
	`method` enum('card','paypal','bank_transfer','other') NOT NULL,
	`status` enum('pending','completed','failed','refunded') NOT NULL DEFAULT 'pending',
	`transactionId` varchar(255),
	`paymentDate` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `payments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`childId` int NOT NULL,
	`title` varchar(255) NOT NULL,
	`content` text NOT NULL,
	`character` varchar(100),
	`location` varchar(100),
	`value` varchar(100),
	`language` enum('ar','fr','en') NOT NULL DEFAULT 'fr',
	`audioUrl` varchar(500),
	`illustrationUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `stories_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `subscriptionPlans` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`type` enum('free','premium') NOT NULL,
	`maxChildren` int,
	`maxStoriesPerDay` int,
	`audioEnabled` boolean DEFAULT true,
	`illustrationsEnabled` boolean DEFAULT true,
	`price` decimal(10,2) DEFAULT '0',
	`durationDays` int,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `subscriptionPlans_id` PRIMARY KEY(`id`),
	CONSTRAINT `subscriptionPlans_type_unique` UNIQUE(`type`)
);
--> statement-breakpoint
CREATE TABLE `usageStats` (
	`id` int AUTO_INCREMENT NOT NULL,
	`parentId` int,
	`childId` int,
	`storiesGeneratedToday` int DEFAULT 0,
	`totalStoriesGenerated` int DEFAULT 0,
	`lastStoryDate` timestamp,
	`preferredLanguage` enum('ar','fr','en') DEFAULT 'fr',
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `usageStats_id` PRIMARY KEY(`id`)
);
