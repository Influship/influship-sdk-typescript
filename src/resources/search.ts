// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as SearchAPI from './search';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { PagePromise, QueryCursor, type QueryCursorParams } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Find Instagram creators from a brief, reopen a search and submit feedback.
 */
export class Search extends APIResource {
  /**
   * Find Instagram creators from a natural-language brief. Each result includes
   * ranking, reasons, and available evidence.
   *
   * **Playground calls use real credits.** Expand optional fields and set `limit: 5`
   * for a maximum account charge of 35 credits (\$0.35). The default limit is 25.
   * [x402 and MPP](https://docs.influship.com/guides/x402#pricing) use a separate
   * quote.
   *
   * Check
   * [ranking quality](https://docs.influship.com/concepts/semantic-search#search-quality)
   * before displaying scores. The response includes all delivered creators. Save
   * `search_id` to reread those results for free.
   *
   * [MCP](https://docs.influship.com/guides/mcp-server#tools) ·
   * `semantic_search_creators`
   *
   * **Pricing**: 25 credits base + 2 credits per creator returned
   *
   * @example
   * ```ts
   * const search = await client.search.create({
   *   query:
   *     'fitness creators focused on practical home workouts',
   *   limit: 5,
   * });
   * ```
   */
  create(body: SearchCreateParams, options?: RequestOptions): APIPromise<SearchCreateResponse> {
    return this._client.post('/v1/search', { body, ...options });
  }

  /**
   * Read the creators already returned by `POST /v1/search`. Use its `search_id` and
   * the original credential. The page size changes how many results you read at a
   * time. It cannot expand the original search.
   *
   * Pass `next_cursor` as `cursor` while `has_more` is true. On `404`, check the ID
   * and account before starting another paid search. See
   * [pagination](https://docs.influship.com/guides/pagination).
   *
   * **Pricing**: 0 credits (included with initial search)
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const searchRetrieveResponse of client.search.retrieve(
   *   '987fcdeb-51a2-43d7-8b90-123456789abc',
   * )) {
   *   // ...
   * }
   * ```
   */
  retrieve(
    id: string,
    query: SearchRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<SearchRetrieveResponsesQueryCursor, SearchRetrieveResponse> {
    return this._client.getAPIList(path`/v1/search/${id}`, QueryCursor<SearchRetrieveResponse>, {
      query,
      ...options,
    });
  }
}

export type SearchRetrieveResponsesQueryCursor = QueryCursor<SearchRetrieveResponse>;

/**
 * Search match information
 */
export interface MatchInfo {
  /**
   * Relevance value from 0 to 1. Mirrors `score`; interpret it using
   * `ranking_source`.
   */
  confidence: number;

  /**
   * Evidence-grounded version of `reasons`, in the same order: each reason has a
   * provenance label and, where it rests on a post, the backing `source_post_id` and
   * a verbatim `evidence_quote`.
   */
  evidence: Array<MatchInfo.Evidence>;

  /**
   * True when `confidence` is at or below the low-confidence threshold. Use this
   * flag to group candidates for additional review. It does not change which results
   * are returned.
   */
  low_confidence: boolean;

  /**
   * Human-readable match reasons (plain text).
   */
  reasons: Array<string>;

  /**
   * Match relevance score (0-1)
   */
  score: number;

  /**
   * How this result was ranked: `reranked` uses AI relevance scoring;
   * `retrieval_fallback` uses discovery ranking. When omitted, treat the result as
   * `reranked`. Retrieval scores describe discovery relevance rather than campaign
   * fit.
   */
  ranking_source?: 'reranked' | 'retrieval_fallback';
}

export namespace MatchInfo {
  /**
   * A single evidence-grounded match reason.
   */
  export interface Evidence {
    /**
     * Supporting text copied verbatim from a source post caption or transcript.
     * Present for `post_evidence` reasons when a supporting quote is available;
     * otherwise null.
     */
    evidence_quote: string | null;

    /**
     * Stored profile fact backing this reason, or null.
     */
    fact_id: string | null;

    /**
     * How grounded a match reason is, strongest first. `post_evidence`: backed by a
     * specific source post, identified by `source_post_id` with supporting text in
     * `evidence_quote`. `profile_fact`: backed by a profile fact without post
     * evidence. `inferred`: model reasoning over the profile with no direct post
     * evidence.
     */
    provenance: 'post_evidence' | 'profile_fact' | 'inferred';

    /**
     * Identifier of the source post supporting this reason, or null for
     * non-post-backed reasons. This identifier is not a public post URL.
     */
    source_post_id: string | null;

    /**
     * Human-readable reason this creator matched.
     */
    text: string;
  }
}

export interface SearchCreateResponse {
  data: Array<SearchCreateResponse.Data>;

  /**
   * Whether more results are available
   */
  has_more: boolean;

  /**
   * Cursor for the next page
   */
  next_cursor: string | null;

  /**
   * Search ID. Use with GET /v1/search/{id} for free pagination.
   */
  search_id: string;

  /**
   * Total number of results across all pages
   */
  total: number;

  /**
   * How results were ranked: all with AI relevance scoring, a mix of AI and
   * discovery ranking, or discovery ranking throughout. When omitted, treat the
   * response as `reranked`. Use each `match.ranking_source` to interpret its score.
   */
  quality?:
    | SearchCreateResponse.UnionMember0
    | SearchCreateResponse.UnionMember1
    | SearchCreateResponse.UnionMember2;
}

export namespace SearchCreateResponse {
  export interface Data {
    /**
     * Basic creator information
     */
    creator: Shared.CreatorBasic;

    /**
     * True when the query required a country but this creator location is unverified;
     * false when the known location satisfies it; null when the query set no geography
     * requirement. Known mismatches are excluded from results.
     */
    location_unverified: boolean | null;

    /**
     * Search match information
     */
    match: SearchAPI.MatchInfo;

    /**
     * Abbreviated profile information
     */
    primary_profile: Shared.ProfileSummary | null;

    /**
     * Abbreviated profile information
     */
    relevant_profile: Shared.ProfileSummary | null;
  }

  export interface UnionMember0 {
    mode: 'reranked';

    reason: null;
  }

  export interface UnionMember1 {
    mode: 'partially_reranked';

    reason:
      | 'content_policy'
      | 'incomplete_rerank_output'
      | 'partial_batch_failure'
      | 'provider_error'
      | 'soft_timeout';
  }

  export interface UnionMember2 {
    mode: 'retrieval_fallback';

    reason:
      | 'content_policy'
      | 'incomplete_rerank_output'
      | 'partial_batch_failure'
      | 'provider_error'
      | 'soft_timeout';
  }
}

export interface SearchRetrieveResponse {
  /**
   * Basic creator information
   */
  creator: Shared.CreatorBasic;

  /**
   * True when the query required a country but this creator location is unverified;
   * false when the known location satisfies it; null when the query set no geography
   * requirement. Known mismatches are excluded from results.
   */
  location_unverified: boolean | null;

  /**
   * Search match information
   */
  match: MatchInfo;

  /**
   * Abbreviated profile information
   */
  primary_profile: Shared.ProfileSummary | null;

  /**
   * Abbreviated profile information
   */
  relevant_profile: Shared.ProfileSummary | null;
}

export interface SearchCreateParams {
  /**
   * Natural language search query
   */
  query: string;

  /**
   * Restrict results to specific creator kinds (e.g. INFLUENCER vs THEME_PAGE). Omit
   * for no filter.
   */
  creator_kinds?: Array<'INFLUENCER' | 'THEME_PAGE'>;

  /**
   * Additional filters
   */
  filters?: SearchCreateParams.Filters;

  /**
   * Maximum results to return. Start with 5 for a small trial; default is 25.
   */
  limit?: number;

  /**
   * Filter results to specific platforms
   */
  platforms?: Array<'instagram'>;
}

export namespace SearchCreateParams {
  /**
   * Additional filters
   */
  export interface Filters {
    /**
     * Filter by engagement rate
     */
    engagement_rate?: Filters.EngagementRate;

    /**
     * Filter by follower count
     */
    followers?: Filters.Followers;

    /**
     * Filter by verified status
     */
    verified?: boolean;
  }

  export namespace Filters {
    /**
     * Filter by engagement rate
     */
    export interface EngagementRate {
      /**
       * Maximum engagement rate (%)
       */
      max?: number;

      /**
       * Minimum engagement rate (%)
       */
      min?: number;
    }

    /**
     * Filter by follower count
     */
    export interface Followers {
      /**
       * Maximum follower count
       */
      max?: number;

      /**
       * Minimum follower count
       */
      min?: number;
    }
  }
}

export interface SearchRetrieveParams extends QueryCursorParams {}

export declare namespace Search {
  export {
    type MatchInfo as MatchInfo,
    type SearchCreateResponse as SearchCreateResponse,
    type SearchRetrieveResponse as SearchRetrieveResponse,
    type SearchRetrieveResponsesQueryCursor as SearchRetrieveResponsesQueryCursor,
    type SearchCreateParams as SearchCreateParams,
    type SearchRetrieveParams as SearchRetrieveParams,
  };
}
