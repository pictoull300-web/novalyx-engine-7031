CREATE TABLE `email_leads` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`source` text DEFAULT 'discovery_download',
	`track_title` text,
	`created_at` integer
);
