// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as YoutubeAPI from './youtube';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Research Instagram, TikTok, and YouTube profiles, content, metrics, and transcripts with live platform endpoints.
 */
export class Youtube extends APIResource {
  /**
   * Fetch fresh YouTube channel data including subscriber count, video count, and
   * total views.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.getChannel(
   *   '@techreviews',
   * );
   * ```
   */
  getChannel(
    handle: string,
    query: YoutubeGetChannelParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<YoutubeGetChannelResponse> {
    return this._client.get(path`/v1/raw/youtube/channel/${handle}`, { query, ...options });
  }

  /**
   * Fetch transcripts for multiple videos from a YouTube channel. Videos can be
   * sorted by popularity, newest, or oldest before selection.
   *
   * **Features:**
   *
   * - Fetches up to 20 video transcripts per request
   * - Sort by popular (most views), newest, or oldest
   * - Partial success — individual video failures don't block the response
   * - Optional timestamped segments for each transcript
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response =
   *   await client.raw.youtube.getChannelTranscripts(
   *     '@techreviews',
   *   );
   * ```
   */
  getChannelTranscripts(
    handle: string,
    query: YoutubeGetChannelTranscriptsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<YoutubeGetChannelTranscriptsResponse> {
    return this._client.get(path`/v1/raw/youtube/channel-transcripts/${handle}`, { query, ...options });
  }

  /**
   * Fetch YouTube video transcript/captions. Returns timestamped segments and full
   * text. Useful for content analysis.
   *
   * **Supported sources:**
   *
   * - Manual captions (highest quality)
   * - Auto-generated captions
   * - Multiple language tracks
   *
   * **Caption availability:** A `403 scraping_failed` response with
   * `error.details.upstream_error: content_unavailable` means YouTube did not make
   * the video available to this request; it does not confirm deletion. Do not
   * automatically repeat that request. A scheduled video whose captions are not
   * ready returns `503 service_unavailable` with
   * `error.details.upstream_error: content_not_ready` and `Retry-After: 300`. Wait
   * for that interval and keep later attempts bounded. Missing captions and private
   * or removed videos return `404`.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.getTranscript(
   *   'dQw4w9WgXcQ',
   * );
   * ```
   */
  getTranscript(
    videoID: string,
    query: YoutubeGetTranscriptParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<YoutubeGetTranscriptResponse> {
    return this._client.get(path`/v1/raw/youtube/transcript/${videoID}`, { query, ...options });
  }

  /**
   * Fetch fresh video metadata including description, exact publish timestamp when
   * available, views, likes, comments, tags, categories, and channel identity.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.getVideo(
   *   'dQw4w9WgXcQ',
   * );
   * ```
   */
  getVideo(videoID: string, options?: RequestOptions): APIPromise<YoutubeGetVideoResponse> {
    return this._client.get(path`/v1/raw/youtube/video/${videoID}`, options);
  }

  /**
   * Search YouTube videos and channels.
   *
   * Each request fetches one page. Pass `next_cursor` back as `cursor` to fetch and
   * bill the next page.
   *
   * Only a successful response with `next_cursor: null` marks completion. Invalid
   * result pages return `502 upstream_contract_broken`. Preserve collected results
   * on failure. Stop automatic retries for `502 upstream_contract_broken`; use
   * bounded backoff with the same cursor for temporary `503` pagination failures.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.search({
   *   q: 'fitness workout',
   * });
   * ```
   */
  search(query: YoutubeSearchParams, options?: RequestOptions): APIPromise<YoutubeSearchResponse> {
    return this._client.get('/v1/raw/youtube/search', { query, ...options });
  }

  /**
   * Get localized YouTube search suggestions for a partial query.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.typeahead({
   *   q: 'x',
   * });
   * ```
   */
  typeahead(query: YoutubeTypeaheadParams, options?: RequestOptions): APIPromise<YoutubeTypeaheadResponse> {
    return this._client.get('/v1/raw/youtube/typeahead', { query, ...options });
  }
}

export interface TranscriptSegment {
  /**
   * Duration in seconds
   */
  duration: number;

  /**
   * Start time in seconds
   */
  start: number;

  /**
   * Segment text
   */
  text: string;
}

export interface YoutubeGetChannelResponse {
  data: YoutubeGetChannelResponse.Data;
}

export namespace YoutubeGetChannelResponse {
  export interface Data {
    /**
     * Channel avatar URL
     */
    avatar_url: string | null;

    /**
     * Channel banner image URL
     */
    banner_url: string | null;

    /**
     * YouTube channel ID
     */
    channel_id: string;

    /**
     * Channel country code
     */
    country: string | null;

    /**
     * Channel description
     */
    description: string;

    /**
     * Channel handle (without @)
     */
    handle: string | null;

    /**
     * Channel keywords / tags
     */
    keywords: Array<string>;

    /**
     * Channel name
     */
    name: string;

    /**
     * When this data was scraped
     */
    scraped_at: string;

    /**
     * Subscriber count
     */
    subscribers: number | null;

    /**
     * Subscriber count text as displayed by YouTube
     */
    subscribers_text: string | null;

    /**
     * Recent videos (empty when include_videos=false)
     */
    videos: Array<Data.Video>;

    /**
     * Total video count
     */
    videos_count: number | null;

    /**
     * Total view count across all videos
     */
    views_total: number | null;
  }

  export namespace Data {
    export interface Video {
      /**
       * Video duration in seconds
       */
      duration_seconds: number | null;

      /**
       * Video duration text (e.g., "30:45")
       */
      duration_text: string | null;

      /**
       * Relative publish time as displayed by YouTube
       */
      published_text: string | null;

      /**
       * Thumbnail URL
       */
      thumbnail_url: string | null;

      /**
       * Video title
       */
      title: string;

      /**
       * Video URL
       */
      url: string;

      /**
       * YouTube video ID
       */
      video_id: string;

      /**
       * View count
       */
      view_count: number | null;

      /**
       * View count text as displayed by YouTube
       */
      view_count_text: string | null;
    }
  }
}

export interface YoutubeGetChannelTranscriptsResponse {
  data: YoutubeGetChannelTranscriptsResponse.Data;
}

export namespace YoutubeGetChannelTranscriptsResponse {
  export interface Data {
    /**
     * YouTube channel ID
     */
    channel_id: string;

    /**
     * Channel name
     */
    channel_name: string;

    /**
     * Channel handle
     */
    handle: string;

    /**
     * Per-video transcript results
     */
    items: Array<Data.Item>;

    /**
     * When this data was scraped
     */
    scraped_at: string;

    /**
     * Number of transcripts that failed to fetch
     */
    transcripts_failed: number;

    /**
     * Number of transcripts successfully fetched
     */
    transcripts_fetched: number;

    /**
     * Total videos found on channel
     */
    videos_found: number;
  }

  export namespace Data {
    export interface Item {
      /**
       * Error message if transcript fetch failed for this video
       */
      error: string | null;

      /**
       * Full transcript as plain text
       */
      full_text: string | null;

      /**
       * Transcript language code
       */
      language: string | null;

      /**
       * Relative publish time
       */
      published_text: string | null;

      /**
       * Caption source type
       */
      source: 'manual' | 'auto_generated' | null;

      /**
       * Video title
       */
      title: string;

      /**
       * Timestamped segments (only if include_segments=true)
       */
      transcript: Array<YoutubeAPI.TranscriptSegment> | null;

      /**
       * Video URL
       */
      url: string;

      /**
       * YouTube video ID
       */
      video_id: string;

      /**
       * View count
       */
      view_count: number | null;

      /**
       * Word count of transcript
       */
      word_count: number | null;
    }
  }
}

export interface YoutubeGetTranscriptResponse {
  data: YoutubeGetTranscriptResponse.Data;
}

export namespace YoutubeGetTranscriptResponse {
  export interface Data {
    /**
     * All caption tracks available on this video
     */
    available_languages: Array<Data.AvailableLanguage>;

    /**
     * Full transcript as plain text
     */
    full_text: string;

    /**
     * Transcript language code
     */
    language: string;

    /**
     * When this data was scraped
     */
    scraped_at: string;

    /**
     * Caption source — manual subtitles or auto-generated
     */
    source: 'manual' | 'auto_generated';

    /**
     * Video title
     */
    title: string;

    /**
     * Transcript segments
     */
    transcript: Array<YoutubeAPI.TranscriptSegment>;

    /**
     * Video URL
     */
    url: string;

    /**
     * Video ID
     */
    video_id: string;

    /**
     * Total word count
     */
    word_count: number;
  }

  export namespace Data {
    export interface AvailableLanguage {
      /**
       * Language code (e.g., "en", "es", "en-orig")
       */
      code: string;

      /**
       * Whether this track is auto-generated
       */
      is_auto: boolean;

      /**
       * Human-readable language name
       */
      name: string;
    }
  }
}

export interface YoutubeGetVideoResponse {
  data: YoutubeGetVideoResponse.Data;
}

export namespace YoutubeGetVideoResponse {
  export interface Data {
    availability: string | null;

    categories: Array<string>;

    channel_handle: string | null;

    channel_id: string | null;

    channel_name: string | null;

    comment_count: number | null;

    description: string;

    duration_seconds: number | null;

    like_count: number | null;

    live_status: string | null;

    /**
     * Exact publish timestamp when supplied by YouTube, otherwise null
     */
    published_at: string | null;

    /**
     * Publish date in YYYY-MM-DD format when available
     */
    published_date: string | null;

    scraped_at: string;

    tags: Array<string>;

    thumbnail_url: string | null;

    title: string;

    url: string;

    video_id: string;

    view_count: number | null;
  }
}

export interface YoutubeSearchResponse {
  data: YoutubeSearchResponse.Data;
}

export namespace YoutubeSearchResponse {
  export interface Data {
    /**
     * Estimated total results count
     */
    estimated_results: number | null;

    /**
     * Opaque cursor for the next page, or null when no next page is available
     */
    next_cursor: string | null;

    /**
     * The search query
     */
    query: string;

    /**
     * Search results (videos and channels)
     */
    results: Array<Data.YouTubeSearchVideoResult | Data.YouTubeSearchChannelResult>;

    /**
     * When this search was performed
     */
    scraped_at: string;
  }

  export namespace Data {
    export interface YouTubeSearchVideoResult {
      /**
       * Channel handle (e.g., @username)
       */
      channel_handle: string | null;

      /**
       * Channel ID
       */
      channel_id: string | null;

      /**
       * Channel name
       */
      channel_name: string | null;

      /**
       * Whether channel is verified
       */
      channel_verified: boolean | null;

      /**
       * Video description snippet
       */
      description: string | null;

      /**
       * Video duration in seconds
       */
      duration_seconds: number | null;

      /**
       * Video duration text (e.g., "12:34")
       */
      duration_text: string | null;

      /**
       * Approximate publish timestamp
       */
      published_at: string | null;

      /**
       * Relative publish time (e.g., "2 days ago")
       */
      published_text: string | null;

      /**
       * Video thumbnail URL
       */
      thumbnail_url: string | null;

      /**
       * Video title
       */
      title: string;

      type: 'video';

      /**
       * Full YouTube video URL
       */
      url: string;

      /**
       * YouTube video ID
       */
      video_id: string;

      /**
       * Number of views
       */
      view_count: number | null;

      /**
       * View count text (e.g., "1.2M views")
       */
      view_count_text: string | null;
    }

    export interface YouTubeSearchChannelResult {
      /**
       * Channel handle (e.g., @username)
       */
      channel_handle: string | null;

      /**
       * Channel ID
       */
      channel_id: string;

      /**
       * Channel name
       */
      channel_name: string;

      /**
       * Whether channel is verified
       */
      channel_verified: boolean;

      /**
       * Channel description snippet
       */
      description: string | null;

      /**
       * Subscriber count
       */
      subscriber_count: number | null;

      /**
       * Channel avatar URL
       */
      thumbnail_url: string | null;

      type: 'channel';

      /**
       * Full YouTube channel URL
       */
      url: string;

      /**
       * Number of videos on the channel
       */
      video_count: number | null;
    }
  }
}

export interface YoutubeTypeaheadResponse {
  data: YoutubeTypeaheadResponse.Data;
}

export namespace YoutubeTypeaheadResponse {
  export interface Data {
    query: string;

    scraped_at: string;

    suggestions: Array<string>;
  }
}

export interface YoutubeGetChannelParams {
  /**
   * Include recent videos in response
   */
  include_videos?: boolean;

  /**
   * Number of videos to include
   */
  video_limit?: number;
}

export interface YoutubeGetChannelTranscriptsParams {
  /**
   * Include timestamped transcript segments in response
   */
  include_segments?: boolean;

  /**
   * Caption language code for transcripts, such as `en` or `pt-BR`
   */
  language?: string;

  /**
   * How to sort channel videos before selecting
   */
  sort_by?: 'popular' | 'newest' | 'oldest';

  /**
   * Number of videos to fetch transcripts for (max 20)
   */
  video_limit?: number;
}

export interface YoutubeGetTranscriptParams {
  /**
   * Caption language code, such as `en` or `pt-BR`, or `auto` for the best English
   * track
   */
  language?: string;
}

export interface YoutubeSearchParams {
  /**
   * Search query
   */
  q: string;

  /**
   * Return all result types or only videos
   */
  content_type?: 'all' | 'videos';

  /**
   * Country code for localized results (ISO 3166-1 alpha-2)
   */
  country_code?: string;

  /**
   * Opaque cursor from next_cursor. Pass unchanged with the original query and
   * filters. Invalid or expired cursors return 400; temporary pagination
   * unavailability returns 503.
   */
  cursor?: string;

  /**
   * Filter videos by YouTube duration band
   */
  duration?: 'any' | 'short' | 'medium' | 'long';

  /**
   * Language code for results
   */
  language_code?: string;

  /**
   * Maximum number of results to return
   */
  limit?: number;

  /**
   * Order results by relevance or view popularity
   */
  sort_by?: 'relevance' | 'popular';

  /**
   * Only return results uploaded within the selected window
   */
  upload_date?: 'any' | 'last_hour' | 'today' | 'this_week' | 'this_month' | 'this_year';
}

export interface YoutubeTypeaheadParams {
  /**
   * Partial search query
   */
  q: string;

  country_code?: string;

  language_code?: string;
}

export declare namespace Youtube {
  export {
    type TranscriptSegment as TranscriptSegment,
    type YoutubeGetChannelResponse as YoutubeGetChannelResponse,
    type YoutubeGetChannelTranscriptsResponse as YoutubeGetChannelTranscriptsResponse,
    type YoutubeGetTranscriptResponse as YoutubeGetTranscriptResponse,
    type YoutubeGetVideoResponse as YoutubeGetVideoResponse,
    type YoutubeSearchResponse as YoutubeSearchResponse,
    type YoutubeTypeaheadResponse as YoutubeTypeaheadResponse,
    type YoutubeGetChannelParams as YoutubeGetChannelParams,
    type YoutubeGetChannelTranscriptsParams as YoutubeGetChannelTranscriptsParams,
    type YoutubeGetTranscriptParams as YoutubeGetTranscriptParams,
    type YoutubeSearchParams as YoutubeSearchParams,
    type YoutubeTypeaheadParams as YoutubeTypeaheadParams,
  };
}
