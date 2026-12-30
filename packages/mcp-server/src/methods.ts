// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { McpOptions } from './options';

export type SdkMethod = {
  clientCallName: string;
  fullyQualifiedName: string;
  httpMethod?: 'get' | 'post' | 'put' | 'patch' | 'delete' | 'query';
  httpPath?: string;
};

export const sdkMethods: SdkMethod[] = [
  {
    clientCallName: 'client.health.check',
    fullyQualifiedName: 'health.check',
    httpMethod: 'get',
    httpPath: '/health',
  },
  {
    clientCallName: 'client.creators.retrieve',
    fullyQualifiedName: 'creators.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/creators/{id}',
  },
  {
    clientCallName: 'client.creators.autocomplete',
    fullyQualifiedName: 'creators.autocomplete',
    httpMethod: 'get',
    httpPath: '/v1/creators/autocomplete',
  },
  {
    clientCallName: 'client.creators.lookalike',
    fullyQualifiedName: 'creators.lookalike',
    httpMethod: 'post',
    httpPath: '/v1/creators/lookalike',
  },
  {
    clientCallName: 'client.creators.match',
    fullyQualifiedName: 'creators.match',
    httpMethod: 'post',
    httpPath: '/v1/creators/match',
  },
  {
    clientCallName: 'client.search.create',
    fullyQualifiedName: 'search.create',
    httpMethod: 'post',
    httpPath: '/v1/search',
  },
  {
    clientCallName: 'client.search.retrieve',
    fullyQualifiedName: 'search.retrieve',
    httpMethod: 'get',
    httpPath: '/v1/search/{id}',
  },
  {
    clientCallName: 'client.profiles.get',
    fullyQualifiedName: 'profiles.get',
    httpMethod: 'get',
    httpPath: '/v1/profiles/{platform}/{username}',
  },
  {
    clientCallName: 'client.profiles.lookup',
    fullyQualifiedName: 'profiles.lookup',
    httpMethod: 'post',
    httpPath: '/v1/profiles/lookup',
  },
  {
    clientCallName: 'client.creatorEmails.lookup',
    fullyQualifiedName: 'creatorEmails.lookup',
    httpMethod: 'post',
    httpPath: '/v1/creator-emails/lookup',
  },
  {
    clientCallName: 'client.posts.list',
    fullyQualifiedName: 'posts.list',
    httpMethod: 'get',
    httpPath: '/v1/posts',
  },
  {
    clientCallName: 'client.raw.instagram.getPost',
    fullyQualifiedName: 'raw.instagram.getPost',
    httpMethod: 'get',
    httpPath: '/v1/raw/instagram/post/{shortcode}',
  },
  {
    clientCallName: 'client.raw.instagram.getPosts',
    fullyQualifiedName: 'raw.instagram.getPosts',
    httpMethod: 'post',
    httpPath: '/v1/raw/instagram/posts',
  },
  {
    clientCallName: 'client.raw.instagram.getProfile',
    fullyQualifiedName: 'raw.instagram.getProfile',
    httpMethod: 'get',
    httpPath: '/v1/raw/instagram/profile/{username}',
  },
  {
    clientCallName: 'client.raw.instagram.getTranscript',
    fullyQualifiedName: 'raw.instagram.getTranscript',
    httpMethod: 'get',
    httpPath: '/v1/raw/instagram/transcript/{shortcode}',
  },
  {
    clientCallName: 'client.raw.instagram.getTranscripts',
    fullyQualifiedName: 'raw.instagram.getTranscripts',
    httpMethod: 'post',
    httpPath: '/v1/raw/instagram/transcripts',
  },
  {
    clientCallName: 'client.raw.instagram.listProfilePosts',
    fullyQualifiedName: 'raw.instagram.listProfilePosts',
    httpMethod: 'get',
    httpPath: '/v1/raw/instagram/profile/{username}/posts',
  },
  {
    clientCallName: 'client.raw.youtube.getChannel',
    fullyQualifiedName: 'raw.youtube.getChannel',
    httpMethod: 'get',
    httpPath: '/v1/raw/youtube/channel/{handle}',
  },
  {
    clientCallName: 'client.raw.youtube.getChannelTranscripts',
    fullyQualifiedName: 'raw.youtube.getChannelTranscripts',
    httpMethod: 'get',
    httpPath: '/v1/raw/youtube/channel-transcripts/{handle}',
  },
  {
    clientCallName: 'client.raw.youtube.getTranscript',
    fullyQualifiedName: 'raw.youtube.getTranscript',
    httpMethod: 'get',
    httpPath: '/v1/raw/youtube/transcript/{video_id}',
  },
  {
    clientCallName: 'client.raw.youtube.getVideo',
    fullyQualifiedName: 'raw.youtube.getVideo',
    httpMethod: 'get',
    httpPath: '/v1/raw/youtube/video/{video_id}',
  },
  {
    clientCallName: 'client.raw.youtube.search',
    fullyQualifiedName: 'raw.youtube.search',
    httpMethod: 'get',
    httpPath: '/v1/raw/youtube/search',
  },
  {
    clientCallName: 'client.raw.youtube.typeahead',
    fullyQualifiedName: 'raw.youtube.typeahead',
    httpMethod: 'get',
    httpPath: '/v1/raw/youtube/typeahead',
  },
  {
    clientCallName: 'client.raw.tiktok.getMusic',
    fullyQualifiedName: 'raw.tiktok.getMusic',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/music',
  },
  {
    clientCallName: 'client.raw.tiktok.getProfile',
    fullyQualifiedName: 'raw.tiktok.getProfile',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/profile/{username}',
  },
  {
    clientCallName: 'client.raw.tiktok.getVideo',
    fullyQualifiedName: 'raw.tiktok.getVideo',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/video',
  },
  {
    clientCallName: 'client.raw.tiktok.getVideoCaptions',
    fullyQualifiedName: 'raw.tiktok.getVideoCaptions',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/video/captions',
  },
  {
    clientCallName: 'client.raw.tiktok.getVideoTranscript',
    fullyQualifiedName: 'raw.tiktok.getVideoTranscript',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/video/transcript',
  },
  {
    clientCallName: 'client.raw.tiktok.getVideoTranscripts',
    fullyQualifiedName: 'raw.tiktok.getVideoTranscripts',
    httpMethod: 'post',
    httpPath: '/v1/raw/tiktok/video/transcripts',
  },
  {
    clientCallName: 'client.raw.tiktok.getVideos',
    fullyQualifiedName: 'raw.tiktok.getVideos',
    httpMethod: 'post',
    httpPath: '/v1/raw/tiktok/videos',
  },
  {
    clientCallName: 'client.raw.tiktok.listCommentReplies',
    fullyQualifiedName: 'raw.tiktok.listCommentReplies',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/video/comment/replies',
  },
  {
    clientCallName: 'client.raw.tiktok.listHashtagVideos',
    fullyQualifiedName: 'raw.tiktok.listHashtagVideos',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/hashtag/videos',
  },
  {
    clientCallName: 'client.raw.tiktok.listMusicVideos',
    fullyQualifiedName: 'raw.tiktok.listMusicVideos',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/music/videos',
  },
  {
    clientCallName: 'client.raw.tiktok.listProfileVideos',
    fullyQualifiedName: 'raw.tiktok.listProfileVideos',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/profile/{username}/videos',
  },
  {
    clientCallName: 'client.raw.tiktok.listVideoComments',
    fullyQualifiedName: 'raw.tiktok.listVideoComments',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/video/comments',
  },
  {
    clientCallName: 'client.raw.tiktok.searchUsers',
    fullyQualifiedName: 'raw.tiktok.searchUsers',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/search/users',
  },
  {
    clientCallName: 'client.raw.tiktok.searchVideos',
    fullyQualifiedName: 'raw.tiktok.searchVideos',
    httpMethod: 'get',
    httpPath: '/v1/raw/tiktok/search/videos',
  },
];

function allowedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  if (!options) {
    return undefined;
  }

  let allowedMethods: SdkMethod[];

  if (options.codeAllowHttpGets || options.codeAllowedMethods) {
    // Start with nothing allowed and then add into it from options
    let allowedMethodsSet = new Set<SdkMethod>();

    if (options.codeAllowHttpGets) {
      // Add all methods that map to an HTTP GET
      sdkMethods
        .filter((method) => method.httpMethod === 'get')
        .forEach((method) => allowedMethodsSet.add(method));
    }

    if (options.codeAllowedMethods) {
      // Add all methods that match any of the allowed regexps
      const allowedRegexps = options.codeAllowedMethods.map((pattern) => {
        try {
          return new RegExp(pattern);
        } catch (e) {
          throw new Error(
            `Invalid regex pattern for allowed method: "${pattern}": ${e instanceof Error ? e.message : e}`,
          );
        }
      });

      sdkMethods
        .filter((method) => allowedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)))
        .forEach((method) => allowedMethodsSet.add(method));
    }

    allowedMethods = Array.from(allowedMethodsSet);
  } else {
    // Start with everything allowed
    allowedMethods = [...sdkMethods];
  }

  if (options.codeBlockedMethods) {
    // Filter down based on blocked regexps
    const blockedRegexps = options.codeBlockedMethods.map((pattern) => {
      try {
        return new RegExp(pattern);
      } catch (e) {
        throw new Error(
          `Invalid regex pattern for blocked method: "${pattern}": ${e instanceof Error ? e.message : e}`,
        );
      }
    });

    allowedMethods = allowedMethods.filter(
      (method) => !blockedRegexps.some((regexp) => regexp.test(method.fullyQualifiedName)),
    );
  }

  return allowedMethods;
}

export function blockedMethodsForCodeTool(options: McpOptions | undefined): SdkMethod[] | undefined {
  const allowedMethods = allowedMethodsForCodeTool(options);
  if (!allowedMethods) {
    return undefined;
  }

  const allowedSet = new Set(allowedMethods.map((method) => method.fullyQualifiedName));

  // Return any methods that are not explicitly allowed
  return sdkMethods.filter((method) => !allowedSet.has(method.fullyQualifiedName));
}
