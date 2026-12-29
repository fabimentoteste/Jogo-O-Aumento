import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const partidas = sqliteTable("partidas", {
  numero: integer("numero").primaryKey(),
  chave: text("chave").unique().notNull(),
  versao: integer("versao").notNull(),
  etapa: text("etapa").notNull(),
  preparacao: text("preparacao").notNull(),
  limite: text("limite").notNull(),
  prazo: integer("prazo").notNull(),
  antecipou: integer("antecipou").notNull(),
  falas: text("falas").notNull(),
  decisao: text("decisao").notNull(),
  anual: integer("anual"),
  nota: integer("nota"),
  checklist: integer("checklist").notNull(),
});
