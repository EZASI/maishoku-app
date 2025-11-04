CREATE TABLE `barcodes` (
	`jan` varchar(13) NOT NULL,
	`productName` varchar(255) NOT NULL,
	`brand` varchar(255),
	`chain` varchar(100),
	`foodId` varchar(255),
	`lastVerifiedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `barcodes_jan` PRIMARY KEY(`jan`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` varchar(255) NOT NULL,
	`userId` int NOT NULL,
	`restaurantName` varchar(255),
	`courseTitle` varchar(255),
	`participants` int NOT NULL,
	`hasNomihodai` boolean NOT NULL DEFAULT false,
	`startAt` timestamp NOT NULL,
	`endAt` timestamp,
	`beverages` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `courses_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `foods` (
	`id` varchar(255) NOT NULL,
	`nameJa` varchar(255) NOT NULL,
	`kana` varchar(255),
	`altNames` text,
	`category` varchar(100),
	`servingSizeG` int,
	`unit` varchar(20),
	`kcal` int,
	`proteinG` int,
	`fatG` int,
	`carbG` int,
	`sugarG` int,
	`sodiumEqG` int,
	`source` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `foods_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `logs` (
	`id` varchar(255) NOT NULL,
	`userId` int NOT NULL,
	`loggedAt` timestamp NOT NULL,
	`mode` varchar(20) NOT NULL,
	`items` text NOT NULL,
	`photoRefs` text,
	`courseId` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `logs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `sex` varchar(10);--> statement-breakpoint
ALTER TABLE `users` ADD `heightCm` int;--> statement-breakpoint
ALTER TABLE `users` ADD `weightKg` int;--> statement-breakpoint
ALTER TABLE `users` ADD `activityLevel` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `goal` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `targetKcal` int;--> statement-breakpoint
ALTER TABLE `users` ADD `pfcRatio` varchar(50);--> statement-breakpoint
ALTER TABLE `users` ADD `sodiumTargetG` int;--> statement-breakpoint
ALTER TABLE `users` ADD `allergens` text;--> statement-breakpoint
ALTER TABLE `users` ADD `isPremium` boolean DEFAULT false NOT NULL;