CREATE TABLE `partidas` (
	`numero` integer PRIMARY KEY NOT NULL,
	`chave` text NOT NULL,
	`versao` integer NOT NULL,
	`etapa` text NOT NULL,
	`preparacao` text NOT NULL,
	`limite` text NOT NULL,
	`prazo` integer NOT NULL,
	`antecipou` integer NOT NULL,
	`falas` text NOT NULL,
	`decisao` text NOT NULL,
	`anual` integer,
	`nota` integer,
	`checklist` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `partidas_chave_unique` ON `partidas` (`chave`);