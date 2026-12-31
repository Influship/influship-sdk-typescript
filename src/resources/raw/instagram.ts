// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as InstagramAPI from './instagram';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';
import { rawReadOptions } from '../../lib/raw-read-options';

/**
 * Research Instagram, TikTok, and YouTube profiles, content, metrics, and transcripts with live platform endpoints.
 */
export class Instagram extends APIResource {
  /**
   * Use `data.post.video_url` for the selected video or
   * `data.post.carousel_items[].video_url` for individual slides.
   * [Signed URLs](https://docs.influship.com/guides/download-instagram-videos#single-video)
   * expire in about 24 hours.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.instagram.getPost(
   *   'C0ABC123xyz',
   * );
   * ```
   */
  getPost(
    shortcode: string,
    query: InstagramGetPostParams | RequestOptions | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<InstagramGetPostResponse> {
    return this._client.get(path`/v1/raw/instagram/post/${shortcode}`, rawReadOptions(query, options));
  }

  /**
   * Fetch up to 20 posts by shortcode. A successful response can contain
   * [individual failures](https://docs.influship.com/guides/live-platform-data#billing-and-retries).
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.instagram.getPosts({
   *   shortcodes: ['C0ABC123xyz', 'D1DEF456uvw'],
   * });
   * ```
   */
  getPosts(body: InstagramGetPostsParams, options?: RequestOptions): APIPromise<InstagramGetPostsResponse> {
    return this._client.post('/v1/raw/instagram/posts', { body, ...options });
  }

  /**
   * Set `include_posts=true` to include recent posts. `data.media_count` is the
   * profile total, even when `data.posts` is empty.
   * [Missing counts](https://docs.influship.com/guides/download-instagram-videos#profile-counts-and-omitted-fields)
   * mean the value is unknown.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.instagram.getProfile(
   *   'fitness_coach_jane',
   * );
   * ```
   */
  getProfile(
    username: string,
    query: InstagramGetProfileParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<InstagramGetProfileResponse> {
    return this._client.get(path`/v1/raw/instagram/profile/${username}`, { query, ...options });
  }

  /**
   * Transcribe a video by shortcode. A cached transcript can omit `data.post`. Fetch
   * the post separately for current metrics.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.instagram.getTranscript(
   *   'C0ABC123xyz',
   * );
   * ```
   */
  getTranscript(
    shortcode: string,
    query: InstagramGetTranscriptParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<InstagramGetTranscriptResponse> {
    return this._client.get(path`/v1/raw/instagram/transcript/${shortcode}`, { query, ...options });
  }

  /**
   * Transcribe up to 10 videos by shortcode. Check each result for errors. A cached
   * transcript can omit post metadata.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)
   *
   * @example
   * ```ts
   * const response = await client.raw.instagram.getTranscripts({
   *   shortcodes: ['C0ABC123xyz', 'D1DEF456uvw'],
   * });
   * ```
   */
  getTranscripts(
    body: InstagramGetTranscriptsParams,
    options?: RequestOptions,
  ): APIPromise<InstagramGetTranscriptsResponse> {
    return this._client.post('/v1/raw/instagram/transcripts', { body, ...options });
  }

  /**
   * Browse up to 12 public posts per page in profile grid order. Pinned posts can
   * appear first. Pass `data.next_cursor` as `cursor` with the same username and
   * credentials until `data.has_more` is false. Restart without a cursor after 15
   * minutes or if the grid changes.
   *
   * Use `display_url` for previews. Set `include_media=true` to request
   * [temporary file URLs](https://docs.influship.com/guides/download-instagram-videos#include-media-on-a-page)
   * at no extra charge. This takes longer. Check each post's `media_status` before
   * importing. You can keep paging even when no files are available.
   *
   * Each successful page costs 0.18 credits, including pages with no file URLs.
   * Failed requests cost no credits.
   *
   * [See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)
   *
   * @example
   * ```ts
   * const response =
   *   await client.raw.instagram.listProfilePosts('creator');
   * ```
   */
  listProfilePosts(
    username: string,
    query: InstagramListProfilePostsParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<InstagramListProfilePostsResponse> {
    return this._client.get(path`/v1/raw/instagram/profile/${username}/posts`, { query, ...options });
  }
}

export interface InstagramSinglePostResponse {
  post: InstagramSinglePostResponse.Post;

  scraped_at: string;
}

export namespace InstagramSinglePostResponse {
  export interface Post {
    id: string;

    caption: string | null;

    comment_count: number;

    display_url: string;

    is_video: boolean;

    /**
     * Observed likes, or null when hidden.
     */
    like_count: number | null;

    post_type: 'image' | 'video' | 'carousel';

    shortcode: string;

    taken_at: number | null;

    accessibility_caption?: string | null;

    carousel_items?: Array<Post.CarouselItem>;

    /**
     * Observed carousel child positions, identities and media types, including
     * children whose media URLs are unavailable.
     */
    carousel_manifest?: Array<Post.CarouselManifest>;

    /**
     * Total carousel media count when available. Some children may be absent from
     * carousel_items if unavailable.
     */
    carousel_media_count?: number;

    coauthor_usernames?: Array<string>;

    display_resources?: Array<Post.DisplayResource>;

    engagement_visibility?: Post.EngagementVisibility | null;

    is_paid_partnership?: boolean | null;

    is_pinned?: boolean | null;

    location?: Post.Location | null;

    music_attribution?: Post.MusicAttribution | null;

    owner_id?: string;

    owner_username?: string;

    product_mentions?: Array<Post.ProductMention>;

    save_count?: number;

    share_count?: number;

    sponsor_usernames?: Array<string>;

    tagged_usernames?: Array<string>;

    thumbnail_url?: string;

    video_url?: string;

    video_versions?: Array<Post.VideoVersion>;

    view_count?: number;
  }

  export namespace Post {
    export interface CarouselItem {
      display_url: string;

      index: number;

      is_video: boolean;

      platform_media_id?: string;

      thumbnail_url?: string;

      video_url?: string;
    }

    export interface CarouselManifest {
      index: number;

      is_video: boolean;

      platform_media_id?: string;
    }

    export interface DisplayResource {
      config_height: number;

      config_width: number;

      src: string;
    }

    export interface EngagementVisibility {
      comments_disabled?: boolean | null;

      like_and_view_counts_disabled?: boolean | null;

      viewer_can_reshare?: boolean | null;
    }

    export interface Location {
      id?: string | null;

      address_json?: { [key: string]: unknown } | null;

      has_public_page?: boolean | null;

      lat?: number | null;

      lng?: number | null;

      name?: string | null;

      slug?: string | null;
    }

    export interface MusicAttribution {
      artist_name?: string | null;

      audio_id?: string | null;

      should_mute_audio?: boolean | null;

      song_name?: string | null;

      uses_original_audio?: boolean | null;
    }

    export interface ProductMention {
      merchant_username?: string | null;

      product_id?: string | null;

      product_name?: string | null;
    }

    export interface VideoVersion {
      url: string;

      id?: string;

      height?: number;

      type?: number;

      width?: number;
    }
  }
}

export interface InstagramTranscriptResponse {
  full_text: string;

  language: string;

  scraped_at: string;

  shortcode: string;

  transcript: string;

  word_count: number;

  duration_seconds?: number;

  post?: InstagramTranscriptResponse.Post;
}

export namespace InstagramTranscriptResponse {
  export interface Post {
    id: string;

    caption: string | null;

    comment_count: number;

    display_url: string;

    is_video: boolean;

    /**
     * Observed likes, or null when hidden.
     */
    like_count: number | null;

    post_type: 'image' | 'video' | 'carousel';

    shortcode: string;

    taken_at: number | null;

    accessibility_caption?: string | null;

    carousel_items?: Array<Post.CarouselItem>;

    /**
     * Observed carousel child positions, identities and media types, including
     * children whose media URLs are unavailable.
     */
    carousel_manifest?: Array<Post.CarouselManifest>;

    /**
     * Total carousel media count when available. Some children may be absent from
     * carousel_items if unavailable.
     */
    carousel_media_count?: number;

    coauthor_usernames?: Array<string>;

    display_resources?: Array<Post.DisplayResource>;

    engagement_visibility?: Post.EngagementVisibility | null;

    is_paid_partnership?: boolean | null;

    is_pinned?: boolean | null;

    location?: Post.Location | null;

    music_attribution?: Post.MusicAttribution | null;

    owner_id?: string;

    owner_username?: string;

    product_mentions?: Array<Post.ProductMention>;

    save_count?: number;

    share_count?: number;

    sponsor_usernames?: Array<string>;

    tagged_usernames?: Array<string>;

    thumbnail_url?: string;

    video_url?: string;

    video_versions?: Array<Post.VideoVersion>;

    view_count?: number;
  }

  export namespace Post {
    export interface CarouselItem {
      display_url: string;

      index: number;

      is_video: boolean;

      platform_media_id?: string;

      thumbnail_url?: string;

      video_url?: string;
    }

    export interface CarouselManifest {
      index: number;

      is_video: boolean;

      platform_media_id?: string;
    }

    export interface DisplayResource {
      config_height: number;

      config_width: number;

      src: string;
    }

    export interface EngagementVisibility {
      comments_disabled?: boolean | null;

      like_and_view_counts_disabled?: boolean | null;

      viewer_can_reshare?: boolean | null;
    }

    export interface Location {
      id?: string | null;

      address_json?: { [key: string]: unknown } | null;

      has_public_page?: boolean | null;

      lat?: number | null;

      lng?: number | null;

      name?: string | null;

      slug?: string | null;
    }

    export interface MusicAttribution {
      artist_name?: string | null;

      audio_id?: string | null;

      should_mute_audio?: boolean | null;

      song_name?: string | null;

      uses_original_audio?: boolean | null;
    }

    export interface ProductMention {
      merchant_username?: string | null;

      product_id?: string | null;

      product_name?: string | null;
    }

    export interface VideoVersion {
      url: string;

      id?: string;

      height?: number;

      type?: number;

      width?: number;
    }
  }
}

/**
 * A validated Instagram post with available media and observed engagement.
 * Unavailable or gated media returns a temporary failure rather than an empty post
 * or proof of deletion. Hidden or unavailable video views are omitted.
 */
export interface InstagramGetPostResponse {
  data: InstagramSinglePostResponse;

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

export interface InstagramGetPostsResponse {
  data: InstagramGetPostsResponse.Data;
}

export namespace InstagramGetPostsResponse {
  export interface Data {
    failed: number;

    items: Array<Data.InstagramPostBatchSuccessItem | Data.InstagramPostBatchErrorItem>;

    requested: number;

    scraped_at: string;

    succeeded: number;
  }

  export namespace Data {
    export interface InstagramPostBatchSuccessItem {
      data: InstagramAPI.InstagramSinglePostResponse;

      shortcode: string;

      success: true;
    }

    export interface InstagramPostBatchErrorItem {
      error: Shared.RawScraperError;

      shortcode: string;

      status: number;

      success: false;
    }
  }
}

export interface InstagramGetProfileResponse {
  data: InstagramGetProfileResponse.Data;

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

export namespace InstagramGetProfileResponse {
  export interface Data {
    bio_links: Array<Data.BioLink>;

    biography: string;

    category_name: string | null;

    /**
     * Observed engagement rate, or null without a measurable sample.
     */
    engagement_rate: number | null;

    external_url: string | null;

    follower_count: number;

    following_count: number;

    full_name: string;

    is_private: boolean;

    is_verified: boolean;

    /**
     * Total profile media count, or null when unavailable. Zero means an observed
     * empty profile; this is not the number of posts returned.
     */
    media_count: number | null;

    posts: Array<Data.Post>;

    profile_pic_url: string;

    pronouns: Array<string>;

    related_profiles: Array<Data.RelatedProfile>;

    scraped_at: string;

    user_id: string;

    username: string;

    profile_pic_url_hd?: string;
  }

  export namespace Data {
    export interface BioLink {
      title: string;

      url: string;

      link_type?: string;
    }

    export interface Post {
      id: string;

      caption: string | null;

      comment_count: number;

      display_url: string;

      is_video: boolean;

      /**
       * Observed likes, or null when hidden.
       */
      like_count: number | null;

      post_type: 'image' | 'video' | 'carousel';

      shortcode: string;

      taken_at: number | null;

      accessibility_caption?: string | null;

      carousel_items?: Array<Post.CarouselItem>;

      /**
       * Observed carousel child positions, identities and media types, including
       * children whose media URLs are unavailable.
       */
      carousel_manifest?: Array<Post.CarouselManifest>;

      /**
       * Total carousel media count when available. Some children may be absent from
       * carousel_items if unavailable.
       */
      carousel_media_count?: number;

      coauthor_usernames?: Array<string>;

      display_resources?: Array<Post.DisplayResource>;

      engagement_visibility?: Post.EngagementVisibility | null;

      is_paid_partnership?: boolean | null;

      is_pinned?: boolean | null;

      location?: Post.Location | null;

      music_attribution?: Post.MusicAttribution | null;

      owner_id?: string;

      owner_username?: string;

      product_mentions?: Array<Post.ProductMention>;

      save_count?: number;

      share_count?: number;

      sponsor_usernames?: Array<string>;

      tagged_usernames?: Array<string>;

      thumbnail_url?: string;

      video_url?: string;

      video_versions?: Array<Post.VideoVersion>;

      view_count?: number;
    }

    export namespace Post {
      export interface CarouselItem {
        display_url: string;

        index: number;

        is_video: boolean;

        platform_media_id?: string;

        thumbnail_url?: string;

        video_url?: string;
      }

      export interface CarouselManifest {
        index: number;

        is_video: boolean;

        platform_media_id?: string;
      }

      export interface DisplayResource {
        config_height: number;

        config_width: number;

        src: string;
      }

      export interface EngagementVisibility {
        comments_disabled?: boolean | null;

        like_and_view_counts_disabled?: boolean | null;

        viewer_can_reshare?: boolean | null;
      }

      export interface Location {
        id?: string | null;

        address_json?: { [key: string]: unknown } | null;

        has_public_page?: boolean | null;

        lat?: number | null;

        lng?: number | null;

        name?: string | null;

        slug?: string | null;
      }

      export interface MusicAttribution {
        artist_name?: string | null;

        audio_id?: string | null;

        should_mute_audio?: boolean | null;

        song_name?: string | null;

        uses_original_audio?: boolean | null;
      }

      export interface ProductMention {
        merchant_username?: string | null;

        product_id?: string | null;

        product_name?: string | null;
      }

      export interface VideoVersion {
        url: string;

        id?: string;

        height?: number;

        type?: number;

        width?: number;
      }
    }

    export interface RelatedProfile {
      full_name: string | null;

      is_private: boolean;

      is_verified: boolean;

      profile_pic_url: string | null;

      username: string;
    }
  }
}

export interface InstagramGetTranscriptResponse {
  data: InstagramTranscriptResponse;
}

export interface InstagramGetTranscriptsResponse {
  data: InstagramGetTranscriptsResponse.Data;
}

export namespace InstagramGetTranscriptsResponse {
  export interface Data {
    failed: number;

    items: Array<Data.InstagramTranscriptBatchSuccessItem | Data.InstagramTranscriptBatchErrorItem>;

    requested: number;

    scraped_at: string;

    succeeded: number;
  }

  export namespace Data {
    export interface InstagramTranscriptBatchSuccessItem {
      data: InstagramAPI.InstagramTranscriptResponse;

      shortcode: string;

      success: true;
    }

    export interface InstagramTranscriptBatchErrorItem {
      error: Shared.RawScraperError;

      shortcode: string;

      status: number;

      success: false;
    }
  }
}

export interface InstagramListProfilePostsResponse {
  data: InstagramListProfilePostsResponse.Data;
}

export namespace InstagramListProfilePostsResponse {
  export interface Data {
    has_more: boolean;

    /**
     * Opaque continuation. Null on the final page.
     */
    next_cursor: string | null;

    /**
     * Public profile order. Pinned posts can appear ahead of newer ones.
     */
    order: 'grid';

    posts: Array<Data.Post>;

    scraped_at: string;

    user_id: string;

    username: string;
  }

  export namespace Data {
    export interface Post {
      id: string;

      caption: string | null;

      carousel_media_count: number | null;

      /**
       * Temporary preview image. Use include_media=true for direct media links.
       */
      display_url: string | null;

      /**
       * Whether the primary author matches the requested account. A grid can include
       * collaborations.
       */
      owner_matches_profile: boolean;

      owner_username: string;

      post_type: 'image' | 'video' | 'carousel';

      shortcode: string;

      /**
       * Carousel slides in source order. A missing URL means the file is unavailable.
       */
      carousel_items?: Array<Post.CarouselItem>;

      /**
       * Temporary photo URL for a single image post.
       */
      image_url?: string;

      /**
       * Present with include_media=true. Available means every file has a URL. Partial
       * means some carousel slides lack a file URL. Unavailable means no file URL was
       * found.
       */
      media_status?: 'available' | 'partial' | 'unavailable';

      /**
       * Temporary video URL for a video or Reel.
       */
      video_url?: string;
    }

    export namespace Post {
      export interface CarouselItem {
        index: number;

        is_video: boolean;

        platform_media_id: string;

        /**
         * Temporary photo or video cover URL.
         */
        display_url?: string;

        /**
         * Temporary video URL for a video slide.
         */
        video_url?: string;
      }
    }
  }
}

export interface InstagramGetPostParams {
  /**
   * Live by default. The default may change. Set `0` to always fetch live data or
   * choose the maximum age you accept, such as `1d` for 24 hours. Cached and live
   * results cost the same.
   */
  cache_max_age?: '0' | '1d' | '3d' | '7d' | '14d' | '30d';
}

export interface InstagramGetPostsParams {
  /**
   * Instagram post shortcodes from /p/, /reel/, or /tv/ URLs
   */
  shortcodes: Array<string>;
}

export interface InstagramGetProfileParams {
  /**
   * Live by default. The default may change. Set `0` to always fetch live data or
   * choose the maximum age you accept, such as `1d` for 24 hours. Cached and live
   * results cost the same.
   */
  cache_max_age?: '0' | '1d' | '3d' | '7d' | '14d' | '30d';

  /**
   * Include recent posts in response
   */
  include_posts?: boolean;

  /**
   * Number of posts to include
   */
  post_limit?: number;
}

export interface InstagramGetTranscriptParams {
  /**
   * Optional language code for transcription. Omit to auto-detect.
   */
  language?: string;
}

export interface InstagramGetTranscriptsParams {
  /**
   * Instagram video post shortcodes from /p/, /reel/, or /tv/ URLs
   */
  shortcodes: Array<string>;

  /**
   * Optional language code for transcription. Omit to auto-detect.
   */
  language?: string;
}

export interface InstagramListProfilePostsParams {
  /**
   * Use next_cursor from the previous page with the same handle and credentials.
   * Omit for the first page.
   */
  cursor?: string;

  /**
   * Request temporary image, video and carousel URLs at no extra charge. Defaults to
   * false. This takes longer. Check media_status on each post. Some or all files may
   * be unavailable.
   */
  include_media?: boolean;
}

export declare namespace Instagram {
  export {
    type InstagramSinglePostResponse as InstagramSinglePostResponse,
    type InstagramTranscriptResponse as InstagramTranscriptResponse,
    type InstagramGetPostResponse as InstagramGetPostResponse,
    type InstagramGetPostsResponse as InstagramGetPostsResponse,
    type InstagramGetProfileResponse as InstagramGetProfileResponse,
    type InstagramGetTranscriptResponse as InstagramGetTranscriptResponse,
    type InstagramGetTranscriptsResponse as InstagramGetTranscriptsResponse,
    type InstagramListProfilePostsResponse as InstagramListProfilePostsResponse,
    type InstagramGetPostParams as InstagramGetPostParams,
    type InstagramGetPostsParams as InstagramGetPostsParams,
    type InstagramGetProfileParams as InstagramGetProfileParams,
    type InstagramGetTranscriptParams as InstagramGetTranscriptParams,
    type InstagramGetTranscriptsParams as InstagramGetTranscriptsParams,
    type InstagramListProfilePostsParams as InstagramListProfilePostsParams,
  };
}
