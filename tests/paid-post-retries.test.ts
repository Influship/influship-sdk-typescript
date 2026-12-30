import Influship, { APIConnectionError, APIConnectionTimeoutError } from 'influship';

const search = { query: 'fitness', limit: 10 };
const match = {
  creators: [{ creator_id: '123e4567-e89b-12d3-a456-426614174000' }],
  intent: { query: 'fitness' },
};

describe('billable POST requests', () => {
  it.each(['search', 'match', 'lookalike'] as const)(
    'does not replay %s after a lost response',
    async (op) => {
      const send = jest.fn(async () => {
        throw new TypeError('response lost after accepting request');
      });
      const client = new Influship({ apiKey: 'test', fetch: send });
      const request =
        op === 'search' ? client.search.create(search)
        : op === 'match' ? client.creators.match(match)
        : client.creators.lookalike({ seeds: [{ platform: 'instagram', username: 'test' }] });

      await expect(request).rejects.toBeInstanceOf(APIConnectionError);
      expect(send).toHaveBeenCalledTimes(1);
    },
  );

  it('does not replay a timed-out POST even with an explicit retry budget', async () => {
    const send = jest.fn(
      (_url: unknown, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('timed out')));
        }),
    );
    const client = new Influship({ apiKey: 'test', fetch: send, maxRetries: 3 });
    await expect(client.search.create(search, { timeout: 5, maxRetries: 2 })).rejects.toBeInstanceOf(
      APIConnectionTimeoutError,
    );
    expect(send).toHaveBeenCalledTimes(1);
  });

  it.each([408, 409, 429, 500, 503])('surfaces HTTP %d without resubmitting match', async (status) => {
    const send = jest.fn(async () =>
      Response.json(
        { error: 'transient' },
        {
          status,
          headers: { 'x-should-retry': 'true', 'retry-after-ms': '1' },
        },
      ),
    );
    const client = new Influship({ apiKey: 'test', fetch: send, maxRetries: 4 });
    await expect(client.creators.match(match, { maxRetries: 3 })).rejects.toMatchObject({ status });
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('covers direct requests even with a supplied retry count', async () => {
    const send = jest.fn(async () => new Response(null, { status: 503, headers: { 'retry-after-ms': '1' } }));
    const client = new Influship({ apiKey: 'test', fetch: send });
    await expect(
      client.request({ method: 'post', path: '/v1/search', body: search }, 2),
    ).rejects.toMatchObject({ status: 503 });
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('preserves GET retries on the same client after a POST failure', async () => {
    const methods: string[] = [];
    const client = new Influship({
      apiKey: 'test',
      fetch: async (_url, init) => {
        methods.push(init?.method ?? '');
        if (methods.filter((method) => method === 'GET').length === 2) return Response.json({ ok: true });
        return new Response(null, { status: 503, headers: { 'retry-after-ms': '1' } });
      },
    });
    await expect(client.post('/v1/search', { body: search })).rejects.toMatchObject({ status: 503 });
    await expect(client.health.check()).resolves.toMatchObject({ ok: true });
    expect(methods).toEqual(['POST', 'GET', 'GET']);
  });
});
