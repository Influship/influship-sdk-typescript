import { LocalDocsSearch } from '../src/local-docs-search';

describe.each([['client.raw.instagram.getProfile', '0']])('%s freshness documentation', (query, age) => {
  it.each(['default', 'verbose'])('uses a query object at %s detail', async (detail) => {
    const docs = await LocalDocsSearch.create();
    const items = docs.search({ query, language: 'typescript', detail, maxResults: 1 });
    const output = JSON.stringify(items);
    expect(output).toContain(`{ cache_max_age: '${age}' }`);
    expect(output).not.toMatch(/(?:username|video_id): string, cache_max_age\?/);
  });
});
