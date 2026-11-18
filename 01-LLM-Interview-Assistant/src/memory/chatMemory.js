const conversations = new Map();

export function getHistory(sessionId) {
    return conversations.get(sessionId) || [];
}

export function saveExchange(sessionId, question, answer) {
    const history = getHistory(sessionId);

    // Store user's message
    history.push({
        role: "user",
        parts: [{ text: question }]
    });

    // Store AI's response
    history.push({
        role: "model",
        parts: [{ text: answer }]
    });

    conversations.set(sessionId, history);
}

export function clearHistory(sessionId) {
    conversations.delete(sessionId);
}