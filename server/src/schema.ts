import { z } from 'zod';

// Competition status enum
export const competitionStatusSchema = z.enum(['draft', 'active', 'completed', 'cancelled']);
export type CompetitionStatus = z.infer<typeof competitionStatusSchema>;

// Competition schema
export const competitionSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  start_date: z.coerce.date(),
  end_date: z.coerce.date(),
  max_participants: z.number().int().nullable(),
  status: competitionStatusSchema,
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type Competition = z.infer<typeof competitionSchema>;

// Input schema for creating competitions
export const createCompetitionInputSchema = z.object({
  name: z.string().min(1, 'Competition name is required'),
  description: z.string().nullable(),
  start_date: z.coerce.date(),
  end_date: z.coerce.date(),
  max_participants: z.number().int().positive().nullable(),
}).refine(
  (data) => data.end_date >= data.start_date,
  {
    message: "End date must be after or equal to start date",
    path: ["end_date"],
  }
);

export type CreateCompetitionInput = z.infer<typeof createCompetitionInputSchema>;

// Input schema for updating competitions
export const updateCompetitionInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  description: z.string().nullable().optional(),
  start_date: z.coerce.date().optional(),
  end_date: z.coerce.date().optional(),
  max_participants: z.number().int().positive().nullable().optional(),
  status: competitionStatusSchema.optional(),
});

export type UpdateCompetitionInput = z.infer<typeof updateCompetitionInputSchema>;

// Participant schema
export const participantSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  phone: z.string().nullable(),
  registration_date: z.coerce.date(),
  created_at: z.coerce.date(),
});

export type Participant = z.infer<typeof participantSchema>;

// Input schema for creating participants
export const createParticipantInputSchema = z.object({
  name: z.string().min(1, 'Participant name is required'),
  email: z.string().email('Invalid email format'),
  phone: z.string().nullable(),
});

export type CreateParticipantInput = z.infer<typeof createParticipantInputSchema>;

// Input schema for updating participants
export const updateParticipantInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  phone: z.string().nullable().optional(),
});

export type UpdateParticipantInput = z.infer<typeof updateParticipantInputSchema>;

// Competition registration schema
export const competitionRegistrationSchema = z.object({
  id: z.number(),
  competition_id: z.number(),
  participant_id: z.number(),
  registration_date: z.coerce.date(),
  status: z.enum(['registered', 'withdrawn', 'disqualified']),
});

export type CompetitionRegistration = z.infer<typeof competitionRegistrationSchema>;

// Input schema for registering participants to competitions
export const registerParticipantInputSchema = z.object({
  competition_id: z.number(),
  participant_id: z.number(),
});

export type RegisterParticipantInput = z.infer<typeof registerParticipantInputSchema>;

// Input schema for updating registration status
export const updateRegistrationInputSchema = z.object({
  id: z.number(),
  status: z.enum(['registered', 'withdrawn', 'disqualified']),
});

export type UpdateRegistrationInput = z.infer<typeof updateRegistrationInputSchema>;

// Result schema
export const resultSchema = z.object({
  id: z.number(),
  competition_id: z.number(),
  participant_id: z.number(),
  score: z.number().nullable(),
  position: z.number().int().nullable(),
  notes: z.string().nullable(),
  recorded_at: z.coerce.date(),
});

export type Result = z.infer<typeof resultSchema>;

// Input schema for creating results
export const createResultInputSchema = z.object({
  competition_id: z.number(),
  participant_id: z.number(),
  score: z.number().nullable(),
  position: z.number().int().positive().nullable(),
  notes: z.string().nullable(),
});

export type CreateResultInput = z.infer<typeof createResultInputSchema>;

// Input schema for updating results
export const updateResultInputSchema = z.object({
  id: z.number(),
  score: z.number().nullable().optional(),
  position: z.number().int().positive().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export type UpdateResultInput = z.infer<typeof updateResultInputSchema>;

// Query parameter schemas
export const getCompetitionByIdInputSchema = z.object({
  id: z.number(),
});

export type GetCompetitionByIdInput = z.infer<typeof getCompetitionByIdInputSchema>;

export const getParticipantByIdInputSchema = z.object({
  id: z.number(),
});

export type GetParticipantByIdInput = z.infer<typeof getParticipantByIdInputSchema>;

export const getCompetitionRegistrationsInputSchema = z.object({
  competition_id: z.number(),
});

export type GetCompetitionRegistrationsInput = z.infer<typeof getCompetitionRegistrationsInputSchema>;

export const getCompetitionResultsInputSchema = z.object({
  competition_id: z.number(),
});

export type GetCompetitionResultsInput = z.infer<typeof getCompetitionResultsInputSchema>;