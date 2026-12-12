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
   * Fetch fresh Instagram post-page data by shortcode. This raw endpoint includes
   * rich post-page fields like coauthors, tagged users, paid partnership metadata,
   * product mentions, music attribution, location, display resources, and video
   * versions.
   *
   * Unavailable optional captions, tags, location, music, or display variants are
   * omitted or returned as null without invalidating usable media. Missing optional
   * metadata does not establish that a post has no tags, location, music, or paid
   * partnership. Required identity, engagement counts, timestamps, and media remain
   * validated.
   *
   * Post-page fields are returned when available. An omitted `view_count` means the
   * video view count is unavailable; preserve previously known metrics rather than
   * substituting zero. Cached post-list responses expose their documented subset of
   * fields.
   *
   * Returns fresh `video_url` (single best stream) and `video_versions[]`
   * (multi-bitrate). These are signed Instagram CDN URLs valid for ~24h — download
   * promptly. For carousels with embedded videos, see `carousel_items[].video_url`.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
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
   * Fetch fresh Instagram post-page data for a bounded list of shortcodes. This
   * returns one item per requested shortcode with per-item success or error details.
   * Transient upstream recovery is handled automatically within the request
   * deadline.
   *
   * **Note:** Batch post lookup is capped at 20 shortcodes per request. API-key and
   * OAuth calls are charged only for successful items; x402 and MPP use the
   * advertised request price.
   *
   * Returns fresh `video_url` and `video_versions[]` per post (signed IG CDN URLs,
   * ~24h validity).
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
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
   * Retrieve Instagram profile details, follower counts, bio, and recent activity.
   *
   * **Use this endpoint to:**
   *
   * - Research a known Instagram account
   * - Retrieve profile metrics and recent posts
   * - Review a profile before a campaign
   *
   * For creator summaries and campaign research, use
   * [profile lookup](/api-reference/profiles/get-profile-by-platform-and-username).
   * See [data freshness](/guides/data-freshness) to choose the data you need.
   *
   * If a complete requested profile cannot be recovered within the request deadline,
   * this endpoint returns `503` with `service_unavailable`. Preserve any cached
   * profile and retry with bounded backoff; an unavailable source response is not
   * evidence of an empty or inactive profile.
   *
   * A changed or invalid source response returns `502 upstream_contract_broken`. Do
   * not automatically retry this response. Neither an ambiguous empty response nor a
   * query execution error confirms that an account was deleted.
   *
   * A private account returns `403 forbidden` with
   * `error.details.upstream_error: profile_private`. Do not automatically retry this
   * response; it is not charged.
   *
   * The profile response returns an empty `posts[]` array unless
   * `include_posts=true`. When posts are included, `post_limit` accepts 1-50 and
   * defaults to 12. The array contains the recent posts available in Instagram's
   * source response, up to that limit. Video posts include a fresh `video_url`.
   *
   * Available recent posts include photos, carousels, and videos. An unavailable
   * total profile media count is returned as `media_count: null`; an unavailable
   * video view count is omitted. Preserve previously known metrics rather than
   * substituting zero. `posts.length` counts this response, not the profile total.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
   *
   * Incomplete required identity, engagement, or selected media produces an
   * acquisition error. Missing optional bio links, pronouns, captions, tags,
   * location, or music do not invalidate usable profile content. Treat missing
   * optional metadata as unknown rather than proof of its absence.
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
   * Transcribe an Instagram video post by shortcode and return the raw post-page
   * data used for transcription.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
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
   * Transcribe a bounded list of Instagram video posts by shortcode and return one
   * item per requested shortcode with per-item success or error details. Successful
   * items include the raw post-page data used for transcription.
   *
   * **Note:** Batch transcription is capped at 10 shortcodes per request. API-key
   * and OAuth calls are charged only for successful items; x402 and MPP use the
   * advertised request price.
   *
   * **Availability:** When live data is temporarily unavailable this endpoint
   * returns `503` with `error.code: service_unavailable` in the standard error
   * envelope. Honor `Retry-After` when present and retry with bounded backoff;
   * API-key/OAuth usage billing and x402 do not charge these failures. MPP may
   * already be settled before a later service error; retain its payment receipt and
   * do not assume a `503` reverses that payment.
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
