import type { RequestOptions } from '../internal/request-options';

// These two methods previously accepted RequestOptions in position two.
// Only the declared cache parameter belongs in the URL. In particular, never
// serialize existing headers, timeouts or abort signals as query parameters.
export function rawReadOptions(
  input: (RequestOptions & { cache_max_age?: string }) | null | undefined,
  options?: RequestOptions,
): RequestOptions {
  const { cache_max_age, ...legacy } = input ?? {};
  const request = { ...legacy, ...options };
  if (cache_max_age === undefined) return request;
  return { ...request, query: { ...request.query, cache_max_age } };
}
