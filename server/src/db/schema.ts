import { serial, text, pgTable, timestamp, integer, pgEnum, unique } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enum definitions
export const competitionStatusEnum = pgEnum('competition_status', ['draft', 'active', 'completed', 'cancelled']);
export const registrationStatusEnum = pgEnum('registration_status', ['registered', 'withdrawn', 'disqualified']);

// Competitions table
export const competitionsTable = pgTable('competitions', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description'), // Nullable by default
  start_date: timestamp('start_date').notNull(),
  end_date: timestamp('end_date').notNull(),
  max_participants: integer('max_participants'), // Nullable by default
  status: competitionStatusEnum('status').notNull().default('draft'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Participants table
export const participantsTable = pgTable('participants', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  phone: text('phone'), // Nullable by default
  registration_date: timestamp('registration_date').defaultNow().notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
});

// Competition registrations table (many-to-many relationship)
export const competitionRegistrationsTable = pgTable('competition_registrations', {
  id: serial('id').primaryKey(),
  competition_id: integer('competition_id').notNull().references(() => competitionsTable.id, { onDelete: 'cascade' }),
  participant_id: integer('participant_id').notNull().references(() => participantsTable.id, { onDelete: 'cascade' }),
  registration_date: timestamp('registration_date').defaultNow().notNull(),
  status: registrationStatusEnum('status').notNull().default('registered'),
}, (table) => ({
  // Ensure a participant can only register once per competition
  uniqueRegistration: unique().on(table.competition_id, table.participant_id),
}));

// Results table
export const resultsTable = pgTable('results', {
  id: serial('id').primaryKey(),
  competition_id: integer('competition_id').notNull().references(() => competitionsTable.id, { onDelete: 'cascade' }),
  participant_id: integer('participant_id').notNull().references(() => participantsTable.id, { onDelete: 'cascade' }),
  score: integer('score'), // Nullable by default
  position: integer('position'), // Nullable by default
  notes: text('notes'), // Nullable by default
  recorded_at: timestamp('recorded_at').defaultNow().notNull(),
}, (table) => ({
  // Ensure a participant can only have one result per competition
  uniqueResult: unique().on(table.competition_id, table.participant_id),
}));

// Relations
export const competitionsRelations = relations(competitionsTable, ({ many }) => ({
  registrations: many(competitionRegistrationsTable),
  results: many(resultsTable),
}));

export const participantsRelations = relations(participantsTable, ({ many }) => ({
  registrations: many(competitionRegistrationsTable),
  results: many(resultsTable),
}));

export const competitionRegistrationsRelations = relations(competitionRegistrationsTable, ({ one }) => ({
  competition: one(competitionsTable, {
    fields: [competitionRegistrationsTable.competition_id],
    references: [competitionsTable.id],
  }),
  participant: one(participantsTable, {
    fields: [competitionRegistrationsTable.participant_id],
    references: [participantsTable.id],
  }),
}));

export const resultsRelations = relations(resultsTable, ({ one }) => ({
  competition: one(competitionsTable, {
    fields: [resultsTable.competition_id],
    references: [competitionsTable.id],
  }),
  participant: one(participantsTable, {
    fields: [resultsTable.participant_id],
    references: [participantsTable.id],
  }),
}));

// TypeScript types for the table schemas
export type Competition = typeof competitionsTable.$inferSelect;
export type NewCompetition = typeof competitionsTable.$inferInsert;

export type Participant = typeof participantsTable.$inferSelect;
export type NewParticipant = typeof participantsTable.$inferInsert;

export type CompetitionRegistration = typeof competitionRegistrationsTable.$inferSelect;
export type NewCompetitionRegistration = typeof competitionRegistrationsTable.$inferInsert;

export type Result = typeof resultsTable.$inferSelect;
export type NewResult = typeof resultsTable.$inferInsert;

// Important: Export all tables and relations for proper query building
export const tables = {
  competitions: competitionsTable,
  participants: participantsTable,
  competitionRegistrations: competitionRegistrationsTable,
  results: resultsTable,
};