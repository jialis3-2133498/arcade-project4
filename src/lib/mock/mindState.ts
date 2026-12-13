import type { ClientGameState } from '@jialisheng/arcade-core';

export const mockState: ClientGameState = {
	roomId: 'demo',
	creatorId: 'u1',
	status: 'playing',
	result: null,
	level: 2,
	lives: 3,
	pile: [7],
	hand: [23, 61],
	players: [
		{ playerId: 'u1', username: 'jeremy', connected: true, cardCount: 2 },
		{ playerId: 'u2', username: 'jiali', connected: true, cardCount: 1 },
		{ playerId: 'u3', username: 'claude', connected: false, cardCount: 2 }
	]
};
