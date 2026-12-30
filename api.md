# Shared

Types:

- <code><a href="./src/resources/shared.ts">CreatorBasic</a></code>
- <code><a href="./src/resources/shared.ts">ProfileSummary</a></code>
- <code><a href="./src/resources/shared.ts">RawScraperError</a></code>

# Health

Types:

- <code><a href="./src/resources/health.ts">HealthCheckResponse</a></code>

Methods:

- <code title="get /health">client.health.<a href="./src/resources/health.ts">check</a>() -> HealthCheckResponse</code>

# Creators

Types:

- <code><a href="./src/resources/creators.ts">CreatorRetrieveResponse</a></code>
- <code><a href="./src/resources/creators.ts">CreatorAutocompleteResponse</a></code>
- <code><a href="./src/resources/creators.ts">CreatorLookalikeResponse</a></code>
- <code><a href="./src/resources/creators.ts">CreatorMatchResponse</a></code>

Methods:

- <code title="get /v1/creators/{id}">client.creators.<a href="./src/resources/creators.ts">retrieve</a>(id, { ...params }) -> CreatorRetrieveResponse</code>
- <code title="get /v1/creators/autocomplete">client.creators.<a href="./src/resources/creators.ts">autocomplete</a>({ ...params }) -> CreatorAutocompleteResponse</code>
- <code title="post /v1/creators/lookalike">client.creators.<a href="./src/resources/creators.ts">lookalike</a>({ ...params }) -> CreatorLookalikeResponsesBodyCursor</code>
- <code title="post /v1/creators/match">client.creators.<a href="./src/resources/creators.ts">match</a>({ ...params }) -> CreatorMatchResponse</code>

# Search

Types:

- <code><a href="./src/resources/search.ts">MatchInfo</a></code>
- <code><a href="./src/resources/search.ts">SearchCreateResponse</a></code>
- <code><a href="./src/resources/search.ts">SearchRetrieveResponse</a></code>

Methods:

- <code title="post /v1/search">client.search.<a href="./src/resources/search.ts">create</a>({ ...params }) -> SearchCreateResponse</code>
- <code title="get /v1/search/{id}">client.search.<a href="./src/resources/search.ts">retrieve</a>(id, { ...params }) -> SearchRetrieveResponsesQueryCursor</code>

# Profiles

Types:

- <code><a href="./src/resources/profiles.ts">ProfileActivity</a></code>
- <code><a href="./src/resources/profiles.ts">ProfileGrowth</a></code>
- <code><a href="./src/resources/profiles.ts">ProfileMetrics</a></code>
- <code><a href="./src/resources/profiles.ts">ProfileResponseData</a></code>
- <code><a href="./src/resources/profiles.ts">ProfileGetResponse</a></code>
- <code><a href="./src/resources/profiles.ts">ProfileLookupResponse</a></code>

Methods:

- <code title="get /v1/profiles/{platform}/{username}">client.profiles.<a href="./src/resources/profiles.ts">get</a>(username, { ...params }) -> ProfileGetResponse</code>
- <code title="post /v1/profiles/lookup">client.profiles.<a href="./src/resources/profiles.ts">lookup</a>({ ...params }) -> ProfileLookupResponse</code>

# CreatorEmails

Types:

- <code><a href="./src/resources/creator-emails.ts">CreatorEmailLookupResponse</a></code>

Methods:

- <code title="post /v1/creator-emails/lookup">client.creatorEmails.<a href="./src/resources/creator-emails.ts">lookup</a>({ ...params }) -> CreatorEmailLookupResponse</code>

# Posts

Types:

- <code><a href="./src/resources/posts.ts">PostListResponse</a></code>

Methods:

- <code title="get /v1/posts">client.posts.<a href="./src/resources/posts.ts">list</a>({ ...params }) -> PostListResponsesQueryCursor</code>

# Raw

## Instagram

Types:

- <code><a href="./src/resources/raw/instagram.ts">InstagramSinglePostResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramTranscriptResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramGetPostResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramGetPostsResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramGetProfileResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramGetTranscriptResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramGetTranscriptsResponse</a></code>
- <code><a href="./src/resources/raw/instagram.ts">InstagramListProfilePostsResponse</a></code>

Methods:

- <code title="get /v1/raw/instagram/post/{shortcode}">client.raw.instagram.<a href="./src/resources/raw/instagram.ts">getPost</a>(shortcode, { ...params }) -> InstagramGetPostResponse</code>
- <code title="post /v1/raw/instagram/posts">client.raw.instagram.<a href="./src/resources/raw/instagram.ts">getPosts</a>({ ...params }) -> InstagramGetPostsResponse</code>
- <code title="get /v1/raw/instagram/profile/{username}">client.raw.instagram.<a href="./src/resources/raw/instagram.ts">getProfile</a>(username, { ...params }) -> InstagramGetProfileResponse</code>
- <code title="get /v1/raw/instagram/transcript/{shortcode}">client.raw.instagram.<a href="./src/resources/raw/instagram.ts">getTranscript</a>(shortcode, { ...params }) -> InstagramGetTranscriptResponse</code>
- <code title="post /v1/raw/instagram/transcripts">client.raw.instagram.<a href="./src/resources/raw/instagram.ts">getTranscripts</a>({ ...params }) -> InstagramGetTranscriptsResponse</code>
- <code title="get /v1/raw/instagram/profile/{username}/posts">client.raw.instagram.<a href="./src/resources/raw/instagram.ts">listProfilePosts</a>(username, { ...params }) -> InstagramListProfilePostsResponse</code>

## Youtube

Types:

- <code><a href="./src/resources/raw/youtube.ts">TranscriptSegment</a></code>
- <code><a href="./src/resources/raw/youtube.ts">YoutubeGetChannelResponse</a></code>
- <code><a href="./src/resources/raw/youtube.ts">YoutubeGetChannelTranscriptsResponse</a></code>
- <code><a href="./src/resources/raw/youtube.ts">YoutubeGetTranscriptResponse</a></code>
- <code><a href="./src/resources/raw/youtube.ts">YoutubeGetVideoResponse</a></code>
- <code><a href="./src/resources/raw/youtube.ts">YoutubeSearchResponse</a></code>
- <code><a href="./src/resources/raw/youtube.ts">YoutubeTypeaheadResponse</a></code>

Methods:

- <code title="get /v1/raw/youtube/channel/{handle}">client.raw.youtube.<a href="./src/resources/raw/youtube.ts">getChannel</a>(handle, { ...params }) -> YoutubeGetChannelResponse</code>
- <code title="get /v1/raw/youtube/channel-transcripts/{handle}">client.raw.youtube.<a href="./src/resources/raw/youtube.ts">getChannelTranscripts</a>(handle, { ...params }) -> YoutubeGetChannelTranscriptsResponse</code>
- <code title="get /v1/raw/youtube/transcript/{video_id}">client.raw.youtube.<a href="./src/resources/raw/youtube.ts">getTranscript</a>(videoID, { ...params }) -> YoutubeGetTranscriptResponse</code>
- <code title="get /v1/raw/youtube/video/{video_id}">client.raw.youtube.<a href="./src/resources/raw/youtube.ts">getVideo</a>(videoID) -> YoutubeGetVideoResponse</code>
- <code title="get /v1/raw/youtube/search">client.raw.youtube.<a href="./src/resources/raw/youtube.ts">search</a>({ ...params }) -> YoutubeSearchResponse</code>
- <code title="get /v1/raw/youtube/typeahead">client.raw.youtube.<a href="./src/resources/raw/youtube.ts">typeahead</a>({ ...params }) -> YoutubeTypeaheadResponse</code>

## Tiktok

Types:

- <code><a href="./src/resources/raw/tiktok.ts">BatchFailure</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">Profile</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">Transcript</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TranscriptBatchSuccess</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">Video</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">VideoBatchSuccess</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">VideoResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetMusicResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetProfileResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetVideoResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetVideoCaptionsResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetVideoTranscriptResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetVideoTranscriptsResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokGetVideosResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokListCommentRepliesResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokListHashtagVideosResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokListMusicVideosResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokListProfileVideosResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokListVideoCommentsResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokSearchUsersResponse</a></code>
- <code><a href="./src/resources/raw/tiktok.ts">TiktokSearchVideosResponse</a></code>

Methods:

- <code title="get /v1/raw/tiktok/music">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getMusic</a>({ ...params }) -> TiktokGetMusicResponse</code>
- <code title="get /v1/raw/tiktok/profile/{username}">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getProfile</a>(username, { ...params }) -> TiktokGetProfileResponse</code>
- <code title="get /v1/raw/tiktok/video">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getVideo</a>({ ...params }) -> TiktokGetVideoResponse</code>
- <code title="get /v1/raw/tiktok/video/captions">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getVideoCaptions</a>({ ...params }) -> TiktokGetVideoCaptionsResponse</code>
- <code title="get /v1/raw/tiktok/video/transcript">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getVideoTranscript</a>({ ...params }) -> TiktokGetVideoTranscriptResponse</code>
- <code title="post /v1/raw/tiktok/video/transcripts">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getVideoTranscripts</a>({ ...params }) -> TiktokGetVideoTranscriptsResponse</code>
- <code title="post /v1/raw/tiktok/videos">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">getVideos</a>({ ...params }) -> TiktokGetVideosResponse</code>
- <code title="get /v1/raw/tiktok/video/comment/replies">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">listCommentReplies</a>({ ...params }) -> TiktokListCommentRepliesResponse</code>
- <code title="get /v1/raw/tiktok/hashtag/videos">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">listHashtagVideos</a>({ ...params }) -> TiktokListHashtagVideosResponse</code>
- <code title="get /v1/raw/tiktok/music/videos">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">listMusicVideos</a>({ ...params }) -> TiktokListMusicVideosResponse</code>
- <code title="get /v1/raw/tiktok/profile/{username}/videos">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">listProfileVideos</a>(username, { ...params }) -> TiktokListProfileVideosResponse</code>
- <code title="get /v1/raw/tiktok/video/comments">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">listVideoComments</a>({ ...params }) -> TiktokListVideoCommentsResponse</code>
- <code title="get /v1/raw/tiktok/search/users">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">searchUsers</a>({ ...params }) -> TiktokSearchUsersResponse</code>
- <code title="get /v1/raw/tiktok/search/videos">client.raw.tiktok.<a href="./src/resources/raw/tiktok.ts">searchVideos</a>({ ...params }) -> TiktokSearchVideosResponse</code>
