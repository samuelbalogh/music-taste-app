// Simple in-memory session store for development
// In production, you'd use Redis or a database

const sessions = new Map<string, any>();

export function createSession(data: any): string {
    const sessionId = Math.random().toString(36).substring(2, 15);
    sessions.set(sessionId, data);

    // Clean up after 10 minutes
    setTimeout(() => {
        sessions.delete(sessionId);
    }, 10 * 60 * 1000);

    return sessionId;
}

export function getSession(sessionId: string): any {
    return sessions.get(sessionId);
}

export function deleteSession(sessionId: string): void {
    sessions.delete(sessionId);
}
