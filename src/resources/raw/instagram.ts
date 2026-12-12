// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as InstagramAPI from './instagram';
import * as Shared from '../shared';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * Research Instagram, TikTok, and YouTube profiles, content, metrics, and transcripts with live platform endpoints.
 */
export class Instagram extends APIResource {
  /**
   * Fetch one Instagram post by shortcode. Read `data.post.video_url` for the
   * selected stream, `data.post.video_versions[]` for alternatives and
   * `data.post.carousel_items[].video_url` for video slides.
   * [Download media](https://docs.influship.com/guides/download-instagram-videos#single-video)
   * before signed links expire in about 24 hours.
   *
   * Preserve known counts when `view_count` is missing. Optional tags, music,
   * location, partnership and display metadata can be omitted or null.
   *
   * For `503 service_unavailable`, honor `Retry-After` when present and use
   * [bounded retries](https://docs.influship.com/guides/error-handling#bounded-retries).
   * Check
   * [payment settlement](https://docs.influship.com/guides/live-platform-data#billing-and-retries)
   * before retrying a paid call.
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
  getPost(shortcode: string, options?: RequestOptions): APIPromise<InstagramGetPostResponse> {
    return this._client.get(path`/v1/raw/instagram/post/${shortcode}`, options);
  }

  /**
   * Fetch 1–20 Instagram posts by shortcode. Check each item for success or error.
   * Download signed `video_url` and `video_versions[]` streams within about 24
   * hours.
   *
   * API keys and OAuth count successful entries. x402 and MPP quote the full
   * request.
   *
   * For `503 service_unavailable`, honor `Retry-After` when present and use
   * [bounded retries](https://docs.influship.com/guides/error-handling#bounded-retries).
   * Check
   * [payment settlement](https://docs.influship.com/guides/live-platform-data#billing-and-retries)
   * before retrying a paid call.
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
   * Fetch a public Instagram profile. By default, `data.posts` is empty. Set
   * `include_posts=true` for recent photos, carousels and videos. `post_limit`
   * accepts 1–50 and defaults to 12.
   *
   * `data.media_count` is the profile total or `null` when unknown. A missing
   * `view_count` means views are unavailable.
   * [Check optional fields and media URLs](https://docs.influship.com/guides/download-instagram-videos#profile-counts-and-omitted-fields)
   * before saving results.
   *
   * Keep previous data if a complete profile or selected post is unavailable. Stop
   * automatic retries for a private account (`403 forbidden` with `profile_private`)
   * or invalid source data (`502 upstream_contract_broken`). Neither confirms
   * deletion.
   *
   * For `503 service_unavailable`, honor `Retry-After` when present and use
   * [bounded retries](https://docs.influship.com/guides/error-handling#bounded-retries).
   * Check
   * [payment settlement](https://docs.influship.com/guides/live-platform-data#billing-and-retries)
   * before retrying a paid call.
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
   * Transcribe an Instagram video by shortcode. Read `data.full_text` for the text.
   * A reused transcript can omit `data.post`. Fetch the post separately for current
   * stats or media URLs.
   *
   * For `503 service_unavailable`, honor `Retry-After` when present and use
   * [bounded retries](https://docs.influship.com/guides/error-handling#bounded-retries).
   * Check
   * [payment settlement](https://docs.influship.com/guides/live-platform-data#billing-and-retries)
   * before retrying a paid call.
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
   * Transcribe 1–10 Instagram videos by shortcode. Inspect each item for success or
   * error. A reused transcript can omit post metadata.
   *
   * API keys and OAuth count successful transcripts. x402 and MPP quote the full
   * request.
   *
   * For `503 service_unavailable`, honor `Retry-After` when present and use
   * [bounded retries](https://docs.influship.com/guides/error-handling#bounded-retries).
   * Check
   * [payment settlement](https://docs.influship.com/guides/live-platform-data#billing-and-retries)
   * before retrying a paid call.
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

export interface InstagramGetPostsParams {
  /**
   * Instagram post shortcodes from /p/, /reel/, or /tv/ URLs
   */
  shortcodes: Array<string>;
}

export interface InstagramGetProfileParams {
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

export declare namespace Instagram {
  export {
    type InstagramSinglePostResponse as InstagramSinglePostResponse,
    type InstagramTranscriptResponse as InstagramTranscriptResponse,
    type InstagramGetPostResponse as InstagramGetPostResponse,
    type InstagramGetPostsResponse as InstagramGetPostsResponse,
    type InstagramGetProfileResponse as InstagramGetProfileResponse,
    type InstagramGetTranscriptResponse as InstagramGetTranscriptResponse,
    type InstagramGetTranscriptsResponse as InstagramGetTranscriptsResponse,
    type InstagramGetPostsParams as InstagramGetPostsParams,
    type InstagramGetProfileParams as InstagramGetProfileParams,
    type InstagramGetTranscriptParams as InstagramGetTranscriptParams,
    type InstagramGetTranscriptsParams as InstagramGetTranscriptsParams,
  };
}
