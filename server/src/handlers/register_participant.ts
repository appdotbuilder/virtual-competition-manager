import { type RegisterParticipantInput, type CompetitionRegistration } from '../schema';

export async function registerParticipant(input: RegisterParticipantInput): Promise<CompetitionRegistration> {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is registering a participant to a competition.
    // Should validate that:
    // - The competition exists and is in 'active' or 'draft' status
    // - The participant exists
    // - The participant is not already registered for this competition
    // - The competition has not reached max_participants limit (if set)
    return Promise.resolve({
        id: 0, // Placeholder ID
        competition_id: input.competition_id,
        participant_id: input.participant_id,
        registration_date: new Date(),
        status: 'registered' as const,
    } as CompetitionRegistration);
}