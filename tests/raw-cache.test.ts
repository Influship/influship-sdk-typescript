import Influship from 'influship';

function fixture() {
  const requests: Request[] = [];
  const client = new Influship({
    apiKey: 'test-key',
    baseURL: 'https://sdk-test.invalid',
    fetch: async (input, init) => {
      const request = new Request(input, init);
      requests.push(request);
      const age = new URL(request.url).searchParams.get('cache_max_age');
      if (!age) return Response.json({ data: {} });
      if (age === '0') return Response.json({ cached: false, data: {} });
      return Response.json({ cached: true, cached_at: '2026-12-30T12:00:00Z', data: {} });
    },
  });
  return { raw: client.raw, requests };
}

describe('raw read freshness', () => {
  it('keeps legacy request options out of the URL on every newly queryable method', async () => {
    const { raw, requests } = fixture();
    const options = {
      headers: { 'X-Correlation': 'internal-only' },
      maxRetries: 0,
      timeout: 2000,
      signal: new AbortController().signal,
    };
    await raw.instagram.getPost('AbC', options);
    await raw.tiktok.getProfile('user', options);
    await raw.youtube.getVideo('abcdefghijk', options);
    expect(requests).toHaveLength(3);
    for (const request of requests) {
      expect(new URL(request.url).search).toBe('');
      expect(request.headers.get('X-Correlation')).toBe('internal-only');
    }
  });

  it('supports both typed cache arguments and the older request.query option', async () => {
    const { raw, requests } = fixture();
    const headers = { 'X-Correlation': 'internal-only' };
    const result = await raw.tiktok.getProfile('user', { cache_max_age: '0' }, { headers });
    expect(result.cached).toBe(false);
    expect(result.cached_at).toBeUndefined();
    await raw.tiktok.getProfile('user', { query: { cache_max_age: '0' }, headers });
    const hit = await raw.instagram.getPost('AbC', { cache_max_age: '1d' }, { headers });
    expect(hit.cached_at).toBe('2026-12-30T12:00:00Z');
    expect(hit.cached).toBe(true);
    expect(requests.map((req) => new URL(req.url).search)).toEqual([
      '?cache_max_age=0',
      '?cache_max_age=0',
      '?cache_max_age=1d',
    ]);
    for (const request of requests) expect(request.headers.get('X-Correlation')).toBe('internal-only');
  });

  it('preserves projection and video filters with an explicit cache age', async () => {
    const { raw, requests } = fixture();
    await raw.instagram.getProfile('creator', { include_posts: true, post_limit: 8, cache_max_age: '3d' });
    await raw.tiktok.getVideo({ url: 'https://www.tiktok.com/@user/video/123', cache_max_age: '14d' });
    await raw.youtube.getChannel('@creator', { include_videos: false, cache_max_age: '1d' });
    const qs = requests.map((r) => new URL(r.url).searchParams);
    expect(qs.map((q) => q.get('cache_max_age'))).toEqual(['3d', '14d', '1d']);
    expect(qs[0]?.get('post_limit')).toBe('8');
    expect(qs[1]?.get('url')).toContain('/video/123');
    expect(qs[2]?.get('include_videos')).toBe('false');
  });

  it('keeps transcript requests unchanged', async () => {
    const { raw, requests } = fixture();
    await raw.instagram.getTranscript('AbC', { language: 'fr' });
    await raw.youtube.getTranscript('abcdefghijk', { language: 'en', include_source: 'true' });
    await raw.tiktok.getVideoTranscript({ url: 'https://www.tiktok.com/@user/video/123' });
    const qs = requests.map((r) => new URL(r.url).searchParams);
    expect(qs.map((q) => q.has('cache_max_age'))).toEqual([false, false, false]);
    expect(qs[0]?.get('language')).toBe('fr');
    expect(qs[1]?.get('include_source')).toBe('true');
    expect(qs[2]?.get('url')).toContain('/video/123');
  });
});
