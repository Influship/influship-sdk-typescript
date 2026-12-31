# Changelog

## [0.26.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.25.0...v0.26.0) (2026-12-31)


### Features

* **raw:** support cache_max_age for Instagram profiles ([7c8ef96](https://github.com/Influship/influship-sdk-typescript/commit/7c8ef96785190c45325b772718701743471e06f7))

## [0.25.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.24.2...v0.25.0) (2026-12-30)


### Features

* **raw:** support cache_max_age for TikTok profiles and videos, Instagram posts and YouTube channels ([f374763](https://github.com/Influship/influship-sdk-typescript/commit/f3747631cf22a7728a8fe5cc460e22c41a9d52d5))

## [0.24.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.24.1...v0.24.2) (2026-12-30)


### Bug Fixes

* Disable automatic retries for POST requests, including searches and creator matches. GET retries are unchanged. ([52d9d8e](https://github.com/Influship/influship-sdk-typescript/commit/52d9d8e6b9a586a8482eae0f1b5ebd6273d5c9bc))

## [0.24.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.24.0...v0.24.1) (2026-12-30)


### Bug Fixes

* **raw:** document successful Instagram pages when file URLs are unavailable ([4ca6ae6](https://github.com/Influship/influship-sdk-typescript/commit/4ca6ae692b175d79b5afc82d40c3b1689b847b86))

## [0.24.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.23.0...v0.24.0) (2026-12-30)


### Features

* **raw:** list public Instagram posts with cursor pagination and optional media ([61a6719](https://github.com/Influship/influship-sdk-typescript/commit/61a6719b2d2c572eaa2638e3ae15d7d16ea0f8a3))


### Chores

* bring the 0.23.0 release back into staging ([357a233](https://github.com/Influship/influship-sdk-typescript/commit/357a233d46b440b5d08917e3a33c3a332d3bb125))
* bring the 0.23.0 release back into staging ([29bc4f8](https://github.com/Influship/influship-sdk-typescript/commit/29bc4f88ae58d7d41f5425615d28a63d5d977ee5))

## [0.23.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.22.1...v0.23.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* **api:** support TikTok and YouTube across search, profiles, posts and creator lookups
* **mcp:** metrics the API cannot observe are now typed as nullable, including profile, Instagram, TikTok and YouTube counts. Handle null before using them as numbers.

### Features

* **api:** support TikTok and YouTube across search, profiles, posts and creator lookups ([2a2c0c6](https://github.com/Influship/influship-sdk-typescript/commit/2a2c0c602e8397f1d8fa9790a1b9d593917913e2))
* **instagram:** expose carousel, share, save and coauthor fields on posts ([2a2c0c6](https://github.com/Influship/influship-sdk-typescript/commit/2a2c0c602e8397f1d8fa9790a1b9d593917913e2))
* **youtube:** return caption source details with include_source ([2a2c0c6](https://github.com/Influship/influship-sdk-typescript/commit/2a2c0c602e8397f1d8fa9790a1b9d593917913e2))


### Bug Fixes

* complete Instagram media validation and website-first profile acquisition ([217416e](https://github.com/Influship/influship-sdk-typescript/commit/217416e407080a7406b5570edecf6a680e334279))
* enforce creator and synthesis platform boundaries ([b9622f1](https://github.com/Influship/influship-sdk-typescript/commit/b9622f17aaa89278f2f04c4d97e8fc5edcc1a432))
* keep public profiles when engagement is unknown ([1da8acd](https://github.com/Influship/influship-sdk-typescript/commit/1da8acd46817b64bc5e982c3785d96fc036384d7))
* **match:** stable decisions, honest placeholders, grounded reasons ([e5a2125](https://github.com/Influship/influship-sdk-typescript/commit/e5a212587e5e2d1ef37d142a6b602eed1286cbb8))
* **mcp:** clear vulnerable dependencies and dead VS Code install links ([#7](https://github.com/Influship/influship-sdk-typescript/issues/7)) ([2a2c0c6](https://github.com/Influship/influship-sdk-typescript/commit/2a2c0c602e8397f1d8fa9790a1b9d593917913e2))
* recover complete Instagram website media with bounded retries ([322071d](https://github.com/Influship/influship-sdk-typescript/commit/322071d9558d58344ea49046408da76607942106))
* **scraper:** preserve acquisition integrity and alert contract changes ([220a47c](https://github.com/Influship/influship-sdk-typescript/commit/220a47c798f7f5b6dd3fca5ed31e8fa528d74041))

## [0.22.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.22.0...v0.22.1) (2026-10-05)


### Bug Fixes

* **api:** correct live-route timeouts, ingest quota ordering, and error envelopes ([880b62b](https://github.com/Influship/influship-sdk-typescript/commit/880b62b531d48ece1a564f103d1cc77e85c5e1cf))
* **api:** return only Instagram posts from GET /v1/posts ([d22ebac](https://github.com/Influship/influship-sdk-typescript/commit/d22ebac41a77cf8f1ef3682b27c3c44a2f2b44ed))
* connect developer resources with runnable API examples ([fc0e96e](https://github.com/Influship/influship-sdk-typescript/commit/fc0e96e68c3d49641f797274f482f4ffe1c6000e))
* recover Instagram login rejections through native profiles ([6e8a464](https://github.com/Influship/influship-sdk-typescript/commit/6e8a4646cf84b97bba7ea5fd9cdb2d67c9dbad40))
* respect the configured release automation runner ([#6](https://github.com/Influship/influship-sdk-typescript/issues/6)) ([510540c](https://github.com/Influship/influship-sdk-typescript/commit/510540c9bd3f0f016a30c2bf9f9c9d91bafecae8))
* respect the configured SDK verification runner ([#5](https://github.com/Influship/influship-sdk-typescript/issues/5)) ([aa51502](https://github.com/Influship/influship-sdk-typescript/commit/aa515022fe39549d8ef404313e3609a29c927645))

## [0.22.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.21.1...v0.22.0) (2026-09-09)


### ⚠ BREAKING CHANGES

* **api:** remove unreliable raw Instagram profile fields

### Features

* **api:** remove unreliable raw Instagram profile fields ([0e1783e](https://github.com/Influship/influship-sdk-typescript/commit/0e1783ec05bb25edde693932fbdabd4f102857c1))


### Bug Fixes

* **mcp:** preserve nullable Instagram totals in documentation ([#4](https://github.com/Influship/influship-sdk-typescript/issues/4)) ([4563878](https://github.com/Influship/influship-sdk-typescript/commit/45638788b07aff2a29276b2cdddc4086c30df72b))

## [0.21.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.21.0...v0.21.1) (2026-09-09)


### Bug Fixes

* **mcp:** remove unused URL dependency and avoid release annotation conflicts ([#3](https://github.com/Influship/influship-sdk-typescript/issues/3)) ([6049e82](https://github.com/Influship/influship-sdk-typescript/commit/6049e82b7a070bdce801701e40e21c42cfc6e9a4))

## [0.21.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.20.2...v0.21.0) (2026-09-09)


### Features

* **sdk:** migrate TypeScript and MCP to self-hosted generation ([c5f51f0](https://github.com/Influship/influship-sdk-typescript/commit/c5f51f0ff1cd39e765ba02dc0012040fd9deb93b))


### Bug Fixes

* **mcp:** refresh vulnerable runtime dependencies and audit releases ([#2](https://github.com/Influship/influship-sdk-typescript/issues/2)) ([11fff9f](https://github.com/Influship/influship-sdk-typescript/commit/11fff9f7acf09cf7edb36357e2debf612833b892))


### Chores

* preserve production 0.20.2 release in self-hosted migration ([3684ed2](https://github.com/Influship/influship-sdk-typescript/commit/3684ed25fda464c2b82d9c58ba7dc5c1b5b63a56))

## 0.20.2 (2026-09-08)

Full Changelog: [v0.20.1...v0.20.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.20.1...v0.20.2)

### Documentation

* **api:** clarify 404 error handling in creators lookalike method ([f2f1129](https://github.com/Influship/influship-sdk-typescript/commit/f2f1129744765b75f6507aa4b8f03bf193b9bd5b))
* **mcp:** document code execution modes and the local code runner ([3db5185](https://github.com/Influship/influship-sdk-typescript/commit/3db51858e4c0b8102b5a855d508cd00a7970816e))

## 0.20.1 (2026-08-28)

Full Changelog: [v0.20.0...v0.20.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.20.0...v0.20.1)

### Bug Fixes

* **types:** restrict region parameter to 'US' in tiktok methods ([c52c389](https://github.com/Influship/influship-sdk-typescript/commit/c52c389b87f7d3207a4ff85938a0c9ba5f29aa4b))


### Chores

* **internal:** regenerate SDK with no functional changes ([c25f0db](https://github.com/Influship/influship-sdk-typescript/commit/c25f0db3701b638f42e18df3d1bb0a8e517c04a7))

## 0.20.0 (2026-08-22)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.19.0...v0.20.0)

### Features

* **api:** add content_type, sort_by, upload_date params to youtube.search ([1dd2afe](https://github.com/Influship/influship-sdk-typescript/commit/1dd2afea4a118215dddd5b20e288906bfe1b961b))

## 0.19.0 (2026-08-20)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.18.0...v0.19.0)

### Features

* **api:** add upstream_contract_broken error type to RawScraperError ([d2dbc89](https://github.com/Influship/influship-sdk-typescript/commit/d2dbc8903c7b65b7690d3d77206c54bdee1f8ca0))


### Bug Fixes

* make targeted npm republishing reliable ([#38](https://github.com/Influship/influship-sdk-typescript/issues/38)) ([c38a20f](https://github.com/Influship/influship-sdk-typescript/commit/c38a20f7f0f7de5cae11ef3ce3ce5068c9ead7b4))


### Chores

* **tests:** update region parameter in tiktok test fixtures ([ac8338c](https://github.com/Influship/influship-sdk-typescript/commit/ac8338c5dd3b48f7e87be33c657308976354b8fa))

## 0.18.0 (2026-08-12)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.17.0...v0.18.0)

### Features

* **api:** add tiktok resource with profile/video/transcript/comments endpoints ([861929f](https://github.com/Influship/influship-sdk-typescript/commit/861929f481f6b3c2c6509b183aefecce41acfcb8))

## 0.17.0 (2026-08-12)

Full Changelog: [v0.16.0...v0.17.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.16.0...v0.17.0)

### Features

* **api:** add analysis_fact_count/analysis_updated_at to creators, data_updated_at to profiles ([14ec7b2](https://github.com/Influship/influship-sdk-typescript/commit/14ec7b2f08b64fb112671f3e297f3b5df1b2e078))


### Documentation

* **api:** update evidence field description in search MatchInfo model ([843d926](https://github.com/Influship/influship-sdk-typescript/commit/843d926590a4f2b09a7b5ebda0bfb017a513d02d))

## 0.16.0 (2026-07-22)

Full Changelog: [v0.15.0...v0.16.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.15.0...v0.16.0)

### Features

* **api:** add evidence fields to creators match and search response types ([08d15be](https://github.com/Influship/influship-sdk-typescript/commit/08d15bedd5dd5fe88664e9bf3906191922715636))


### Documentation

* **api:** add upstream recovery note to instagram get_posts ([2b0a758](https://github.com/Influship/influship-sdk-typescript/commit/2b0a758dae561c5b0791dca814cb48653420b31b))
* **api:** update charging policy and post_limit docs in raw.instagram methods ([20a07b0](https://github.com/Influship/influship-sdk-typescript/commit/20a07b019390064ed07f52e446925ec182a96360))

## 0.15.0 (2026-07-18)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.14.0...v0.15.0)

### Features

* **api:** add upstream_unavailable error value to RawScraperError ([ca69e3c](https://github.com/Influship/influship-sdk-typescript/commit/ca69e3c5395dfe1ff75c9ff1e15b41a21180def6))

## 0.14.0 (2026-07-18)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.13.0...v0.14.0)

### Features

* **api:** add location_unverified field to search create/retrieve responses ([b623797](https://github.com/Influship/influship-sdk-typescript/commit/b623797c5f6caee93f91f4846d580fc9cd263451))

## 0.13.0 (2026-07-18)

Full Changelog: [v0.12.2...v0.13.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.12.2...v0.13.0)

### Features

* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([8f04af1](https://github.com/Influship/influship-sdk-typescript/commit/8f04af13cb23055475fcf17eb2e7b84a5e5ce5cd))

## 0.12.2 (2026-07-11)

Full Changelog: [v0.12.1...v0.12.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.12.1...v0.12.2)

### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([dbf05f9](https://github.com/Influship/influship-sdk-typescript/commit/dbf05f90bfd2f3180396825806ef728e8588c17b))


### Documentation

* **api:** clarify top_engagement sorting and pagination cursors in posts.list ([5dec922](https://github.com/Influship/influship-sdk-typescript/commit/5dec9222949c109eec866e72efad8dc9abb03efa))

## 0.12.1 (2026-06-17)

Full Changelog: [v0.12.0...v0.12.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.12.0...v0.12.1)

### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([5c77a7e](https://github.com/Influship/influship-sdk-typescript/commit/5c77a7edf7143904780ab8beeaca3517e19bab16))


### Documentation

* **api:** expand handle parameter description in youtube methods ([6026577](https://github.com/Influship/influship-sdk-typescript/commit/6026577de5e7f2c27618320355c8d59ea2f5ffb8))

## 0.12.0 (2026-06-05)

Full Changelog: [v0.11.0...v0.12.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.11.0...v0.12.0)

### Features

* **api:** add lookup method to creator_emails resource ([663b04a](https://github.com/Influship/influship-sdk-typescript/commit/663b04abc8e1c5698f1967eeea3e4a613812043b))

## 0.11.0 (2026-05-27)

Full Changelog: [v0.10.2...v0.11.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.10.2...v0.11.0)

### Features

* honest cached /v1/posts video URLs + transcript read-through cache + discovery seeding ([bf7388e](https://github.com/Influship/influship-sdk-typescript/commit/bf7388e1a49cc65e03e42e5b0567f12767bce92f))

## 0.10.2 (2026-05-19)

Full Changelog: [v0.10.1...v0.10.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.10.1...v0.10.2)

### Bug Fixes

* **typescript:** upgrade tsc-multi so that it works with Node 26 ([1231833](https://github.com/Influship/influship-sdk-typescript/commit/12318334fcf65ad210e9df8158a4d937b2c4ff2a))


### Chores

* **tests:** remove redundant File import ([21d1514](https://github.com/Influship/influship-sdk-typescript/commit/21d1514dfdd357754c7ce3765a56812b734ad20f))

## 0.10.1 (2026-05-15)

Full Changelog: [v0.10.0...v0.10.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.10.0...v0.10.1)

### Chores

* update SDK settings ([6eb7527](https://github.com/Influship/influship-sdk-typescript/commit/6eb7527e206381ed3797a1873dfb01f1973435b8))

## 0.10.0 (2026-05-15)

Full Changelog: [v0.9.1...v0.10.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.9.1...v0.10.0)

### Features

* Fix Stainless pnpm option placement ([4b11938](https://github.com/Influship/influship-sdk-typescript/commit/4b1193838bf5240a4ba603afe527fdb2fdb905b0))


### Bug Fixes

* use pnpm for SDK publishing ([#22](https://github.com/Influship/influship-sdk-typescript/issues/22)) ([bd3394c](https://github.com/Influship/influship-sdk-typescript/commit/bd3394c9956ffe1f0af5ec569520c06a4fe2d6fc))

## 0.9.1 (2026-05-15)

Full Changelog: [v0.9.0...v0.9.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.9.0...v0.9.1)

### Chores

* **types:** move RawScraperError to shared types ([7d21736](https://github.com/Influship/influship-sdk-typescript/commit/7d21736dadf0f10eab219a5baaa60ee0b7f65040))


### Documentation

* **api:** clarify raw.instagram method descriptions ([06141e9](https://github.com/Influship/influship-sdk-typescript/commit/06141e97b2df6faae2fe0911e6c28b36547d202a))

## 0.9.0 (2026-05-15)

Full Changelog: [v0.8.2...v0.9.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.8.2...v0.9.0)

### Features

* **types:** add InstagramSinglePostResponse/TranscriptResponse/RawScraperError types ([3be8483](https://github.com/Influship/influship-sdk-typescript/commit/3be8483f43a77cb1cee3ee3492acf9740c358b92))

## 0.8.2 (2026-05-15)

Full Changelog: [v0.8.1...v0.8.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.8.1...v0.8.2)

### Bug Fixes

* **types:** remove model and provider fields from instagram transcript responses ([c858b52](https://github.com/Influship/influship-sdk-typescript/commit/c858b52cac5fd2f994ac79403f13633012c4ff1f))

## 0.8.1 (2026-05-15)

Full Changelog: [v0.8.0...v0.8.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.8.0...v0.8.1)

### Bug Fixes

* **api:** remove source field from instagram transcript responses ([841391f](https://github.com/Influship/influship-sdk-typescript/commit/841391f4cf38334f682b242656a26638643c1732))

## 0.8.0 (2026-05-14)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.7.0...v0.8.0)

### Features

* **api:** add getPost/getTranscript methods and fields to instagram ([8d37459](https://github.com/Influship/influship-sdk-typescript/commit/8d3745968dcb902d8eef329fecb378be5bb5c9ce))

## 0.7.0 (2026-05-09)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.6.0...v0.7.0)

### Features

* **api:** add creator_kinds parameter to search.create ([290edb1](https://github.com/Influship/influship-sdk-typescript/commit/290edb1a0e46723b2d2721cc8087f56aa6b343e7))


### Chores

* redact api-key headers in debug logs ([de059df](https://github.com/Influship/influship-sdk-typescript/commit/de059df0223cf692cadf308efdecdd3ecb64f808))


### Documentation

* update http mcp docs ([9b8a494](https://github.com/Influship/influship-sdk-typescript/commit/9b8a4949cf27aec23023a9f2bf4de179d38a2990))

## 0.6.0 (2026-05-05)

Full Changelog: [v0.5.2...v0.6.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.5.2...v0.6.0)

### Features

* **api:** add audience_demographics/brand_alignment/key_facts/vibe to creators retrieve ([1b034f9](https://github.com/Influship/influship-sdk-typescript/commit/1b034f98e412096b7e281fee843248236a2a1d21))

## 0.5.2 (2026-05-04)

Full Changelog: [v0.5.1...v0.5.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.5.1...v0.5.2)

### Bug Fixes

* **types:** make include optional in creators.retrieve ([b3e4e3a](https://github.com/Influship/influship-sdk-typescript/commit/b3e4e3a8eba0434e808fdb38c004e4dfd83d86f2))

## 0.5.1 (2026-05-02)

Full Changelog: [v0.5.0...v0.5.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.5.0...v0.5.1)

### Chores

* **internal:** regenerate SDK with no functional changes ([d40febb](https://github.com/Influship/influship-sdk-typescript/commit/d40febb9697d8250fa1ba876b50aafacf6846534))


### Documentation

* **api:** add MCP tool references to creators/profiles/posts/search methods ([d40f4c3](https://github.com/Influship/influship-sdk-typescript/commit/d40f4c311e489fb35bedfa6e3b52675c01a2a40d))

## 0.5.0 (2026-05-01)

Full Changelog: [v0.4.0...v0.5.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.4.0...v0.5.0)

### Features

* **api:** change publish method for ts target to OIDC ([9e283cf](https://github.com/Influship/influship-sdk-typescript/commit/9e283cfb654435a3154ef2eec9f20c2d42f69f76))


### Chores

* update SDK settings ([bf20071](https://github.com/Influship/influship-sdk-typescript/commit/bf20071c4f86def93709b2cca2c4b16eb5fe0d22))
* update SDK settings ([b26ab07](https://github.com/Influship/influship-sdk-typescript/commit/b26ab079bdd186df4bce4435fe8b56aa20e4d81e))

## 0.4.0 (2026-05-01)

Full Changelog: [v0.3.3...v0.4.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.3.3...v0.4.0)

### Features

* **api:** update instagram profile, youtube channel/transcript response types ([0c4e5c0](https://github.com/Influship/influship-sdk-typescript/commit/0c4e5c0d44f856604a7dce094d31915b4bac6978))
* support setting headers via env ([39aca1e](https://github.com/Influship/influship-sdk-typescript/commit/39aca1e576b0756ff53684977862e886e719b2d3))


### Chores

* avoid formatting file that gets changed during releases ([57cc5f3](https://github.com/Influship/influship-sdk-typescript/commit/57cc5f318d5273567517cf9f8a00d159a7f73569))
* **ci:** escape input path in publish-npm workflow ([1293f91](https://github.com/Influship/influship-sdk-typescript/commit/1293f91c04d9203b6805446c77384368f07080c2))
* **ci:** skip lint on metadata-only changes ([c95e7ab](https://github.com/Influship/influship-sdk-typescript/commit/c95e7ab02921050360e41afc8964bcd97a7dc626))
* **format:** run eslint and prettier separately ([c5cdeab](https://github.com/Influship/influship-sdk-typescript/commit/c5cdeabf3bfb96b6f9bf028b7565d294e8952bcf))
* **internal:** codegen related update ([aceb42c](https://github.com/Influship/influship-sdk-typescript/commit/aceb42cb7ce6d09dd53142b2491a6ab4acad165c))
* **internal:** codegen related update ([417f634](https://github.com/Influship/influship-sdk-typescript/commit/417f634940ebaef527d289a35e53fefdf5fd67d2))
* **internal:** codegen related update ([8b7ce85](https://github.com/Influship/influship-sdk-typescript/commit/8b7ce8573329da8ee67047b40890475245216f7a))
* **internal:** codegen related update ([cb07a1a](https://github.com/Influship/influship-sdk-typescript/commit/cb07a1ac75a9bd424a7eef3f7826c4a4757d8905))
* **internal:** fix MCP docker image builds in yarn projects ([345ed15](https://github.com/Influship/influship-sdk-typescript/commit/345ed151d171c7aecc1dbf89155bb40c288297a4))
* **internal:** fix MCP server import ordering ([20e0bc6](https://github.com/Influship/influship-sdk-typescript/commit/20e0bc6bd2596228f91ae5f49aad3cb46062d07a))
* **internal:** improve local docs search for MCP servers ([06f4d99](https://github.com/Influship/influship-sdk-typescript/commit/06f4d99b016cb4f69e4750c4cac609092a95f070))
* **internal:** improve local docs search for MCP servers ([5be75f7](https://github.com/Influship/influship-sdk-typescript/commit/5be75f798f5b6c1159453fc900fbc99641c1b67b))
* **internal:** more robust bootstrap script ([67549c1](https://github.com/Influship/influship-sdk-typescript/commit/67549c12339128eb287d8ec623b85bdb2af17b1d))
* **internal:** rename MCP server package from influship-mcp to influship-api-mcp ([b965d1e](https://github.com/Influship/influship-sdk-typescript/commit/b965d1ef793b55afb79f1cb35374cee3cfe5ee7d))
* **internal:** show error causes in MCP servers when running in local mode ([2a2a2a4](https://github.com/Influship/influship-sdk-typescript/commit/2a2a2a44af55ad4064187df4780532030ee6b4ad))
* **internal:** support custom-instructions-path flag in MCP servers ([7ea25f0](https://github.com/Influship/influship-sdk-typescript/commit/7ea25f0adfdc9a03bec88dad6ed22f0bacfeed02))
* **internal:** support local docs search in MCP servers ([49c7920](https://github.com/Influship/influship-sdk-typescript/commit/49c792023f321c6579ef4332df2ab70ad98ba6c1))
* **internal:** support type annotations when running MCP in local execution mode ([39c12b6](https://github.com/Influship/influship-sdk-typescript/commit/39c12b6111ab96c5dd31d44c0862c00beb3ddeb1))
* **internal:** use link instead of file in MCP server package.json files ([4a5bc04](https://github.com/Influship/influship-sdk-typescript/commit/4a5bc040286911e206c3bf9440a0d7c79a0269b6))
* **mcp-server:** add support for session id, forward client info ([bc18dde](https://github.com/Influship/influship-sdk-typescript/commit/bc18dde4f45b1a1e54b9d2fa3bd98f6d306454ff))
* **mcp-server:** increase local docs search result count from 5 to 10 ([a6c38ff](https://github.com/Influship/influship-sdk-typescript/commit/a6c38ff04c87e42903f7e5b1e4dbe4d084de7ab1))
* **mcp-server:** log client info ([f33d640](https://github.com/Influship/influship-sdk-typescript/commit/f33d640a9a5edd1678ad4f9680ef82d30e4fe116))
* restructure docs search code ([c61506c](https://github.com/Influship/influship-sdk-typescript/commit/c61506cb2409fe71ebd298e97522d33d1b77f501))
* update SDK settings ([65f0280](https://github.com/Influship/influship-sdk-typescript/commit/65f02802cad2d0ff29d3434442e20dc1af67adf6))
* update SDK settings ([76f614c](https://github.com/Influship/influship-sdk-typescript/commit/76f614c217554062694bd736aa0e51680bd67907))


### Documentation

* update examples ([783a861](https://github.com/Influship/influship-sdk-typescript/commit/783a86153f74c22b46e87e13a8512e2f195e12e3))

## 0.3.3 (2026-03-24)

Full Changelog: [v0.3.2...v0.3.3](https://github.com/Influship/influship-sdk-typescript/compare/v0.3.2...v0.3.3)

### Chores

* **internal:** fix MCP server TS errors that occur with required client options ([9d713ec](https://github.com/Influship/influship-sdk-typescript/commit/9d713ec6d69e3795cf2a37d7d09d6fdbdfaefc2a))
* **internal:** update gitignore ([5042f54](https://github.com/Influship/influship-sdk-typescript/commit/5042f54f5bf70cf593051463bd6c216a332441b8))

## 0.3.2 (2026-03-17)

Full Changelog: [v0.3.1...v0.3.2](https://github.com/Influship/influship-sdk-typescript/compare/v0.3.1...v0.3.2)

### Chores

* **internal:** bump @modelcontextprotocol/sdk, @hono/node-server, and minimatch ([f982b62](https://github.com/Influship/influship-sdk-typescript/commit/f982b629275ba9ce6abd60ae9c9cb59e420755df))
* **internal:** configure MCP Server hosting ([46301f2](https://github.com/Influship/influship-sdk-typescript/commit/46301f201ba7f4b3c4173855c94f1c1aac1b043e))
* **internal:** make generated MCP servers compatible with Cloudflare worker environments ([fa720e6](https://github.com/Influship/influship-sdk-typescript/commit/fa720e63ebd09acf1127187623c4878b5ac94c1a))
* **internal:** support x-stainless-mcp-client-envs header in MCP servers ([e1812ff](https://github.com/Influship/influship-sdk-typescript/commit/e1812ff4868670826e684df0de46f7f791fc7c15))
* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([2f71ccb](https://github.com/Influship/influship-sdk-typescript/commit/2f71ccb14971aa9ae2d09947a17523208e35b204))
* **internal:** tweak CI branches ([4e88652](https://github.com/Influship/influship-sdk-typescript/commit/4e886528b68bcbd8d321b6c12d683b4505f3742f))
* **internal:** update dependencies to address dependabot vulnerabilities ([16eae9a](https://github.com/Influship/influship-sdk-typescript/commit/16eae9a35d3f52ac0859aebac65e31e854856ea0))

## 0.3.1 (2026-03-08)

Full Changelog: [v0.3.0...v0.3.1](https://github.com/Influship/influship-sdk-typescript/compare/v0.3.0...v0.3.1)

### Chores

* update SDK settings ([8ae1e31](https://github.com/Influship/influship-sdk-typescript/commit/8ae1e319214344034e19b3cc79d21f53e2bce1b5))

## 0.3.0 (2026-03-08)

Full Changelog: [v0.2.0...v0.3.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.2.0...v0.3.0)

### Features

* **api:** add pagination to creators lookalike method ([a6d63b7](https://github.com/Influship/influship-sdk-typescript/commit/a6d63b7eeb7474f56bdeeed3a8d4d98e1eeb0833))
* **api:** add search_id/total fields, remove cursor param from search ([2a276d0](https://github.com/Influship/influship-sdk-typescript/commit/2a276d03055bc939516505912d4b37e3f1308c08))
* Fix Stainless pagination and model warnings in SDK config ([98a9e10](https://github.com/Influship/influship-sdk-typescript/commit/98a9e1053b42e5c8ce3b1c1da227c5bc8f17fd31))
* **mcp:** add an option to disable code tool ([a49e2c9](https://github.com/Influship/influship-sdk-typescript/commit/a49e2c9b1bda3d73dd4b163f687a5206d1da783d))


### Bug Fixes

* **client:** preserve URL params already embedded in path ([47c7a8c](https://github.com/Influship/influship-sdk-typescript/commit/47c7a8c32245d52f9e92c1cdfeaf9a8a0d7aec94))
* **mcp:** update prompt ([1cce5e6](https://github.com/Influship/influship-sdk-typescript/commit/1cce5e6caaa1ae512c9348b3fd61263940e598bc))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([a9b3ff7](https://github.com/Influship/influship-sdk-typescript/commit/a9b3ff7f05f6918eb76782a20dacff023822865c))
* **internal:** codegen related update ([a59d8ea](https://github.com/Influship/influship-sdk-typescript/commit/a59d8eab8c50a870eda2b1a4689960185fb1b582))
* **internal:** codegen related update ([198c7c3](https://github.com/Influship/influship-sdk-typescript/commit/198c7c3b741b8cb8fa2a11d7675e5eefe03e201d))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([75a1b54](https://github.com/Influship/influship-sdk-typescript/commit/75a1b54d19e9e9e45aca756f67ab36843286d333))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([c6a3043](https://github.com/Influship/influship-sdk-typescript/commit/c6a304380afa2e0d55b6c9db422c32b0474af626))
* **internal:** make MCP code execution location configurable via a flag ([b29bcf7](https://github.com/Influship/influship-sdk-typescript/commit/b29bcf775bd898322576430c8db485859b910d82))
* **internal:** move stringifyQuery implementation to internal function ([f13b42b](https://github.com/Influship/influship-sdk-typescript/commit/f13b42bdb740ed1bb1a13f2042f633d87c757c7b))
* **internal:** use x-stainless-mcp-client-envs header for MCP remote code tool calls ([b77057e](https://github.com/Influship/influship-sdk-typescript/commit/b77057e7d4371ea74c8638420950efac0ff4a44c))
* **mcp-server:** improve instructions ([48ab5b4](https://github.com/Influship/influship-sdk-typescript/commit/48ab5b423a0f8d23182afefcbab9c2da3addf0d4))
* **mcp-server:** return access instructions for 404 without API key ([8257c18](https://github.com/Influship/influship-sdk-typescript/commit/8257c18800bb3e656fe34dfe4a696cb16a0a211d))


### Documentation

* **api:** correct pricing comment in youtube.getChannel ([2997b86](https://github.com/Influship/influship-sdk-typescript/commit/2997b86c594545a67d6c4836bab2251ad5f00449))
* **api:** update pricing information ([331d003](https://github.com/Influship/influship-sdk-typescript/commit/331d0035f13f16cf65daf4525a3ebdf3f89810fd))

## 0.2.0 (2026-02-24)

Full Changelog: [v0.1.0...v0.2.0](https://github.com/influship/influship-sdk-typescript/compare/v0.1.0...v0.2.0)

### Features

* **api:** add instagram getProfile and youtube channel/transcript/search to raw ([abf8573](https://github.com/influship/influship-sdk-typescript/commit/abf85734a59c59b73c50f1541661bea8ecddc691))


### Bug Fixes

* **docs/contributing:** correct pnpm link command ([c9409a6](https://github.com/influship/influship-sdk-typescript/commit/c9409a628bc918216cbb28d4e43e5cbd540b9274))


### Chores

* **internal:** update repository references from inf-labs to influship ([375ee35](https://github.com/influship/influship-sdk-typescript/commit/375ee355691fcdc79aaa13d1648a73e6709f1634))
* **internal:** upgrade @modelcontextprotocol/sdk and hono ([2ffda1c](https://github.com/influship/influship-sdk-typescript/commit/2ffda1c7c32f8843f5cf03ba1cb97436b9d7b6a7))
* sync repo ([dab28ce](https://github.com/influship/influship-sdk-typescript/commit/dab28ce90d232523e49d57fdc94b6503efad30a4))

## 0.1.0 (2025-10-01)

Full Changelog: [v0.0.1...v0.1.0](https://github.com/Influship/influship-sdk-typescript/compare/v0.0.1...v0.1.0)

### Features

* **api:** Config ([3bc99c9](https://github.com/Influship/influship-sdk-typescript/commit/3bc99c93be1bfa310b4396e372d2d38985d3e937))


### Chores

* configure new SDK language ([322b5bf](https://github.com/Influship/influship-sdk-typescript/commit/322b5bff499f1d6d6e1f88b0311c0e5115bb429e))
* update SDK settings ([10cd49b](https://github.com/Influship/influship-sdk-typescript/commit/10cd49b0c89f1635b3357b1ac98a0e4692d8ec8b))
