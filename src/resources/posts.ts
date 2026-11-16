// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { PagePromise, QueryCursor, type QueryCursorParams } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';

/**
 * Retrieve and analyze social media posts with engagement metrics, media content, and performance data.
 */
export class Posts extends APIResource {
  /**
   * Retrieve Instagram posts for a creator or profile with engagement metrics and
   * media data. Only Instagram posts are returned.
   *
   * **Query options:**
   *
   * - By creator: Use `creator_id` to get posts across all of their Instagram
   *   profiles. Creators without an Instagram profile return an empty page
   * - By profile: Use `platform` + `username` for a specific profile's posts.
   *   Usernames are matched case-insensitively
   *
   * **Sort options:**
   *
   * - `recent`: Most recent posts first (default)
   * - `top_engagement`: Highest view-based engagement rate first, calculated as
   *   (likes + comments) / views. Posts without measurable views sort last
   * - `most_likes`: Most likes first
   * - `most_views`: Most views first (video content)
   * - `most_comments`: Most comments first
   *
   * Pagination uses an opaque keyset cursor. Pass `next_cursor` back with the same
   * `sort` value; cursors cannot be reused across sort orders.
   *
   * If the service temporarily cannot read posts, it can return `503` with
   * `service_unavailable`. Honor `Retry-After` when present and retry the same query
   * and cursor with bounded backoff. Retrying a settled pay-per-request call
   * requires another payment.
   *
   * Also callable as the `get_posts` MCP tool — see
   * [the MCP server guide](/guides/mcp-server) for setup.
   *
   * **Pricing**: 0.05 credits per post returned ($0.0005)
   */
  list(
    query: PostListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PostListResponsesQueryCursor, PostListResponse> {
    return this._client.getAPIList('/v1/posts', QueryCursor<PostListResponse>, { query, ...options });
  }
}

export type PostListResponsesQueryCursor = QueryCursor<PostListResponse>;

/**
 * Full post details
 */
export interface PostListResponse {
  /**
   * Post unique identifier
   */
  id: string;

  /**
   * Post caption
   */
  caption: string | null;

  /**
   * Hashtags used in the post
   */
  hashtags: Array<string>;

  /**
   * Post location information
   */
  location: PostListResponse.Location | null;

  /**
   * Post media information
   */
  media: PostListResponse.Media;

  /**
   * Usernames mentioned in the post
   */
  mentions: Array<string>;

  /**
   * Post engagement metrics
   */
  metrics: PostListResponse.Metrics;

  /**
   * Social media platform
   */
  platform: 'instagram';

  /**
   * Platform-specific post ID
   */
  platform_id: string;

  /**
   * Post timestamp
   */
  posted_at: string;

  /**
   * Profile unique identifier
   */
  profile_id: string;

  /**
   * Type of post
   */
  type: 'image' | 'video' | 'carousel' | 'reel' | 'story';

  /**
   * Post URL
   */
  url: string;

  /**
   * Observed Instagram coauthor usernames. profile_id identifies the owning profile.
   */
  coauthor_usernames?: Array<string>;
}

export namespace PostListResponse {
  /**
   * Post location information
   */
  export interface Location {
    /**
     * Location name
     */
    name: string | null;
  }

  /**
   * Post media information
   */
  export interface Media {
    /**
     * Per-item structure for carousel posts. Null for non-carousel posts. Per-item
     * video_url is intentionally omitted (would be stale). For fresh video URLs, call
     * GET /v1/raw/instagram/post/{shortcode}.
     */
    carousel_items: Array<Media.CarouselItem> | null;

    /**
     * Video duration in seconds. Null for non-video posts.
     */
    duration_seconds: number | null;

    /**
     * Thumbnail URL. For videos, this is the cover frame. A durable hosted image URL
     * when one is available; otherwise the platform thumbnail URL, which expires. If a
     * video has no hosted cover and its platform cover has expired, this is a hosted
     * frame from the video.
     */
    thumbnail_url: string | null;

    /**
     * Cover/primary image URL for image and carousel posts. A durable hosted image URL
     * when one is available; otherwise the platform image URL, which expires, so
     * download it promptly. Null for video posts — call GET
     * /v1/raw/instagram/post/{shortcode} for a fresh, downloadable video URL.
     */
    url: string | null;
  }

  export namespace Media {
    export interface CarouselItem {
      /**
       * Zero-based position in the carousel.
       */
      index: number;

      /**
       * True if this item is a video.
       */
      is_video: boolean;

      /**
       * Thumbnail URL for this item. Cover frame for videos. A durable hosted image URL
       * when one is available; otherwise the platform thumbnail URL, which expires.
       */
      thumbnail_url: string | null;
    }
  }

  /**
   * Post engagement metrics
   */
  export interface Metrics {
    /**
     * Comment count
     */
    comments: number | null;

    /**
     * Engagement rate for this post as a percentage (e.g. 3.8 means 3.8%)
     */
    engagement_rate: number | null;

    /**
     * Like count
     */
    likes: number | null;

    /**
     * Share count
     */
    shares: number | null;

    /**
     * View count (for video content)
     */
    views: number | null;
  }
}

export interface PostListParams extends QueryCursorParams {
  /**
   * Creator ID (use this OR platform+username)
   */
  creator_id?: string;

  /**
   * Platform (required with username)
   */
  platform?: 'instagram';

  /**
   * Sort order
   */
  sort?: 'recent' | 'top_engagement' | 'most_likes' | 'most_views' | 'most_comments';

  /**
   * Username (required with platform)
   */
  username?: string;
}

export declare namespace Posts {
  export {
    type PostListResponse as PostListResponse,
    type PostListResponsesQueryCursor as PostListResponsesQueryCursor,
    type PostListParams as PostListParams,
  };
}
