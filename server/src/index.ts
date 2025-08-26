import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schema types
import {
  createCompetitionInputSchema,
  updateCompetitionInputSchema,
  getCompetitionByIdInputSchema,
  createParticipantInputSchema,
  updateParticipantInputSchema,
  getParticipantByIdInputSchema,
  registerParticipantInputSchema,
  updateRegistrationInputSchema,
  getCompetitionRegistrationsInputSchema,
  createResultInputSchema,
  updateResultInputSchema,
  getCompetitionResultsInputSchema,
} from './schema';

// Import handlers
import { createCompetition } from './handlers/create_competition';
import { getCompetitions } from './handlers/get_competitions';
import { getCompetitionById } from './handlers/get_competition_by_id';
import { updateCompetition } from './handlers/update_competition';
import { createParticipant } from './handlers/create_participant';
import { getParticipants } from './handlers/get_participants';
import { getParticipantById } from './handlers/get_participant_by_id';
import { updateParticipant } from './handlers/update_participant';
import { registerParticipant } from './handlers/register_participant';
import { getCompetitionRegistrations } from './handlers/get_competition_registrations';
import { updateRegistration } from './handlers/update_registration';
import { createResult } from './handlers/create_result';
import { getCompetitionResults } from './handlers/get_competition_results';
import { updateResult } from './handlers/update_result';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Competition routes
  createCompetition: publicProcedure
    .input(createCompetitionInputSchema)
    .mutation(({ input }) => createCompetition(input)),

  getCompetitions: publicProcedure
    .query(() => getCompetitions()),

  getCompetitionById: publicProcedure
    .input(getCompetitionByIdInputSchema)
    .query(({ input }) => getCompetitionById(input)),

  updateCompetition: publicProcedure
    .input(updateCompetitionInputSchema)
    .mutation(({ input }) => updateCompetition(input)),

  // Participant routes
  createParticipant: publicProcedure
    .input(createParticipantInputSchema)
    .mutation(({ input }) => createParticipant(input)),

  getParticipants: publicProcedure
    .query(() => getParticipants()),

  getParticipantById: publicProcedure
    .input(getParticipantByIdInputSchema)
    .query(({ input }) => getParticipantById(input)),

  updateParticipant: publicProcedure
    .input(updateParticipantInputSchema)
    .mutation(({ input }) => updateParticipant(input)),

  // Registration routes
  registerParticipant: publicProcedure
    .input(registerParticipantInputSchema)
    .mutation(({ input }) => registerParticipant(input)),

  getCompetitionRegistrations: publicProcedure
    .input(getCompetitionRegistrationsInputSchema)
    .query(({ input }) => getCompetitionRegistrations(input)),

  updateRegistration: publicProcedure
    .input(updateRegistrationInputSchema)
    .mutation(({ input }) => updateRegistration(input)),

  // Result routes
  createResult: publicProcedure
    .input(createResultInputSchema)
    .mutation(({ input }) => createResult(input)),

  getCompetitionResults: publicProcedure
    .input(getCompetitionResultsInputSchema)
    .query(({ input }) => getCompetitionResults(input)),

  updateResult: publicProcedure
    .input(updateResultInputSchema)
    .mutation(({ input }) => updateResult(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC server listening at port: ${port}`);
}

start();