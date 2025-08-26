import { type CreateParticipantInput, type Participant } from '../schema';

export async function createParticipant(input: CreateParticipantInput): Promise<Participant> {
    // This is a placeholder declaration! Real code should be implemented here.
    // The goal of this handler is creating a new participant and persisting it in the database.
    // Should validate that the email is unique (handled by database constraint).
    return Promise.resolve({
        id: 0, // Placeholder ID
        name: input.name,
        email: input.email,
        phone: input.phone,
        registration_date: new Date(),
        created_at: new Date(),
    } as Participant);
}