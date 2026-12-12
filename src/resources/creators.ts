// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { BodyCursor, type BodyCursorParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Find, retrieve and score Instagram creators. A creator can have multiple linked profiles.
 */
export class Creators extends APIResource {
  /**
   * Get a creator's summary and content themes. Set `include=profiles` to include
   * linked Instagram accounts and metrics. Other platforms are omitted and the list
   * can be empty.
   *
   * During [ingestion](https://docs.influship.com/guides/ingest-creators-on-demand),
   * a free `202` response contains the ID and `status: "pending"`. Wait for
   * `Retry-After`. Hidden or unavailable creators return `404`.
   *
   * [MCP](https://docs.influship.com/guides/mcp-server#tools) · `get_creator`
   *
   * **Pricing**: 0.1 credits per request ($0.001)
   *
   * @example
   * ```ts
   * const creator = await client.creators.retrieve(
   *   '123e4567-e89b-12d3-a456-426614174000',
   * );
   * ```
   */
  retrieve(
    id: string,
    query: CreatorRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CreatorRetrieveResponse> {
    return this._client.get(path`/v1/creators/${id}`, { query, ...options });
  }

  /**
   * Match a name, username or display name by prefix. For example, `fit` matches
   * `fitness_coach`. Results identify the matched field and value.
   *
   * Set `scope` to `creator_only` for identity, `matched_platforms` for matching
   * profiles or `all_platforms` (default) for all linked Instagram profiles.
   *
   * [MCP](https://docs.influship.com/guides/mcp-server#tools) ·
   * `autocomplete_creators`
   *
   * **Pricing**: 0.05 credits per request ($0.0005)
   *
   * @example
   * ```ts
   * const response = await client.creators.autocomplete({
   *   q: 'fitness',
   * });
   * ```
   */
  autocomplete(
    query: CreatorAutocompleteParams,
    options?: RequestOptions,
  ): APIPromise<CreatorAutocompleteResponse> {
    return this._client.get('/v1/creators/autocomplete', { query, ...options });
  }

  /**
   * Find Instagram creators similar to 1–10 seeds. Pass creator IDs or Instagram
   * usernames and optionally
   * [weight each seed](https://docs.influship.com/concepts/lookalikes). Review the
   * ranked similarity scores and shared traits.
   *
   * If no seed is available for matching, `404 seed_not_found` means you need a
   * different seed.
   *
   * [MCP](https://docs.influship.com/guides/mcp-server#tools) ·
   * `find_lookalike_creators`
   *
   * **Pricing**: 1.5 credits per creator returned ($0.015)
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const creatorLookalikeResponse of client.creators.lookalike(
   *   {
   *     seeds: [
   *       {
   *         platform: 'instagram',
   *         username: 'fitness_coach_jane',
   *       },
   *     ],
   *     limit: 5,
   *   },
   * )) {
   *   // ...
   * }
   * ```
   */
  lookalike(
    body: CreatorLookalikeParams,
    options?: RequestOptions,
  ): PagePromise<CreatorLookalikeResponsesBodyCursor, CreatorLookalikeResponse> {
    return this._client.getAPIList('/v1/creators/lookalike', BodyCursor<CreatorLookalikeResponse>, {
      body,
      method: 'post',
      ...options,
    });
  }

  /**
   * Score up to 100 creators against a campaign brief and target audience. Review
   * the 0–1 fit score, decision (`good`, `neutral` or `avoid`) and
   * [supporting evidence](https://docs.influship.com/concepts/match-reasons#campaign-match-reasons).
   *
   * Check `analysis_unavailable` before displaying a score. Use `source_post_url`
   * for a link when present.
   *
   * [MCP](https://docs.influship.com/guides/mcp-server#tools) · `match_creators`
   *
   * **Pricing**: 1 credit per creator scored ($0.01)
   *
   * @example
   * ```ts
   * const response = await client.creators.match({
   *   creators: [
   *     { creator_id: '123e4567-e89b-12d3-a456-426614174000' },
   *   ],
   *   intent: {
   *     query:
   *       'Find home-workout educators for a resistance-band campaign',
   *   },
   * });
   * ```
   */
  match(body: CreatorMatchParams, options?: RequestOptions): APIPromise<CreatorMatchResponse> {
    return this._client.post('/v1/creators/match', { body, ...options });
  }
}

export type CreatorLookalikeResponsesBodyCursor = BodyCursor<CreatorLookalikeResponse>;

export interface CreatorRetrieveResponse {
  /**
   * Full creator details
   */
  data: CreatorRetrieveResponse.Data;

  /**
   * Present when partial results were returned because one or more linked profiles
   * were skipped for data integrity reasons.
   */
  warning?: string;
}

export namespace CreatorRetrieveResponse {
  /**
   * Full creator details
   */
  export interface Data {
    /**
     * Creator unique identifier
     */
    id: string;

    /**
     * AI-generated summary of the creator
     */
    ai_summary: string | null;

    /**
     * Number of stored creator facts available to the last synthesis run
     */
    analysis_fact_count: number | null;

    /**
     * When the creator analysis was last generated
     */
    analysis_updated_at: string | null;

    /**
     * Synthesized audience demographic summary
     */
    audience_demographics: string | null;

    /**
     * Avatar URL
     */
    avatar_url: string | null;

    /**
     * Creator bio
     */
    bio: string | null;

    /**
     * Brand categories this creator is likely to align with
     */
    brand_alignment: Array<string>;

    /**
     * Content themes/topics
     */
    content_themes: Array<string>;

    /**
     * Synthesized facts and notable context about the creator
     */
    key_facts: Array<string>;

    /**
     * Creator display name
     */
    name: string;

    /**
     * Synthesized description of visual style and tone
     */
    vibe_and_aesthetics: string | null;

    /**
     * Social profiles (only included when include=profiles)
     */
    profiles?: Array<Shared.ProfileSummary>;
  }
}

export interface CreatorAutocompleteResponse {
  /**
   * Autocomplete results
   */
  data: Array<CreatorAutocompleteResponse.Data>;
}

export namespace CreatorAutocompleteResponse {
  export interface Data {
    /**
     * Creator ID
     */
    id: string;

    /**
     * Avatar URL
     */
    avatar: string | null;

    /**
     * Creator name
     */
    name: string;

    /**
     * Matching platforms
     */
    platforms: Array<Data.Platform>;
  }

  export namespace Data {
    export interface Platform {
      display_name: string | null;

      /**
       * The field value that matched
       */
      match_field: string;

      /**
       * How the query matched this profile
       */
      match_type: 'name' | 'username' | 'display_name';

      /**
       * Social media platform
       */
      platform: 'instagram';

      username: string;
    }
  }
}

export interface CreatorLookalikeResponse {
  /**
   * Basic creator information
   */
  creator: Shared.CreatorBasic;

  /**
   * Abbreviated profile information
   */
  primary_profile: Shared.ProfileSummary | null;

  /**
   * Similarity information for lookalike match
   */
  similarity: CreatorLookalikeResponse.Similarity;
}

export namespace CreatorLookalikeResponse {
  /**
   * Similarity information for lookalike match
   */
  export interface Similarity {
    /**
     * Similarity score (0-1)
     */
    score: number;

    /**
     * Shared traits with seed creators
     */
    shared_traits: Array<string>;
  }
}

export interface CreatorMatchResponse {
  data: Array<CreatorMatchResponse.Data>;
}

export namespace CreatorMatchResponse {
  export interface Data {
    creator: Data.Creator;

    input: Data.Input;

    match: Data.Match;
  }

  export namespace Data {
    export interface Creator {
      id: string;

      avatar_url: string | null;

      name: string;
    }

    export interface Input {
      creator_id?: string;

      /**
       * Social media platform
       */
      platform?: 'instagram';

      username?: string;
    }

    export interface Match {
      /**
       * Match decision recommendation
       */
      decision: 'good' | 'neutral' | 'avoid';

      /**
       * Structured reasons supporting the decision
       */
      reasons: Array<Match.Reason>;

      /**
       * Match score (0-1)
       */
      score: number;

      /**
       * Present and `true` when this creator could not be analyzed for this request. The
       * result is a placeholder: `score` is 0 and `decision` is `neutral` (score bands
       * do not apply), and it is not charged API credits. x402 payments are priced per
       * requested creator before scoring, so they are not refunded. Retry the request to
       * get a real decision. Omitted for analyzed creators.
       */
      analysis_unavailable?: boolean;
    }

    export namespace Match {
      export interface Reason {
        /**
         * How grounded a match reason is, strongest first. `post_evidence`: backed by a
         * specific source post, identified by `source_post_id` with supporting text in
         * `evidence_quote`. `profile_fact`: backed by a profile fact without post
         * evidence. `inferred`: model reasoning over the profile with no direct post
         * evidence.
         */
        provenance: 'post_evidence' | 'profile_fact' | 'inferred';

        /**
         * Human-readable reason for the match
         */
        text: string;

        /**
         * Supporting text copied verbatim from a source post. Present for `post_evidence`
         * reasons when a supporting quote is available.
         */
        evidence_quote?: string;

        /**
         * ID of the supporting fact, if applicable
         */
        fact_id?: string;

        /**
         * ID of the source post, if applicable
         */
        source_post_id?: string;

        /**
         * Public link to the source post identified by `source_post_id`, when one is
         * available.
         */
        source_post_url?: string;
      }
    }
  }
}

export interface CreatorRetrieveParams {
  /**
   * Additional data to include in response
   */
  include?: Array<'profiles'>;
}

export interface CreatorAutocompleteParams {
  /**
   * Search query (min 2 characters)
   */
  q: string;

  /**
   * Maximum results to return
   */
  limit?: number;

  /**
   * Filter by platform
   */
  platform?: 'instagram';

  /**
   * Which platforms to include in results
   */
  scope?: 'creator_only' | 'matched_platforms' | 'all_platforms';
}

export interface CreatorLookalikeParams extends BodyCursorParams {
  /**
   * Seed creators to find similar creators for
   */
  seeds: Array<CreatorLookalikeParams.Seed>;

  /**
   * Additional filters
   */
  filters?: CreatorLookalikeParams.Filters;
}

export namespace CreatorLookalikeParams {
  /**
   * Seed creator for lookalike search
   */
  export interface Seed {
    /**
     * Creator ID (use this OR platform+username)
     */
    creator_id?: string;

    /**
     * Platform (required with username)
     */
    platform?: 'instagram';

    /**
     * Username (required with platform)
     */
    username?: string;

    /**
     * Weight for this seed (0-1)
     */
    weight?: number;
  }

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

export interface CreatorMatchParams {
  /**
   * Creators to evaluate
   */
  creators: Array<CreatorMatchParams.Creator>;

  /**
   * Campaign intent for creator matching
   */
  intent: CreatorMatchParams.Intent;
}

export namespace CreatorMatchParams {
  /**
   * Creator identifier for match endpoint
   */
  export interface Creator {
    /**
     * Creator ID (use this OR platform+username)
     */
    creator_id?: string;

    /**
     * Platform (required with username)
     */
    platform?: 'instagram';

    /**
     * Username (required with platform)
     */
    username?: string;
  }

  /**
   * Campaign intent for creator matching
   */
  export interface Intent {
    /**
     * Campaign description
     */
    query: string;

    /**
     * Additional context about the campaign
     */
    context?: string;
  }
}

export declare namespace Creators {
  export {
    type CreatorRetrieveResponse as CreatorRetrieveResponse,
    type CreatorAutocompleteResponse as CreatorAutocompleteResponse,
    type CreatorLookalikeResponse as CreatorLookalikeResponse,
    type CreatorMatchResponse as CreatorMatchResponse,
    type CreatorLookalikeResponsesBodyCursor as CreatorLookalikeResponsesBodyCursor,
    type CreatorRetrieveParams as CreatorRetrieveParams,
    type CreatorAutocompleteParams as CreatorAutocompleteParams,
    type CreatorLookalikeParams as CreatorLookalikeParams,
    type CreatorMatchParams as CreatorMatchParams,
  };
}
