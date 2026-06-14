import type { TMessages } from "../hooks/useChat";

type ConversationMessage = {
  role: "user" | "assistant";
  content?: string;
  chart?: unknown;
  turnId?: string | null;
};

const hasTurnId = (message: ConversationMessage) =>
  typeof message.turnId === "string" && message.turnId.trim().length > 0;

const normalizeTurnId = (turnId?: string | null) =>
  typeof turnId === "string" && turnId.trim().length > 0
    ? turnId.trim()
    : undefined;

const createTurn = (user = "", turnId?: string): TMessages => ({
  id: crypto.randomUUID(),
  turnId,
  user,
  ai: [],
  isLoading: false,
  useTool: false,
  isFinished: false,
  messageTool: "",
  error: null,
  retryQuestion: user,
});

const appendAssistantSegment = (turn: TMessages, message: ConversationMessage) => {
  turn.ai.push({
    id: crypto.randomUUID(),
    text: typeof message.content === "string" ? message.content : null,
    chart: "chart" in message ? message.chart : null,
  });
};

const hydrateLegacyMessages = (messages: ConversationMessage[]): TMessages[] => {
  const userTurns: TMessages[] = [];
  const assistantEntries: ConversationMessage[] = [];

  for (const message of messages) {
    if (message.role === "user") {
      userTurns.push(createTurn(message.content ?? ""));
      continue;
    }

    assistantEntries.push(message);
  }

  if (!assistantEntries.length) {
    return userTurns;
  }

  if (userTurns.length === 1) {
    assistantEntries.forEach((message) => {
      appendAssistantSegment(userTurns[0], message);
    });
    userTurns[0].isFinished = true;
    return userTurns;
  }

  const allAssistantAreTextOnly = assistantEntries.every(
    (message) => message.chart === undefined || message.chart === null,
  );

  if (allAssistantAreTextOnly && assistantEntries.length === userTurns.length) {
    assistantEntries.forEach((message, index) => {
      appendAssistantSegment(userTurns[index], message);
      userTurns[index].isFinished = true;
    });
    return userTurns;
  }

  assistantEntries.forEach((message, index) => {
    const targetTurn = userTurns[Math.min(index, userTurns.length - 1)];
    appendAssistantSegment(targetTurn, message);
    targetTurn.isFinished = true;
  });

  return userTurns;
};

const hydrateTurnIdMessages = (
  messages: ConversationMessage[],
): TMessages[] => {
  const turnsById = new Map<string, TMessages>();
  const orderedTurns: TMessages[] = [];

  for (const message of messages) {
    const turnId = normalizeTurnId(message.turnId);
    if (!turnId) {
      continue;
    }

    let turn = turnsById.get(turnId);
    if (!turn) {
      turn = createTurn(message.role === "user" ? message.content ?? "" : "", turnId);
      turnsById.set(turnId, turn);
      orderedTurns.push(turn);
    }

    if (message.role === "user") {
      turn.user = message.content ?? turn.user;
      continue;
    }

    appendAssistantSegment(turn, message);
    turn.isFinished = true;
  }

  return orderedTurns;
};

export const hydrateConversationTurns = (
  messages: ConversationMessage[],
): TMessages[] => {
  const firstTurnIdIndex = messages.findIndex((message) => hasTurnId(message));

  if (firstTurnIdIndex === -1) {
    return hydrateLegacyMessages(messages);
  }

  if (firstTurnIdIndex === 0) {
    return hydrateTurnIdMessages(messages);
  }

  return [
    ...hydrateLegacyMessages(messages.slice(0, firstTurnIdIndex)),
    ...hydrateTurnIdMessages(messages.slice(firstTurnIdIndex)),
  ];
};
