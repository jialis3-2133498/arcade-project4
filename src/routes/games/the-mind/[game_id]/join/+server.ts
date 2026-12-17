import { API_BASE_URL } from '$app/env/private';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user) {
        return Response.json({
            error: 'Log in required'
        }, { status: 401});
    }
    const roomId = event.params.game_id;

    try {
        const response = await event.fetch(
            `${API_BASE_URL}/api/rooms/${encodeURIComponent(roomId)}/players`,
            { method: 'POST'}
        );

        console.log('Backend join response:', response.status);
        const data = await response.json();
        if (response.status === 404 || response.status === 409) {
            const historyResponse = await event.fetch(
                `${API_BASE_URL}/api/rooms/${encodeURIComponent(roomId)}/history`
            );

            if (historyResponse.ok) {
                const historyData = await historyResponse.json();
                return Response.json(historyData, {
                    status: 200
                });
            }
        }
        return Response.json(data, {
            status: response.status
        });
    } catch (err) {
        console.error('Join room error:', err);
        return Response.json({
            error: 'Unable to connect to the server'
        }, { status: 503});
    }
};