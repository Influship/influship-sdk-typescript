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
   * Set `include_videos=true` to include recent uploads in `data.videos`. By default
   * this array is empty.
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
   * Fetch captions for up to 20 videos. Each request checks the current video list.
   * `data.scraped_at` applies to the list. `data.items` includes failures.
   * `data.transcripts_fetched` counts successful transcripts.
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
   * Read `data.full_text` for plain text or `data.transcript` for segments timed in
   * seconds. `data.scraped_at` gives the original capture time. For
   * `content_not_ready`,
   * [wait five minutes](https://docs.influship.com/guides/youtube-live-data#caption-availability-and-retries)
   * before retrying. Stop on `region_restricted` or `members_only`.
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
   * Get a video's metadata, engagement counts and channel details by video ID.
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
   * Search videos and channels. Keep the same filters when
   * [paging](https://docs.influship.com/guides/youtube-live-data#continue-to-the-next-page).
   * Continue past short pages until `data.next_cursor` is null.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.search({
   *   q: 'mini documentary urban planning',
   * });
   * ```
   */
  search(query: YoutubeSearchParams, options?: RequestOptions): APIPromise<YoutubeSearchResponse> {
    return this._client.get('/v1/raw/youtube/search', { query, ...options });
  }

  /**
   * Get localized suggestions for a partial YouTube search query.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.youtube.typeahead({
   *   q: 'urban plan',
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

  /**
   * True for a cached result and false for a live result. Only returned when you set
   * cache_max_age.
   */
  cached?: boolean;

  /**
   * When the data was collected. Only returned for cached results.
   */
  cached_at?: string;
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

    native_source?: Data.NativeSource;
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

    export interface NativeSource {
      availability: string | null;

      categories: Array<string>;

      channel_handle: string | null;

      channel_id: string | null;

      channel_name: string | null;

      comment_count: number | null;

      description: string;

      duration_seconds: number | null;

      language: string;

      like_count: number | null;

      live_status: string | null;

      published_at: string | null;

      published_date: string | null;

      tags: Array<string>;

      thumbnail_url: string | null;

      track: 'uploaded' | 'original_auto';

      video_id: string;

      view_count: number | null;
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
   * Live by default. The default may change. Set `0` to always fetch live data or
   * choose the maximum age you accept, such as `1d` for 24 hours. Cached and live
   * results cost the same.
   */
  cache_max_age?: '0' | '1d' | '3d' | '7d' | '14d' | '30d';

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
   * Number of channel videos to check for captions
   */
  video_limit?: number;
}

export interface YoutubeGetTranscriptParams {
  /**
   * Include source metadata when the English caption track can be verified.
   */
  include_source?: 'true' | 'false';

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
