// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import MiniSearch from 'minisearch';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { getLogger } from './logger';
import { correctInstagramProfileDocs } from './instagram-profile-docs';

type PerLanguageData = {
  method?: string;
  example?: string;
};

type MethodEntry = {
  name: string;
  endpoint: string;
  httpMethod: string;
  summary: string;
  description: string;
  stainlessPath: string;
  qualified: string;
  params?: string[];
  response?: string;
  markdown?: string;
  perLanguage?: Record<string, PerLanguageData>;
};

type ProseChunk = {
  content: string;
  tag: string;
  sectionContext?: string;
  source?: string;
};

type MiniSearchDocument = {
  id: string;
  kind: 'http_method' | 'prose';
  name?: string;
  endpoint?: string;
  summary?: string;
  description?: string;
  qualified?: string;
  stainlessPath?: string;
  content?: string;
  sectionContext?: string;
  _original: Record<string, unknown>;
};

type SearchResult = {
  results: (string | Record<string, unknown>)[];
};

const EMBEDDED_METHODS: MethodEntry[] = [
  {
    name: 'check',
    endpoint: '/health',
    httpMethod: 'get',
    summary: 'Health Check',
    description: 'Check API health status. No authentication required.',
    stainlessPath: '(resource) health > (method) check',
    qualified: 'client.health.check',
    response: '{ ok: boolean; timestamp: string; }',
    markdown:
      "## check\n\n`client.health.check(): { ok: boolean; timestamp: string; }`\n\n**get** `/health`\n\nCheck API health status. No authentication required.\n\n### Returns\n\n- `{ ok: boolean; timestamp: string; }`\n  Health check response\n\n  - `ok: boolean`\n  - `timestamp: string`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.health.check();\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.health.check',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.health.check();\n\nconsole.log(response.ok);",
      },
      http: {
        example: 'curl https://api.influship.com/health \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/v1/creators/{id}',
    httpMethod: 'get',
    summary: 'Get Creator by ID',
    description:
      'Retrieve a creator\'s profile including AI-generated summary, content themes, and optionally their linked social profiles.\n\n**What is a Creator?**\nA creator represents a person or brand. Use `include=profiles` to retrieve their linked Instagram accounts alongside the creator\'s summary and content themes.\n\n**Include options:**\n- `profiles`: Include linked accounts on supported API platforms (currently Instagram) with metrics. Other linked platforms are omitted; the list can be empty.\n\nAlso callable as the `get_creator` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\nA creator awaiting its first successful acquisition returns HTTP 202 with only its ID and `status: "pending"`. Retry after the `Retry-After` interval. Pending responses cost zero credits, including when using account credits. A completed HTTP 200 creator read costs 0.1 credits. Hidden or unavailable creators return 404.\n\n**Pricing**: 0.1 credits per request ($0.001)',
    stainlessPath: '(resource) creators > (method) retrieve',
    qualified: 'client.creators.retrieve',
    params: ['id: string;', "include?: 'profiles'[];"],
    response:
      '{ data: { id: string; ai_summary: string; analysis_fact_count: number; analysis_updated_at: string; audience_demographics: string; avatar_url: string; bio: string; brand_alignment: string[]; content_themes: string[]; key_facts: string[]; name: string; vibe_and_aesthetics: string; profiles?: object[]; }; warning?: string; }',
    markdown:
      "## retrieve\n\n`client.creators.retrieve(id: string, include?: 'profiles'[]): { data: object; warning?: string; }`\n\n**get** `/v1/creators/{id}`\n\nRetrieve a creator's profile including AI-generated summary, content themes, and optionally their linked social profiles.\n\n**What is a Creator?**\nA creator represents a person or brand. Use `include=profiles` to retrieve their linked Instagram accounts alongside the creator's summary and content themes.\n\n**Include options:**\n- `profiles`: Include linked accounts on supported API platforms (currently Instagram) with metrics. Other linked platforms are omitted; the list can be empty.\n\nAlso callable as the `get_creator` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\nA creator awaiting its first successful acquisition returns HTTP 202 with only its ID and `status: \"pending\"`. Retry after the `Retry-After` interval. Pending responses cost zero credits, including when using account credits. A completed HTTP 200 creator read costs 0.1 credits. Hidden or unavailable creators return 404.\n\n**Pricing**: 0.1 credits per request ($0.001)\n\n### Parameters\n\n- `id: string`\n  Creator unique identifier\n\n- `include?: 'profiles'[]`\n  Additional data to include in response\n\n### Returns\n\n- `{ data: { id: string; ai_summary: string; analysis_fact_count: number; analysis_updated_at: string; audience_demographics: string; avatar_url: string; bio: string; brand_alignment: string[]; content_themes: string[]; key_facts: string[]; name: string; vibe_and_aesthetics: string; profiles?: object[]; }; warning?: string; }`\n\n  - `data: { id: string; ai_summary: string; analysis_fact_count: number; analysis_updated_at: string; audience_demographics: string; avatar_url: string; bio: string; brand_alignment: string[]; content_themes: string[]; key_facts: string[]; name: string; vibe_and_aesthetics: string; profiles?: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }[]; }`\n  - `warning?: string`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst creator = await client.creators.retrieve('123e4567-e89b-12d3-a456-426614174000');\n\nconsole.log(creator);\n```",
    perLanguage: {
      typescript: {
        method: 'client.creators.retrieve',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst creator = await client.creators.retrieve('123e4567-e89b-12d3-a456-426614174000');\n\nconsole.log(creator.data);",
      },
      http: {
        example: 'curl https://api.influship.com/v1/creators/$ID \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'autocomplete',
    endpoint: '/v1/creators/autocomplete',
    httpMethod: 'get',
    summary: 'Autocomplete Search',
    description:
      'Find creators by name or username as a user types. Results identify the matching field and value.\n\n**Matching behavior:**\n- Matches against creator name, username, and display name\n- Results include which field matched and the matching value\n- Prefix matching (e.g., "fit" matches "fitness_coach")\n\n**Scope options:**\n- `creator_only`: Return only the creator entity\n- `matched_platforms`: Return only profiles that matched the query\n- `all_platforms`: Return all linked profiles on supported API platforms (currently Instagram; default)\n\nAlso callable as the `autocomplete_creators` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.05 credits per request ($0.0005)',
    stainlessPath: '(resource) creators > (method) autocomplete',
    qualified: 'client.creators.autocomplete',
    params: [
      'q: string;',
      'limit?: number;',
      "platform?: 'instagram';",
      "scope?: 'creator_only' | 'matched_platforms' | 'all_platforms';",
    ],
    response:
      "{ data: { id: string; avatar: string; name: string; platforms: { display_name: string; match_field: string; match_type: 'name' | 'username' | 'display_name'; platform: 'instagram'; username: string; }[]; }[]; }",
    markdown:
      "## autocomplete\n\n`client.creators.autocomplete(q: string, limit?: number, platform?: 'instagram', scope?: 'creator_only' | 'matched_platforms' | 'all_platforms'): { data: object[]; }`\n\n**get** `/v1/creators/autocomplete`\n\nFind creators by name or username as a user types. Results identify the matching field and value.\n\n**Matching behavior:**\n- Matches against creator name, username, and display name\n- Results include which field matched and the matching value\n- Prefix matching (e.g., \"fit\" matches \"fitness_coach\")\n\n**Scope options:**\n- `creator_only`: Return only the creator entity\n- `matched_platforms`: Return only profiles that matched the query\n- `all_platforms`: Return all linked profiles on supported API platforms (currently Instagram; default)\n\nAlso callable as the `autocomplete_creators` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.05 credits per request ($0.0005)\n\n### Parameters\n\n- `q: string`\n  Search query (min 2 characters)\n\n- `limit?: number`\n  Maximum results to return\n\n- `platform?: 'instagram'`\n  Filter by platform\n\n- `scope?: 'creator_only' | 'matched_platforms' | 'all_platforms'`\n  Which platforms to include in results\n\n### Returns\n\n- `{ data: { id: string; avatar: string; name: string; platforms: { display_name: string; match_field: string; match_type: 'name' | 'username' | 'display_name'; platform: 'instagram'; username: string; }[]; }[]; }`\n\n  - `data: { id: string; avatar: string; name: string; platforms: { display_name: string; match_field: string; match_type: 'name' | 'username' | 'display_name'; platform: 'instagram'; username: string; }[]; }[]`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.creators.autocomplete({ q: 'fitness' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.creators.autocomplete',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.creators.autocomplete({ q: 'fitness' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/creators/autocomplete \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'lookalike',
    endpoint: '/v1/creators/lookalike',
    httpMethod: 'post',
    summary: 'Find Similar Creators',
    description:
      'Find creators similar to provided seed creators using AI-powered similarity matching. Analyzes content themes, audience overlap, posting style, and engagement patterns.\n\n**Use cases:**\n- Expand campaigns with creators similar to proven performers\n- Find alternatives when preferred creators are unavailable\n- Discover emerging creators in the same niche\n\n**How it works:**\n1. Provide 1-10 seed creators (by ID or platform/username)\n2. Optionally weight seeds to prioritize certain creators\n3. Get ranked results with similarity scores and shared traits\n\nIf none of the supplied seeds is available for similarity matching, the endpoint returns `404 seed_not_found`. Choose another seed instead of retrying the same request.\n\nAlso callable as the `find_lookalike_creators` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 1.5 credits per creator returned ($0.015)',
    stainlessPath: '(resource) creators > (method) lookalike',
    qualified: 'client.creators.lookalike',
    params: [
      "seeds: { creator_id?: string; platform?: 'instagram'; username?: string; weight?: number; }[];",
      'cursor?: string;',
      'filters?: { engagement_rate?: { max?: number; min?: number; }; followers?: { max?: number; min?: number; }; verified?: boolean; };',
      'limit?: number;',
    ],
    response:
      "{ creator: { id: string; avatar_url: string; bio: string; name: string; }; primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; similarity: { score: number; shared_traits: string[]; }; }",
    markdown:
      "## lookalike\n\n`client.creators.lookalike(seeds: { creator_id?: string; platform?: 'instagram'; username?: string; weight?: number; }[], cursor?: string, filters?: { engagement_rate?: { max?: number; min?: number; }; followers?: { max?: number; min?: number; }; verified?: boolean; }, limit?: number): { creator: creator_basic; primary_profile: profile_summary; similarity: object; }`\n\n**post** `/v1/creators/lookalike`\n\nFind creators similar to provided seed creators using AI-powered similarity matching. Analyzes content themes, audience overlap, posting style, and engagement patterns.\n\n**Use cases:**\n- Expand campaigns with creators similar to proven performers\n- Find alternatives when preferred creators are unavailable\n- Discover emerging creators in the same niche\n\n**How it works:**\n1. Provide 1-10 seed creators (by ID or platform/username)\n2. Optionally weight seeds to prioritize certain creators\n3. Get ranked results with similarity scores and shared traits\n\nIf none of the supplied seeds is available for similarity matching, the endpoint returns `404 seed_not_found`. Choose another seed instead of retrying the same request.\n\nAlso callable as the `find_lookalike_creators` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 1.5 credits per creator returned ($0.015)\n\n### Parameters\n\n- `seeds: { creator_id?: string; platform?: 'instagram'; username?: string; weight?: number; }[]`\n  Seed creators to find similar creators for\n\n- `cursor?: string`\n  Pagination cursor for next page\n\n- `filters?: { engagement_rate?: { max?: number; min?: number; }; followers?: { max?: number; min?: number; }; verified?: boolean; }`\n  Additional filters\n  - `engagement_rate?: { max?: number; min?: number; }`\n    Filter by engagement rate\n  - `followers?: { max?: number; min?: number; }`\n    Filter by follower count\n  - `verified?: boolean`\n    Filter by verified status\n\n- `limit?: number`\n  Maximum results to return\n\n### Returns\n\n- `{ creator: { id: string; avatar_url: string; bio: string; name: string; }; primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; similarity: { score: number; shared_traits: string[]; }; }`\n\n  - `creator: { id: string; avatar_url: string; bio: string; name: string; }`\n  - `primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }`\n  - `similarity: { score: number; shared_traits: string[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\n// Automatically fetches more pages as needed.\nfor await (const creatorLookalikeResponse of client.creators.lookalike({ seeds: [{}] })) {\n  console.log(creatorLookalikeResponse);\n}\n```",
    perLanguage: {
      typescript: {
        method: 'client.creators.lookalike',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\n// Automatically fetches more pages as needed.\nfor await (const creatorLookalikeResponse of client.creators.lookalike({ seeds: [{}] })) {\n  console.log(creatorLookalikeResponse.creator);\n}",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/creators/lookalike \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "seeds": [\n            {\n              "platform": "instagram",\n              "username": "fitness_coach_jane"\n            }\n          ],\n          "filters": {\n            "followers": {\n              "min": 25000\n            }\n          },\n          "limit": 20\n        }\'',
      },
    },
  },
  {
    name: 'match',
    endpoint: '/v1/creators/match',
    httpMethod: 'post',
    summary: 'Score Campaign Fit',
    description:
      'Evaluate how well creators match a specific campaign using AI analysis. Returns a fit score (0-1), decision recommendation (good/neutral/avoid), and evidence-based explanations.\n\n**Use cases:**\n- Vet shortlisted creators before outreach\n- Rank candidates for a specific campaign\n- Get AI-generated talking points for why a creator fits\n\n**How it works:**\n1. Describe your campaign intent and target audience\n2. Provide up to 100 creators to evaluate\n3. Get detailed scores with explanations and evidence\n\nAlso callable as the `match_creators` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 1 credit per creator scored ($0.01)',
    stainlessPath: '(resource) creators > (method) match',
    qualified: 'client.creators.match',
    params: [
      "creators: { creator_id?: string; platform?: 'instagram'; username?: string; }[];",
      'intent: { query: string; context?: string; };',
    ],
    response:
      "{ data: { creator: { id: string; avatar_url: string; name: string; }; input: { creator_id?: string; platform?: 'instagram'; username?: string; }; match: { decision: 'good' | 'neutral' | 'avoid'; reasons: object[]; score: number; analysis_unavailable?: boolean; }; }[]; }",
    markdown:
      "## match\n\n`client.creators.match(creators: { creator_id?: string; platform?: 'instagram'; username?: string; }[], intent: { query: string; context?: string; }): { data: object[]; }`\n\n**post** `/v1/creators/match`\n\nEvaluate how well creators match a specific campaign using AI analysis. Returns a fit score (0-1), decision recommendation (good/neutral/avoid), and evidence-based explanations.\n\n**Use cases:**\n- Vet shortlisted creators before outreach\n- Rank candidates for a specific campaign\n- Get AI-generated talking points for why a creator fits\n\n**How it works:**\n1. Describe your campaign intent and target audience\n2. Provide up to 100 creators to evaluate\n3. Get detailed scores with explanations and evidence\n\nAlso callable as the `match_creators` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 1 credit per creator scored ($0.01)\n\n### Parameters\n\n- `creators: { creator_id?: string; platform?: 'instagram'; username?: string; }[]`\n  Creators to evaluate\n\n- `intent: { query: string; context?: string; }`\n  Campaign intent for creator matching\n  - `query: string`\n    Campaign description\n  - `context?: string`\n    Additional context about the campaign\n\n### Returns\n\n- `{ data: { creator: { id: string; avatar_url: string; name: string; }; input: { creator_id?: string; platform?: 'instagram'; username?: string; }; match: { decision: 'good' | 'neutral' | 'avoid'; reasons: object[]; score: number; analysis_unavailable?: boolean; }; }[]; }`\n\n  - `data: { creator: { id: string; avatar_url: string; name: string; }; input: { creator_id?: string; platform?: 'instagram'; username?: string; }; match: { decision: 'good' | 'neutral' | 'avoid'; reasons: { provenance: 'post_evidence' | 'profile_fact' | 'inferred'; text: string; evidence_quote?: string; fact_id?: string; source_post_id?: string; source_post_url?: string; }[]; score: number; analysis_unavailable?: boolean; }; }[]`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.creators.match({\n  creators: [{}, {}],\n  intent: { query: 'Promote our new plant-based protein powder' },\n});\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.creators.match',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.creators.match({\n  creators: [{}, {}],\n  intent: { query: 'Promote our new plant-based protein powder' },\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/creators/match \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "creators": [\n            {\n              "platform": "instagram",\n              "username": "fitness_coach_jane"\n            },\n            {\n              "creator_id": "123e4567-e89b-12d3-a456-426614174000"\n            }\n          ],\n          "intent": {\n            "query": "Promote our new plant-based protein powder",\n            "context": "Target audience is health-conscious millennials interested in sustainable fitness"\n          }\n        }\'',
      },
    },
  },
  {
    name: 'create',
    endpoint: '/v1/search',
    httpMethod: 'post',
    summary: 'AI-Powered Creator Search',
    description:
      'Find Instagram creators from a natural-language brief. Each result includes ranking, reasons, and available evidence.\n\n**Small trial:** Set `limit: 5` for a maximum API-key/OAuth search cost of 35 credits (\\$0.35). Changing the limit changes the billing cap; omitting it uses 25. Payment-protocol requests follow their separate quote rules.\n\n**Before sending:** Expand optional fields to inspect and change the limit. Playground calls use real credits.\n\nThe POST delivers its visible results together. Use the returned `search_id` to reread saved results for free; inspect [search quality](/concepts/semantic-search#search-quality) before displaying scores.\n\n**Pricing**: 25 credits base + 2 credits per creator returned',
    stainlessPath: '(resource) search > (method) create',
    qualified: 'client.search.create',
    params: [
      'query: string;',
      "creator_kinds?: 'INFLUENCER' | 'THEME_PAGE'[];",
      'filters?: { engagement_rate?: { max?: number; min?: number; }; followers?: { max?: number; min?: number; }; verified?: boolean; };',
      'limit?: number;',
      "platforms?: 'instagram'[];",
    ],
    response:
      "{ data: { creator: object; location_unverified: boolean; match: object; primary_profile: object; relevant_profile: object; }[]; has_more: boolean; next_cursor: string; search_id: string; total: number; quality?: { mode: 'reranked'; reason: null; } | { mode: 'partially_reranked'; reason: string; } | { mode: 'retrieval_fallback'; reason: string; }; }",
    markdown:
      "## create\n\n`client.search.create(query: string, creator_kinds?: 'INFLUENCER' | 'THEME_PAGE'[], filters?: { engagement_rate?: { max?: number; min?: number; }; followers?: { max?: number; min?: number; }; verified?: boolean; }, limit?: number, platforms?: 'instagram'[]): { data: object[]; has_more: boolean; next_cursor: string; search_id: string; total: number; quality?: object | object | object; }`\n\n**post** `/v1/search`\n\nFind Instagram creators from a natural-language brief. Each result includes ranking, reasons, and available evidence.\n\n**Small trial:** Set `limit: 5` for a maximum API-key/OAuth search cost of 35 credits (\\$0.35). Changing the limit changes the billing cap; omitting it uses 25. Payment-protocol requests follow their separate quote rules.\n\n**Before sending:** Expand optional fields to inspect and change the limit. Playground calls use real credits.\n\nThe POST delivers its visible results together. Use the returned `search_id` to reread saved results for free; inspect [search quality](/concepts/semantic-search#search-quality) before displaying scores.\n\n**Pricing**: 25 credits base + 2 credits per creator returned\n\n### Parameters\n\n- `query: string`\n  Natural language search query\n\n- `creator_kinds?: 'INFLUENCER' | 'THEME_PAGE'[]`\n  Restrict results to specific creator kinds (e.g. INFLUENCER vs THEME_PAGE). Omit for no filter.\n\n- `filters?: { engagement_rate?: { max?: number; min?: number; }; followers?: { max?: number; min?: number; }; verified?: boolean; }`\n  Additional filters\n  - `engagement_rate?: { max?: number; min?: number; }`\n    Filter by engagement rate\n  - `followers?: { max?: number; min?: number; }`\n    Filter by follower count\n  - `verified?: boolean`\n    Filter by verified status\n\n- `limit?: number`\n  Maximum results to return. Start with 5 for a small trial; default is 25.\n\n- `platforms?: 'instagram'[]`\n  Filter results to specific platforms\n\n### Returns\n\n- `{ data: { creator: object; location_unverified: boolean; match: object; primary_profile: object; relevant_profile: object; }[]; has_more: boolean; next_cursor: string; search_id: string; total: number; quality?: { mode: 'reranked'; reason: null; } | { mode: 'partially_reranked'; reason: string; } | { mode: 'retrieval_fallback'; reason: string; }; }`\n\n  - `data: { creator: { id: string; avatar_url: string; bio: string; name: string; }; location_unverified: boolean; match: { confidence: number; evidence: { evidence_quote: string; fact_id: string; provenance: 'post_evidence' | 'profile_fact' | 'inferred'; source_post_id: string; text: string; }[]; low_confidence: boolean; reasons: string[]; score: number; ranking_source?: 'reranked' | 'retrieval_fallback'; }; primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; relevant_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; }[]`\n  - `has_more: boolean`\n  - `next_cursor: string`\n  - `search_id: string`\n  - `total: number`\n  - `quality?: { mode: 'reranked'; reason: null; } | { mode: 'partially_reranked'; reason: string; } | { mode: 'retrieval_fallback'; reason: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst search = await client.search.create({ query: 'fitness influencers who post workout videos' });\n\nconsole.log(search);\n```",
    perLanguage: {
      typescript: {
        method: 'client.search.create',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst search = await client.search.create({ query: 'fitness influencers who post workout videos' });\n\nconsole.log(search.search_id);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/search \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "query": "fitness influencers who post workout videos",\n          "creator_kinds": [\n            "INFLUENCER"\n          ],\n          "filters": {\n            "engagement_rate": {\n              "min": 2\n            },\n            "followers": {\n              "max": 500000,\n              "min": 50000\n            },\n            "verified": true\n          },\n          "limit": 5,\n          "platforms": [\n            "instagram"\n          ]\n        }\'',
      },
    },
  },
  {
    name: 'retrieve',
    endpoint: '/v1/search/{id}',
    httpMethod: 'get',
    summary: 'Get Search Results Page',
    description:
      'Paginate through results from a previous search. Use the `search_id` returned by `POST /v1/search` to fetch additional pages.\n\nSearch sessions expire after 1 hour. After expiry, a new search must be run.\n\n**Pricing**: 0 credits (included with initial search)',
    stainlessPath: '(resource) search > (method) retrieve',
    qualified: 'client.search.retrieve',
    params: ['id: string;', 'cursor?: string;', 'limit?: number;'],
    response:
      "{ creator: { id: string; avatar_url: string; bio: string; name: string; }; location_unverified: boolean; match: { confidence: number; evidence: object[]; low_confidence: boolean; reasons: string[]; score: number; ranking_source?: 'reranked' | 'retrieval_fallback'; }; primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; relevant_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; }",
    markdown:
      "## retrieve\n\n`client.search.retrieve(id: string, cursor?: string, limit?: number): { creator: creator_basic; location_unverified: boolean; match: match_info; primary_profile: profile_summary; relevant_profile: profile_summary; }`\n\n**get** `/v1/search/{id}`\n\nPaginate through results from a previous search. Use the `search_id` returned by `POST /v1/search` to fetch additional pages.\n\nSearch sessions expire after 1 hour. After expiry, a new search must be run.\n\n**Pricing**: 0 credits (included with initial search)\n\n### Parameters\n\n- `id: string`\n  Search ID returned from POST /v1/search\n\n- `cursor?: string`\n  Pagination cursor for next page\n\n- `limit?: number`\n  Maximum results to return\n\n### Returns\n\n- `{ creator: { id: string; avatar_url: string; bio: string; name: string; }; location_unverified: boolean; match: { confidence: number; evidence: object[]; low_confidence: boolean; reasons: string[]; score: number; ranking_source?: 'reranked' | 'retrieval_fallback'; }; primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; relevant_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }; }`\n\n  - `creator: { id: string; avatar_url: string; bio: string; name: string; }`\n  - `location_unverified: boolean`\n  - `match: { confidence: number; evidence: { evidence_quote: string; fact_id: string; provenance: 'post_evidence' | 'profile_fact' | 'inferred'; source_post_id: string; text: string; }[]; low_confidence: boolean; reasons: string[]; score: number; ranking_source?: 'reranked' | 'retrieval_fallback'; }`\n  - `primary_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }`\n  - `relevant_profile: { id: string; data_updated_at: string; engagement_rate: number; followers: number; is_verified: boolean; platform: 'instagram'; url: string; username: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\n// Automatically fetches more pages as needed.\nfor await (const searchRetrieveResponse of client.search.retrieve('123e4567-e89b-12d3-a456-426614174000')) {\n  console.log(searchRetrieveResponse);\n}\n```",
    perLanguage: {
      typescript: {
        method: 'client.search.retrieve',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\n// Automatically fetches more pages as needed.\nfor await (const searchRetrieveResponse of client.search.retrieve(\n  '123e4567-e89b-12d3-a456-426614174000',\n)) {\n  console.log(searchRetrieveResponse.creator);\n}",
      },
      http: {
        example: 'curl https://api.influship.com/v1/search/$ID \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get',
    endpoint: '/v1/profiles/{platform}/{username}',
    httpMethod: 'get',
    summary: 'Get Profile by Platform and Username',
    description:
      "Retrieve an Instagram profile's identity, metrics, growth statistics, and activity information.\n\n**Response includes:**\n- Basic info (bio, avatar, verification status)\n- Performance metrics (followers, engagement rate, avg likes/comments)\n- Growth data (30-day follower growth, monthly rate)\n- Activity data (last post date, posting frequency)\n\nAlso callable as the `get_profile` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.1 credits per request ($0.001)",
    stainlessPath: '(resource) profiles > (method) get',
    qualified: 'client.profiles.get',
    params: ['platform: string;', 'username: string;'],
    response:
      "{ data: { id: string; activity: profile_activity; avatar_url: string; bio: string; category: string; creator_id: string; data_updated_at: string; display_name: string; external_url: string; growth: profile_growth; is_business: boolean; is_private: boolean; is_verified: boolean; metrics: profile_metrics; platform: 'instagram'; pronouns: string[]; url: string; username: string; }; warning?: string; }",
    markdown:
      "## get\n\n`client.profiles.get(platform: string, username: string): { data: profile_response_data; warning?: string; }`\n\n**get** `/v1/profiles/{platform}/{username}`\n\nRetrieve an Instagram profile's identity, metrics, growth statistics, and activity information.\n\n**Response includes:**\n- Basic info (bio, avatar, verification status)\n- Performance metrics (followers, engagement rate, avg likes/comments)\n- Growth data (30-day follower growth, monthly rate)\n- Activity data (last post date, posting frequency)\n\nAlso callable as the `get_profile` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.1 credits per request ($0.001)\n\n### Parameters\n\n- `platform: string`\n  Platform name\n\n- `username: string`\n  Username on the platform\n\n### Returns\n\n- `{ data: { id: string; activity: profile_activity; avatar_url: string; bio: string; category: string; creator_id: string; data_updated_at: string; display_name: string; external_url: string; growth: profile_growth; is_business: boolean; is_private: boolean; is_verified: boolean; metrics: profile_metrics; platform: 'instagram'; pronouns: string[]; url: string; username: string; }; warning?: string; }`\n\n  - `data: { id: string; activity: { last_post_at: string; }; avatar_url: string; bio: string; category: string; creator_id: string; data_updated_at: string; display_name: string; external_url: string; growth: { followers_30d_pct: number; }; is_business: boolean; is_private: boolean; is_verified: boolean; metrics: { avg_comments_recent: number; avg_likes_recent: number; avg_views_recent: number; engagement_rate: number; followers: number; following: number; posts: number; posts_last_30d: number; posts_per_week: number; }; platform: 'instagram'; pronouns: string[]; url: string; username: string; }`\n  - `warning?: string`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst profile = await client.profiles.get('fitness_coach_jane', { platform: 'instagram' });\n\nconsole.log(profile);\n```",
    perLanguage: {
      typescript: {
        method: 'client.profiles.get',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst profile = await client.profiles.get('fitness_coach_jane', { platform: 'instagram' });\n\nconsole.log(profile.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/profiles/$PLATFORM/$USERNAME \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'lookup',
    endpoint: '/v1/profiles/lookup',
    httpMethod: 'post',
    summary: 'Batch Lookup Profiles',
    description:
      "Look up multiple profiles in a single request. Efficiently retrieve data for up to 100 profiles at once.\n\n**Response includes:**\n- `data`: Array of resolved profiles\n- `not_found`: Array of profiles that weren't found. Use [on-demand ingestion](/guides/ingest-creators-on-demand) to add a public Instagram handle\n\nAlso callable as the `lookup_profiles` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.1 credits per profile ($0.001)",
    stainlessPath: '(resource) profiles > (method) lookup',
    qualified: 'client.profiles.lookup',
    params: ["profiles: { platform: 'instagram'; username: string; }[];"],
    response:
      "{ data: { id: string; activity: profile_activity; avatar_url: string; bio: string; category: string; creator_id: string; data_updated_at: string; display_name: string; external_url: string; growth: profile_growth; is_business: boolean; is_private: boolean; is_verified: boolean; metrics: profile_metrics; platform: 'instagram'; pronouns: string[]; url: string; username: string; }[]; not_found: { platform: 'instagram'; username: string; }[]; }",
    markdown:
      "## lookup\n\n`client.profiles.lookup(profiles: { platform: 'instagram'; username: string; }[]): { data: profile_response_data[]; not_found: object[]; }`\n\n**post** `/v1/profiles/lookup`\n\nLook up multiple profiles in a single request. Efficiently retrieve data for up to 100 profiles at once.\n\n**Response includes:**\n- `data`: Array of resolved profiles\n- `not_found`: Array of profiles that weren't found. Use [on-demand ingestion](/guides/ingest-creators-on-demand) to add a public Instagram handle\n\nAlso callable as the `lookup_profiles` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.1 credits per profile ($0.001)\n\n### Parameters\n\n- `profiles: { platform: 'instagram'; username: string; }[]`\n  Profiles to lookup\n\n### Returns\n\n- `{ data: { id: string; activity: profile_activity; avatar_url: string; bio: string; category: string; creator_id: string; data_updated_at: string; display_name: string; external_url: string; growth: profile_growth; is_business: boolean; is_private: boolean; is_verified: boolean; metrics: profile_metrics; platform: 'instagram'; pronouns: string[]; url: string; username: string; }[]; not_found: { platform: 'instagram'; username: string; }[]; }`\n\n  - `data: { id: string; activity: { last_post_at: string; }; avatar_url: string; bio: string; category: string; creator_id: string; data_updated_at: string; display_name: string; external_url: string; growth: { followers_30d_pct: number; }; is_business: boolean; is_private: boolean; is_verified: boolean; metrics: { avg_comments_recent: number; avg_likes_recent: number; avg_views_recent: number; engagement_rate: number; followers: number; following: number; posts: number; posts_last_30d: number; posts_per_week: number; }; platform: 'instagram'; pronouns: string[]; url: string; username: string; }[]`\n  - `not_found: { platform: 'instagram'; username: string; }[]`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.profiles.lookup({ profiles: [{ platform: 'instagram', username: 'fitness_coach_jane' }, { platform: 'instagram', username: 'wellness_guru' }, { platform: 'instagram', username: 'healthy_eating_tips' }] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.profiles.lookup',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.profiles.lookup({\n  profiles: [\n    { platform: 'instagram', username: 'fitness_coach_jane' },\n    { platform: 'instagram', username: 'wellness_guru' },\n    { platform: 'instagram', username: 'healthy_eating_tips' },\n  ],\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/profiles/lookup \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "profiles": [\n            {\n              "platform": "instagram",\n              "username": "fitness_coach_jane"\n            },\n            {\n              "platform": "instagram",\n              "username": "wellness_guru"\n            },\n            {\n              "platform": "instagram",\n              "username": "healthy_eating_tips"\n            }\n          ]\n        }\'',
      },
    },
  },
  {
    name: 'lookup',
    endpoint: '/v1/creator-emails/lookup',
    httpMethod: 'post',
    summary: 'Lookup Creator Emails',
    description:
      'Look up known email addresses for creators by creator ID or social username.\n\n**Billing behavior:**\n- Charged only for unique resolved creators with at least one returned email\n- Empty and unresolved results are not billable\n- Returns validation status so unvalidated emails are explicit\n\n**Pricing**: 5 credits per creator with at least one returned email ($0.05)',
    stainlessPath: '(resource) creatorEmails > (method) lookup',
    qualified: 'client.creatorEmails.lookup',
    params: ["creators: { creator_id: string; } | { platform: 'instagram'; username: string; }[];"],
    response:
      '{ data: { billing: { billable_results: number; credits_charged: number; }; results: { creator_id: string; emails: object[]; input: object | object; resolved: boolean; }[]; }; }',
    markdown:
      "## lookup\n\n`client.creatorEmails.lookup(creators: { creator_id: string; } | { platform: 'instagram'; username: string; }[]): { data: object; }`\n\n**post** `/v1/creator-emails/lookup`\n\nLook up known email addresses for creators by creator ID or social username.\n\n**Billing behavior:**\n- Charged only for unique resolved creators with at least one returned email\n- Empty and unresolved results are not billable\n- Returns validation status so unvalidated emails are explicit\n\n**Pricing**: 5 credits per creator with at least one returned email ($0.05)\n\n### Parameters\n\n- `creators: { creator_id: string; } | { platform: 'instagram'; username: string; }[]`\n  Creator lookups to resolve. Response rows preserve this input order.\n\n### Returns\n\n- `{ data: { billing: { billable_results: number; credits_charged: number; }; results: { creator_id: string; emails: object[]; input: object | object; resolved: boolean; }[]; }; }`\n  Creator email lookup response\n\n  - `data: { billing: { billable_results: number; credits_charged: number; }; results: { creator_id: string; emails: { confidence: number; email: string; first_seen_at: string; is_primary: boolean; last_seen_at: string; status: 'unvalidated' | 'valid' | 'risky' | 'creator_verified'; validated_at: string; }[]; input: { creator_id: string; } | { platform: 'instagram'; username: string; }; resolved: boolean; }[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.creatorEmails.lookup({ creators: [{ creator_id: '123e4567-e89b-12d3-a456-426614174000' }] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.creatorEmails.lookup',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.creatorEmails.lookup({\n  creators: [{ creator_id: '123e4567-e89b-12d3-a456-426614174000' }],\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/creator-emails/lookup \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "creators": [\n            {\n              "creator_id": "123e4567-e89b-12d3-a456-426614174000"\n            }\n          ]\n        }\'',
      },
    },
  },
  {
    name: 'list',
    endpoint: '/v1/posts',
    httpMethod: 'get',
    summary: 'Get Posts',
    description:
      "Retrieve Instagram posts for a creator or profile with engagement metrics and media data. Only Instagram posts are returned.\n\n**Query options:**\n- By creator: Use `creator_id` to get posts across all of their Instagram profiles. Creators without an Instagram profile return an empty page\n- By profile: Use `platform` + `username` for a specific profile's posts. Usernames are matched case-insensitively\n\n**Sort options:**\n- `recent`: Most recent posts first (default)\n- `top_engagement`: Highest view-based engagement rate first, calculated as (likes + comments) / views. Posts without measurable views sort last\n- `most_likes`: Most likes first\n- `most_views`: Most views first (video content)\n- `most_comments`: Most comments first\n\nPagination uses an opaque keyset cursor. Pass `next_cursor` back with the same `sort` value; cursors cannot be reused across sort orders.\n\nIf the service temporarily cannot read posts, it can return `503` with `service_unavailable`. Honor `Retry-After` when present and retry the same query and cursor with bounded backoff. Retrying a settled pay-per-request call requires another payment.\n\nAlso callable as the `get_posts` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.05 credits per post returned ($0.0005)",
    stainlessPath: '(resource) posts > (method) list',
    qualified: 'client.posts.list',
    params: [
      'creator_id?: string;',
      'cursor?: string;',
      'limit?: number;',
      "platform?: 'instagram';",
      "sort?: 'recent' | 'top_engagement' | 'most_likes' | 'most_views' | 'most_comments';",
      'username?: string;',
    ],
    response:
      "{ id: string; caption: string; hashtags: string[]; location: { name: string; }; media: { carousel_items: { index: number; is_video: boolean; thumbnail_url: string; }[]; duration_seconds: number; thumbnail_url: string; url: string; }; mentions: string[]; metrics: { comments: number; engagement_rate: number; likes: number; shares: number; views: number; }; platform: 'instagram'; platform_id: string; posted_at: string; profile_id: string; type: 'image' | 'video' | 'carousel' | 'reel' | 'story'; url: string; coauthor_usernames?: string[]; }",
    markdown:
      "## list\n\n`client.posts.list(creator_id?: string, cursor?: string, limit?: number, platform?: 'instagram', sort?: 'recent' | 'top_engagement' | 'most_likes' | 'most_views' | 'most_comments', username?: string): { id: string; caption: string; hashtags: string[]; location: object; media: object; mentions: string[]; metrics: object; platform: 'instagram'; platform_id: string; posted_at: string; profile_id: string; type: 'image' | 'video' | 'carousel' | 'reel' | 'story'; url: string; coauthor_usernames?: string[]; }`\n\n**get** `/v1/posts`\n\nRetrieve Instagram posts for a creator or profile with engagement metrics and media data. Only Instagram posts are returned.\n\n**Query options:**\n- By creator: Use `creator_id` to get posts across all of their Instagram profiles. Creators without an Instagram profile return an empty page\n- By profile: Use `platform` + `username` for a specific profile's posts. Usernames are matched case-insensitively\n\n**Sort options:**\n- `recent`: Most recent posts first (default)\n- `top_engagement`: Highest view-based engagement rate first, calculated as (likes + comments) / views. Posts without measurable views sort last\n- `most_likes`: Most likes first\n- `most_views`: Most views first (video content)\n- `most_comments`: Most comments first\n\nPagination uses an opaque keyset cursor. Pass `next_cursor` back with the same `sort` value; cursors cannot be reused across sort orders.\n\nIf the service temporarily cannot read posts, it can return `503` with `service_unavailable`. Honor `Retry-After` when present and retry the same query and cursor with bounded backoff. Retrying a settled pay-per-request call requires another payment.\n\nAlso callable as the `get_posts` MCP tool — see [the MCP server guide](/guides/mcp-server) for setup.\n\n**Pricing**: 0.05 credits per post returned ($0.0005)\n\n### Parameters\n\n- `creator_id?: string`\n  Creator ID (use this OR platform+username)\n\n- `cursor?: string`\n  Opaque keyset cursor from next_cursor. A cursor is bound to the sort order that produced it; using it with another sort returns 400.\n\n- `limit?: number`\n  Maximum posts to return\n\n- `platform?: 'instagram'`\n  Platform (required with username)\n\n- `sort?: 'recent' | 'top_engagement' | 'most_likes' | 'most_views' | 'most_comments'`\n  Sort order\n\n- `username?: string`\n  Username (required with platform)\n\n### Returns\n\n- `{ id: string; caption: string; hashtags: string[]; location: { name: string; }; media: { carousel_items: { index: number; is_video: boolean; thumbnail_url: string; }[]; duration_seconds: number; thumbnail_url: string; url: string; }; mentions: string[]; metrics: { comments: number; engagement_rate: number; likes: number; shares: number; views: number; }; platform: 'instagram'; platform_id: string; posted_at: string; profile_id: string; type: 'image' | 'video' | 'carousel' | 'reel' | 'story'; url: string; coauthor_usernames?: string[]; }`\n  Full post details\n\n  - `id: string`\n  - `caption: string`\n  - `hashtags: string[]`\n  - `location: { name: string; }`\n  - `media: { carousel_items: { index: number; is_video: boolean; thumbnail_url: string; }[]; duration_seconds: number; thumbnail_url: string; url: string; }`\n  - `mentions: string[]`\n  - `metrics: { comments: number; engagement_rate: number; likes: number; shares: number; views: number; }`\n  - `platform: 'instagram'`\n  - `platform_id: string`\n  - `posted_at: string`\n  - `profile_id: string`\n  - `type: 'image' | 'video' | 'carousel' | 'reel' | 'story'`\n  - `url: string`\n  - `coauthor_usernames?: string[]`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\n// Automatically fetches more pages as needed.\nfor await (const postListResponse of client.posts.list()) {\n  console.log(postListResponse);\n}\n```",
    perLanguage: {
      typescript: {
        method: 'client.posts.list',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\n// Automatically fetches more pages as needed.\nfor await (const postListResponse of client.posts.list()) {\n  console.log(postListResponse.id);\n}",
      },
      http: {
        example: 'curl https://api.influship.com/v1/posts \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_profile',
    endpoint: '/v1/raw/instagram/profile/{username}',
    httpMethod: 'get',
    summary: 'Get Live Instagram Profile',
    description:
      "Retrieve Instagram profile details, follower counts, bio, and recent activity.\n\n**Use this endpoint to:**\n- Research a known Instagram account\n- Retrieve profile metrics and recent posts\n- Review a profile before a campaign\n\nFor creator summaries and campaign research, use [profile lookup](/api-reference/profiles/get-profile-by-platform-and-username). See [data freshness](/guides/data-freshness) to choose the data you need.\n\nIf a complete requested profile cannot be recovered within the request deadline, this endpoint returns `503` with `service_unavailable`. Preserve any cached profile and retry with bounded backoff; an unavailable source response is not evidence of an empty or inactive profile.\n\nA changed or invalid source response returns `502 upstream_contract_broken`. Do not automatically retry this response. Neither an ambiguous empty response nor a query execution error confirms that an account was deleted.\n\nA private account returns `403 forbidden` with `error.details.upstream_error: profile_private`. Do not automatically retry this response; it is not charged.\n\nThe profile response returns an empty `posts[]` array unless `include_posts=true`. When posts are included, `post_limit` accepts 1-50 and defaults to 12. The array contains the recent posts available in Instagram's source response, up to that limit. Video posts include a fresh `video_url`.\n\nAvailable recent posts include photos, carousels, and videos. An unavailable total profile media count is returned as `media_count: null`; an unavailable video view count is omitted. Preserve previously known metrics rather than substituting zero. `posts.length` counts this response, not the profile total.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\nIncomplete required identity, engagement, or selected media produces an acquisition error. Missing optional bio links, pronouns, captions, tags, location, or music do not invalidate usable profile content. Treat missing optional metadata as unknown rather than proof of its absence.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)",
    stainlessPath: '(resource) raw.instagram > (method) get_profile',
    qualified: 'client.raw.instagram.getProfile',
    params: ['username: string;', 'include_posts?: boolean;', 'post_limit?: number;'],
    response:
      '{ data: { bio_links: object[]; biography: string; category_name: string; engagement_rate: number; external_url: string; follower_count: number; following_count: number; full_name: string; is_private: boolean; is_verified: boolean; media_count: number; posts: object[]; profile_pic_url: string; pronouns: string[]; related_profiles: object[]; scraped_at: string; user_id: string; username: string; profile_pic_url_hd?: string; }; }',
    markdown:
      "## get_profile\n\n`client.raw.instagram.getProfile(username: string, include_posts?: boolean, post_limit?: number): { data: object; }`\n\n**get** `/v1/raw/instagram/profile/{username}`\n\nRetrieve Instagram profile details, follower counts, bio, and recent activity.\n\n**Use this endpoint to:**\n- Research a known Instagram account\n- Retrieve profile metrics and recent posts\n- Review a profile before a campaign\n\nFor creator summaries and campaign research, use [profile lookup](/api-reference/profiles/get-profile-by-platform-and-username). See [data freshness](/guides/data-freshness) to choose the data you need.\n\nIf a complete requested profile cannot be recovered within the request deadline, this endpoint returns `503` with `service_unavailable`. Preserve any cached profile and retry with bounded backoff; an unavailable source response is not evidence of an empty or inactive profile.\n\nA changed or invalid source response returns `502 upstream_contract_broken`. Do not automatically retry this response. Neither an ambiguous empty response nor a query execution error confirms that an account was deleted.\n\nA private account returns `403 forbidden` with `error.details.upstream_error: profile_private`. Do not automatically retry this response; it is not charged.\n\nThe profile response returns an empty `posts[]` array unless `include_posts=true`. When posts are included, `post_limit` accepts 1-50 and defaults to 12. The array contains the recent posts available in Instagram's source response, up to that limit. Video posts include a fresh `video_url`.\n\nAvailable recent posts include photos, carousels, and videos. An unavailable total profile media count is returned as `media_count: null`; an unavailable video view count is omitted. Preserve previously known metrics rather than substituting zero. `posts.length` counts this response, not the profile total.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\nIncomplete required identity, engagement, or selected media produces an acquisition error. Missing optional bio links, pronouns, captions, tags, location, or music do not invalidate usable profile content. Treat missing optional metadata as unknown rather than proof of its absence.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)\n\n### Parameters\n\n- `username: string`\n  Username on the platform\n\n- `include_posts?: boolean`\n  Include recent posts in response\n\n- `post_limit?: number`\n  Number of posts to include\n\n### Returns\n\n- `{ data: { bio_links: { title: string; url: string; link_type?: string; }[]; biography: string; category_name: string; engagement_rate: number; external_url: string; follower_count: number; following_count: number; full_name: string; is_private: boolean; is_verified: boolean; media_count: number; posts: { id: string; caption: string; comment_count: number; display_url: string; is_video: boolean; like_count: number; post_type: 'image' | 'video' | 'carousel'; shortcode: string; taken_at: number; accessibility_caption?: string; carousel_items?: object[]; carousel_manifest?: object[]; carousel_media_count?: number; coauthor_usernames?: string[]; display_resources?: object[]; engagement_visibility?: object; is_paid_partnership?: boolean; is_pinned?: boolean; location?: object; music_attribution?: object; owner_id?: string; owner_username?: string; product_mentions?: object[]; save_count?: number; share_count?: number; sponsor_usernames?: string[]; tagged_usernames?: string[]; thumbnail_url?: string; video_url?: string; video_versions?: object[]; view_count?: number; }[]; profile_pic_url: string; pronouns: string[]; related_profiles: { full_name: string; is_private: boolean; is_verified: boolean; profile_pic_url: string; username: string; }[]; scraped_at: string; user_id: string; username: string; profile_pic_url_hd?: string; }; }`\n\n  - `data: { bio_links: { title: string; url: string; link_type?: string; }[]; biography: string; category_name: string; engagement_rate: number; external_url: string; follower_count: number; following_count: number; full_name: string; is_private: boolean; is_verified: boolean; media_count: number; posts: { id: string; caption: string; comment_count: number; display_url: string; is_video: boolean; like_count: number; post_type: 'image' | 'video' | 'carousel'; shortcode: string; taken_at: number; accessibility_caption?: string; carousel_items?: { display_url: string; index: number; is_video: boolean; platform_media_id?: string; thumbnail_url?: string; video_url?: string; }[]; carousel_manifest?: { index: number; is_video: boolean; platform_media_id?: string; }[]; carousel_media_count?: number; coauthor_usernames?: string[]; display_resources?: { config_height: number; config_width: number; src: string; }[]; engagement_visibility?: { comments_disabled?: boolean; like_and_view_counts_disabled?: boolean; viewer_can_reshare?: boolean; }; is_paid_partnership?: boolean; is_pinned?: boolean; location?: { id?: string; address_json?: object; has_public_page?: boolean; lat?: number; lng?: number; name?: string; slug?: string; }; music_attribution?: { artist_name?: string; audio_id?: string; should_mute_audio?: boolean; song_name?: string; uses_original_audio?: boolean; }; owner_id?: string; owner_username?: string; product_mentions?: { merchant_username?: string; product_id?: string; product_name?: string; }[]; save_count?: number; share_count?: number; sponsor_usernames?: string[]; tagged_usernames?: string[]; thumbnail_url?: string; video_url?: string; video_versions?: { url: string; id?: string; height?: number; type?: number; width?: number; }[]; view_count?: number; }[]; profile_pic_url: string; pronouns: string[]; related_profiles: { full_name: string; is_private: boolean; is_verified: boolean; profile_pic_url: string; username: string; }[]; scraped_at: string; user_id: string; username: string; profile_pic_url_hd?: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.instagram.getProfile('fitness_coach_jane');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.instagram.getProfile',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.instagram.getProfile('fitness_coach_jane');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/instagram/profile/$USERNAME \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_post',
    endpoint: '/v1/raw/instagram/post/{shortcode}',
    httpMethod: 'get',
    summary: 'Get Live Instagram Post',
    description:
      'Fetch fresh Instagram post-page data by shortcode. This raw endpoint includes rich post-page fields like coauthors, tagged users, paid partnership metadata, product mentions, music attribution, location, display resources, and video versions.\n\nUnavailable optional captions, tags, location, music, or display variants are omitted or returned as null without invalidating usable media. Missing optional metadata does not establish that a post has no tags, location, music, or paid partnership. Required identity, engagement counts, timestamps, and media remain validated.\n\nPost-page fields are returned when available. An omitted `view_count` means the video view count is unavailable; preserve previously known metrics rather than substituting zero. Cached post-list responses expose their documented subset of fields.\n\nReturns fresh `video_url` (single best stream) and `video_versions[]` (multi-bitrate). These are signed Instagram CDN URLs valid for ~24h — download promptly. For carousels with embedded videos, see `carousel_items[].video_url`.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)',
    stainlessPath: '(resource) raw.instagram > (method) get_post',
    qualified: 'client.raw.instagram.getPost',
    params: ['shortcode: string;'],
    response: '{ data: { post: object; scraped_at: string; }; }',
    markdown:
      "## get_post\n\n`client.raw.instagram.getPost(shortcode: string): { data: instagram_single_post_response; }`\n\n**get** `/v1/raw/instagram/post/{shortcode}`\n\nFetch fresh Instagram post-page data by shortcode. This raw endpoint includes rich post-page fields like coauthors, tagged users, paid partnership metadata, product mentions, music attribution, location, display resources, and video versions.\n\nUnavailable optional captions, tags, location, music, or display variants are omitted or returned as null without invalidating usable media. Missing optional metadata does not establish that a post has no tags, location, music, or paid partnership. Required identity, engagement counts, timestamps, and media remain validated.\n\nPost-page fields are returned when available. An omitted `view_count` means the video view count is unavailable; preserve previously known metrics rather than substituting zero. Cached post-list responses expose their documented subset of fields.\n\nReturns fresh `video_url` (single best stream) and `video_versions[]` (multi-bitrate). These are signed Instagram CDN URLs valid for ~24h — download promptly. For carousels with embedded videos, see `carousel_items[].video_url`.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)\n\n### Parameters\n\n- `shortcode: string`\n  Instagram post shortcode from a /p/, /reel/, or /tv/ URL\n\n### Returns\n\n- `{ data: { post: object; scraped_at: string; }; }`\n  A validated Instagram post with available media and observed engagement. Unavailable or gated media returns a temporary failure rather than an empty post or proof of deletion. Hidden or unavailable video views are omitted.\n\n  - `data: { post: { id: string; caption: string; comment_count: number; display_url: string; is_video: boolean; like_count: number; post_type: 'image' | 'video' | 'carousel'; shortcode: string; taken_at: number; accessibility_caption?: string; carousel_items?: { display_url: string; index: number; is_video: boolean; platform_media_id?: string; thumbnail_url?: string; video_url?: string; }[]; carousel_manifest?: { index: number; is_video: boolean; platform_media_id?: string; }[]; carousel_media_count?: number; coauthor_usernames?: string[]; display_resources?: { config_height: number; config_width: number; src: string; }[]; engagement_visibility?: { comments_disabled?: boolean; like_and_view_counts_disabled?: boolean; viewer_can_reshare?: boolean; }; is_paid_partnership?: boolean; is_pinned?: boolean; location?: { id?: string; address_json?: object; has_public_page?: boolean; lat?: number; lng?: number; name?: string; slug?: string; }; music_attribution?: { artist_name?: string; audio_id?: string; should_mute_audio?: boolean; song_name?: string; uses_original_audio?: boolean; }; owner_id?: string; owner_username?: string; product_mentions?: { merchant_username?: string; product_id?: string; product_name?: string; }[]; save_count?: number; share_count?: number; sponsor_usernames?: string[]; tagged_usernames?: string[]; thumbnail_url?: string; video_url?: string; video_versions?: { url: string; id?: string; height?: number; type?: number; width?: number; }[]; view_count?: number; }; scraped_at: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.instagram.getPost('C0ABC123xyz');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.instagram.getPost',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.instagram.getPost('C0ABC123xyz');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/instagram/post/$SHORTCODE \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_posts',
    endpoint: '/v1/raw/instagram/posts',
    httpMethod: 'post',
    summary: 'Get Live Instagram Posts',
    description:
      'Fetch fresh Instagram post-page data for a bounded list of shortcodes. This returns one item per requested shortcode with per-item success or error details. Transient upstream recovery is handled automatically within the request deadline.\n\n**Note:** Batch post lookup is capped at 20 shortcodes per request. API-key and OAuth calls are charged only for successful items; x402 and MPP use the advertised request price.\n\nReturns fresh `video_url` and `video_versions[]` per post (signed IG CDN URLs, ~24h validity).\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)',
    stainlessPath: '(resource) raw.instagram > (method) get_posts',
    qualified: 'client.raw.instagram.getPosts',
    params: ['shortcodes: string[];'],
    response:
      '{ data: { failed: number; items: { data: instagram_single_post_response; shortcode: string; success: true; } | { error: raw_scraper_error; shortcode: string; status: number; success: false; }[]; requested: number; scraped_at: string; succeeded: number; }; }',
    markdown:
      "## get_posts\n\n`client.raw.instagram.getPosts(shortcodes: string[]): { data: object; }`\n\n**post** `/v1/raw/instagram/posts`\n\nFetch fresh Instagram post-page data for a bounded list of shortcodes. This returns one item per requested shortcode with per-item success or error details. Transient upstream recovery is handled automatically within the request deadline.\n\n**Note:** Batch post lookup is capped at 20 shortcodes per request. API-key and OAuth calls are charged only for successful items; x402 and MPP use the advertised request price.\n\nReturns fresh `video_url` and `video_versions[]` per post (signed IG CDN URLs, ~24h validity).\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)\n\n### Parameters\n\n- `shortcodes: string[]`\n  Instagram post shortcodes from /p/, /reel/, or /tv/ URLs\n\n### Returns\n\n- `{ data: { failed: number; items: { data: instagram_single_post_response; shortcode: string; success: true; } | { error: raw_scraper_error; shortcode: string; status: number; success: false; }[]; requested: number; scraped_at: string; succeeded: number; }; }`\n\n  - `data: { failed: number; items: { data: { post: object; scraped_at: string; }; shortcode: string; success: true; } | { error: { error: string; message: string; retry_after?: number; username?: string; }; shortcode: string; status: number; success: false; }[]; requested: number; scraped_at: string; succeeded: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.instagram.getPosts({ shortcodes: ['C0ABC123xyz', 'D1DEF456uvw'] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.instagram.getPosts',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.instagram.getPosts({\n  shortcodes: ['C0ABC123xyz', 'D1DEF456uvw'],\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/instagram/posts \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "shortcodes": [\n            "C0ABC123xyz",\n            "D1DEF456uvw"\n          ]\n        }\'',
      },
    },
  },
  {
    name: 'get_transcript',
    endpoint: '/v1/raw/instagram/transcript/{shortcode}',
    httpMethod: 'get',
    summary: 'Get Instagram Post Transcript',
    description:
      'Transcribe an Instagram video post by shortcode and return the raw post-page data used for transcription.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)',
    stainlessPath: '(resource) raw.instagram > (method) get_transcript',
    qualified: 'client.raw.instagram.getTranscript',
    params: ['shortcode: string;', 'language?: string;'],
    response:
      '{ data: { full_text: string; language: string; scraped_at: string; shortcode: string; transcript: string; word_count: number; duration_seconds?: number; post?: object; }; }',
    markdown:
      "## get_transcript\n\n`client.raw.instagram.getTranscript(shortcode: string, language?: string): { data: instagram_transcript_response; }`\n\n**get** `/v1/raw/instagram/transcript/{shortcode}`\n\nTranscribe an Instagram video post by shortcode and return the raw post-page data used for transcription.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)\n\n### Parameters\n\n- `shortcode: string`\n  Instagram post shortcode from a /p/, /reel/, or /tv/ URL\n\n- `language?: string`\n  Optional language code for transcription. Omit to auto-detect.\n\n### Returns\n\n- `{ data: { full_text: string; language: string; scraped_at: string; shortcode: string; transcript: string; word_count: number; duration_seconds?: number; post?: object; }; }`\n\n  - `data: { full_text: string; language: string; scraped_at: string; shortcode: string; transcript: string; word_count: number; duration_seconds?: number; post?: { id: string; caption: string; comment_count: number; display_url: string; is_video: boolean; like_count: number; post_type: 'image' | 'video' | 'carousel'; shortcode: string; taken_at: number; accessibility_caption?: string; carousel_items?: { display_url: string; index: number; is_video: boolean; platform_media_id?: string; thumbnail_url?: string; video_url?: string; }[]; carousel_manifest?: { index: number; is_video: boolean; platform_media_id?: string; }[]; carousel_media_count?: number; coauthor_usernames?: string[]; display_resources?: { config_height: number; config_width: number; src: string; }[]; engagement_visibility?: { comments_disabled?: boolean; like_and_view_counts_disabled?: boolean; viewer_can_reshare?: boolean; }; is_paid_partnership?: boolean; is_pinned?: boolean; location?: { id?: string; address_json?: object; has_public_page?: boolean; lat?: number; lng?: number; name?: string; slug?: string; }; music_attribution?: { artist_name?: string; audio_id?: string; should_mute_audio?: boolean; song_name?: string; uses_original_audio?: boolean; }; owner_id?: string; owner_username?: string; product_mentions?: { merchant_username?: string; product_id?: string; product_name?: string; }[]; save_count?: number; share_count?: number; sponsor_usernames?: string[]; tagged_usernames?: string[]; thumbnail_url?: string; video_url?: string; video_versions?: { url: string; id?: string; height?: number; type?: number; width?: number; }[]; view_count?: number; }; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.instagram.getTranscript('C0ABC123xyz');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.instagram.getTranscript',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.instagram.getTranscript('C0ABC123xyz');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/instagram/transcript/$SHORTCODE \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_transcripts',
    endpoint: '/v1/raw/instagram/transcripts',
    httpMethod: 'post',
    summary: 'Get Instagram Post Transcripts',
    description:
      'Transcribe a bounded list of Instagram video posts by shortcode and return one item per requested shortcode with per-item success or error details. Successful items include the raw post-page data used for transcription.\n\n**Note:** Batch transcription is capped at 10 shortcodes per request. API-key and OAuth calls are charged only for successful items; x402 and MPP use the advertised request price.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)',
    stainlessPath: '(resource) raw.instagram > (method) get_transcripts',
    qualified: 'client.raw.instagram.getTranscripts',
    params: ['shortcodes: string[];', 'language?: string;'],
    response:
      '{ data: { failed: number; items: { data: instagram_transcript_response; shortcode: string; success: true; } | { error: raw_scraper_error; shortcode: string; status: number; success: false; }[]; requested: number; scraped_at: string; succeeded: number; }; }',
    markdown:
      "## get_transcripts\n\n`client.raw.instagram.getTranscripts(shortcodes: string[], language?: string): { data: object; }`\n\n**post** `/v1/raw/instagram/transcripts`\n\nTranscribe a bounded list of Instagram video posts by shortcode and return one item per requested shortcode with per-item success or error details. Successful items include the raw post-page data used for transcription.\n\n**Note:** Batch transcription is capped at 10 shortcodes per request. API-key and OAuth calls are charged only for successful items; x402 and MPP use the advertised request price.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#instagram-live-data)\n\n### Parameters\n\n- `shortcodes: string[]`\n  Instagram video post shortcodes from /p/, /reel/, or /tv/ URLs\n\n- `language?: string`\n  Optional language code for transcription. Omit to auto-detect.\n\n### Returns\n\n- `{ data: { failed: number; items: { data: instagram_transcript_response; shortcode: string; success: true; } | { error: raw_scraper_error; shortcode: string; status: number; success: false; }[]; requested: number; scraped_at: string; succeeded: number; }; }`\n\n  - `data: { failed: number; items: { data: { full_text: string; language: string; scraped_at: string; shortcode: string; transcript: string; word_count: number; duration_seconds?: number; post?: object; }; shortcode: string; success: true; } | { error: { error: string; message: string; retry_after?: number; username?: string; }; shortcode: string; status: number; success: false; }[]; requested: number; scraped_at: string; succeeded: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.instagram.getTranscripts({ shortcodes: ['C0ABC123xyz', 'D1DEF456uvw'] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.instagram.getTranscripts',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.instagram.getTranscripts({\n  shortcodes: ['C0ABC123xyz', 'D1DEF456uvw'],\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/instagram/transcripts \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "shortcodes": [\n            "C0ABC123xyz",\n            "D1DEF456uvw"\n          ],\n          "language": "en"\n        }\'',
      },
    },
  },
  {
    name: 'get_channel',
    endpoint: '/v1/raw/youtube/channel/{handle}',
    httpMethod: 'get',
    summary: 'Get Live YouTube Channel',
    description:
      'Fetch fresh YouTube channel data including subscriber count, video count, and total views.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)',
    stainlessPath: '(resource) raw.youtube > (method) get_channel',
    qualified: 'client.raw.youtube.getChannel',
    params: ['handle: string;', 'include_videos?: boolean;', 'video_limit?: number;'],
    response:
      '{ data: { avatar_url: string; banner_url: string; channel_id: string; country: string; description: string; handle: string; keywords: string[]; name: string; scraped_at: string; subscribers: number; subscribers_text: string; videos: { duration_seconds: number; duration_text: string; published_text: string; thumbnail_url: string; title: string; url: string; video_id: string; view_count: number; view_count_text: string; }[]; videos_count: number; views_total: number; }; }',
    markdown:
      "## get_channel\n\n`client.raw.youtube.getChannel(handle: string, include_videos?: boolean, video_limit?: number): { data: object; }`\n\n**get** `/v1/raw/youtube/channel/{handle}`\n\nFetch fresh YouTube channel data including subscriber count, video count, and total views.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)\n\n### Parameters\n\n- `handle: string`\n  YouTube channel handle or channel ID. Accepts a bare handle, an @handle, a UC-prefixed channel ID, or the corresponding full channel URL.\n\n- `include_videos?: boolean`\n  Include recent videos in response\n\n- `video_limit?: number`\n  Number of videos to include\n\n### Returns\n\n- `{ data: { avatar_url: string; banner_url: string; channel_id: string; country: string; description: string; handle: string; keywords: string[]; name: string; scraped_at: string; subscribers: number; subscribers_text: string; videos: { duration_seconds: number; duration_text: string; published_text: string; thumbnail_url: string; title: string; url: string; video_id: string; view_count: number; view_count_text: string; }[]; videos_count: number; views_total: number; }; }`\n\n  - `data: { avatar_url: string; banner_url: string; channel_id: string; country: string; description: string; handle: string; keywords: string[]; name: string; scraped_at: string; subscribers: number; subscribers_text: string; videos: { duration_seconds: number; duration_text: string; published_text: string; thumbnail_url: string; title: string; url: string; video_id: string; view_count: number; view_count_text: string; }[]; videos_count: number; views_total: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.youtube.getChannel('@techreviews');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.youtube.getChannel',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.youtube.getChannel('@techreviews');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/youtube/channel/$HANDLE \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_transcript',
    endpoint: '/v1/raw/youtube/transcript/{video_id}',
    httpMethod: 'get',
    summary: 'Get YouTube Video Transcript',
    description:
      'Fetch YouTube video transcript/captions. Returns timestamped segments and full text. Useful for content analysis.\n\n**Supported sources:**\n- Manual captions (highest quality)\n- Auto-generated captions\n- Multiple language tracks\n\n**Caption availability:** A `403 scraping_failed` response with `error.details.upstream_error: content_unavailable` means YouTube did not make the video available to this request; it does not confirm deletion. Do not automatically repeat that request. A scheduled video whose captions are not ready returns `503 service_unavailable` with `error.details.upstream_error: content_not_ready` and `Retry-After: 300`. Wait for that interval and keep later attempts bounded. Missing captions and private or removed videos return `404`.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)',
    stainlessPath: '(resource) raw.youtube > (method) get_transcript',
    qualified: 'client.raw.youtube.getTranscript',
    params: ['video_id: string;', 'language?: string;'],
    response:
      "{ data: { available_languages: { code: string; is_auto: boolean; name: string; }[]; full_text: string; language: string; scraped_at: string; source: 'manual' | 'auto_generated'; title: string; transcript: object[]; url: string; video_id: string; word_count: number; }; }",
    markdown:
      "## get_transcript\n\n`client.raw.youtube.getTranscript(video_id: string, language?: string): { data: object; }`\n\n**get** `/v1/raw/youtube/transcript/{video_id}`\n\nFetch YouTube video transcript/captions. Returns timestamped segments and full text. Useful for content analysis.\n\n**Supported sources:**\n- Manual captions (highest quality)\n- Auto-generated captions\n- Multiple language tracks\n\n**Caption availability:** A `403 scraping_failed` response with `error.details.upstream_error: content_unavailable` means YouTube did not make the video available to this request; it does not confirm deletion. Do not automatically repeat that request. A scheduled video whose captions are not ready returns `503 service_unavailable` with `error.details.upstream_error: content_not_ready` and `Retry-After: 300`. Wait for that interval and keep later attempts bounded. Missing captions and private or removed videos return `404`.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)\n\n### Parameters\n\n- `video_id: string`\n  YouTube video ID\n\n- `language?: string`\n  Caption language code, such as `en` or `pt-BR`, or `auto` for the best English track\n\n### Returns\n\n- `{ data: { available_languages: { code: string; is_auto: boolean; name: string; }[]; full_text: string; language: string; scraped_at: string; source: 'manual' | 'auto_generated'; title: string; transcript: object[]; url: string; video_id: string; word_count: number; }; }`\n\n  - `data: { available_languages: { code: string; is_auto: boolean; name: string; }[]; full_text: string; language: string; scraped_at: string; source: 'manual' | 'auto_generated'; title: string; transcript: { duration: number; start: number; text: string; }[]; url: string; video_id: string; word_count: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.youtube.getTranscript('dQw4w9WgXcQ');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.youtube.getTranscript',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.youtube.getTranscript('dQw4w9WgXcQ');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/youtube/transcript/$VIDEO_ID \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_channel_transcripts',
    endpoint: '/v1/raw/youtube/channel-transcripts/{handle}',
    httpMethod: 'get',
    summary: 'Get YouTube Channel Transcripts',
    description:
      "Fetch transcripts for multiple videos from a YouTube channel. Videos can be sorted by popularity, newest, or oldest before selection.\n\n**Features:**\n- Fetches up to 20 video transcripts per request\n- Sort by popular (most views), newest, or oldest\n- Partial success — individual video failures don't block the response\n- Optional timestamped segments for each transcript\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)",
    stainlessPath: '(resource) raw.youtube > (method) get_channel_transcripts',
    qualified: 'client.raw.youtube.getChannelTranscripts',
    params: [
      'handle: string;',
      'include_segments?: boolean;',
      'language?: string;',
      "sort_by?: 'popular' | 'newest' | 'oldest';",
      'video_limit?: number;',
    ],
    response:
      "{ data: { channel_id: string; channel_name: string; handle: string; items: { error: string; full_text: string; language: string; published_text: string; source: 'manual' | 'auto_generated'; title: string; transcript: transcript_segment[]; url: string; video_id: string; view_count: number; word_count: number; }[]; scraped_at: string; transcripts_failed: number; transcripts_fetched: number; videos_found: number; }; }",
    markdown:
      "## get_channel_transcripts\n\n`client.raw.youtube.getChannelTranscripts(handle: string, include_segments?: boolean, language?: string, sort_by?: 'popular' | 'newest' | 'oldest', video_limit?: number): { data: object; }`\n\n**get** `/v1/raw/youtube/channel-transcripts/{handle}`\n\nFetch transcripts for multiple videos from a YouTube channel. Videos can be sorted by popularity, newest, or oldest before selection.\n\n**Features:**\n- Fetches up to 20 video transcripts per request\n- Sort by popular (most views), newest, or oldest\n- Partial success — individual video failures don't block the response\n- Optional timestamped segments for each transcript\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)\n\n### Parameters\n\n- `handle: string`\n  YouTube channel handle or channel ID. Accepts a bare handle, an @handle, a UC-prefixed channel ID, or the corresponding full channel URL.\n\n- `include_segments?: boolean`\n  Include timestamped transcript segments in response\n\n- `language?: string`\n  Caption language code for transcripts, such as `en` or `pt-BR`\n\n- `sort_by?: 'popular' | 'newest' | 'oldest'`\n  How to sort channel videos before selecting\n\n- `video_limit?: number`\n  Number of videos to fetch transcripts for (max 20)\n\n### Returns\n\n- `{ data: { channel_id: string; channel_name: string; handle: string; items: { error: string; full_text: string; language: string; published_text: string; source: 'manual' | 'auto_generated'; title: string; transcript: transcript_segment[]; url: string; video_id: string; view_count: number; word_count: number; }[]; scraped_at: string; transcripts_failed: number; transcripts_fetched: number; videos_found: number; }; }`\n\n  - `data: { channel_id: string; channel_name: string; handle: string; items: { error: string; full_text: string; language: string; published_text: string; source: 'manual' | 'auto_generated'; title: string; transcript: { duration: number; start: number; text: string; }[]; url: string; video_id: string; view_count: number; word_count: number; }[]; scraped_at: string; transcripts_failed: number; transcripts_fetched: number; videos_found: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.youtube.getChannelTranscripts('@techreviews');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.youtube.getChannelTranscripts',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.youtube.getChannelTranscripts('@techreviews');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/youtube/channel-transcripts/$HANDLE \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'search',
    endpoint: '/v1/raw/youtube/search',
    httpMethod: 'get',
    summary: 'Search YouTube',
    description:
      'Search YouTube videos and channels.\n\nEach request fetches one page. Pass `next_cursor` back as `cursor` to fetch and bill the next page.\n\nOnly a successful response with `next_cursor: null` marks completion. Invalid result pages return `502 upstream_contract_broken`. Preserve collected results on failure. Stop automatic retries for `502 upstream_contract_broken`; use bounded backoff with the same cursor for temporary `503` pagination failures.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)',
    stainlessPath: '(resource) raw.youtube > (method) search',
    qualified: 'client.raw.youtube.search',
    params: [
      'q: string;',
      "content_type?: 'all' | 'videos';",
      'country_code?: string;',
      'cursor?: string;',
      "duration?: 'any' | 'short' | 'medium' | 'long';",
      'language_code?: string;',
      'limit?: number;',
      "sort_by?: 'relevance' | 'popular';",
      "upload_date?: 'any' | 'last_hour' | 'today' | 'this_week' | 'this_month' | 'this_year';",
    ],
    response:
      "{ data: { estimated_results: number; next_cursor: string; query: string; results: { channel_handle: string; channel_id: string; channel_name: string; channel_verified: boolean; description: string; duration_seconds: number; duration_text: string; published_at: string; published_text: string; thumbnail_url: string; title: string; type: 'video'; url: string; video_id: string; view_count: number; view_count_text: string; } | { channel_handle: string; channel_id: string; channel_name: string; channel_verified: boolean; description: string; subscriber_count: number; thumbnail_url: string; type: 'channel'; url: string; video_count: number; }[]; scraped_at: string; }; }",
    markdown:
      "## search\n\n`client.raw.youtube.search(q: string, content_type?: 'all' | 'videos', country_code?: string, cursor?: string, duration?: 'any' | 'short' | 'medium' | 'long', language_code?: string, limit?: number, sort_by?: 'relevance' | 'popular', upload_date?: 'any' | 'last_hour' | 'today' | 'this_week' | 'this_month' | 'this_year'): { data: object; }`\n\n**get** `/v1/raw/youtube/search`\n\nSearch YouTube videos and channels.\n\nEach request fetches one page. Pass `next_cursor` back as `cursor` to fetch and bill the next page.\n\nOnly a successful response with `next_cursor: null` marks completion. Invalid result pages return `502 upstream_contract_broken`. Preserve collected results on failure. Stop automatic retries for `502 upstream_contract_broken`; use bounded backoff with the same cursor for temporary `503` pagination failures.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)\n\n### Parameters\n\n- `q: string`\n  Search query\n\n- `content_type?: 'all' | 'videos'`\n  Return all result types or only videos\n\n- `country_code?: string`\n  Country code for localized results (ISO 3166-1 alpha-2)\n\n- `cursor?: string`\n  Opaque cursor from next_cursor. Pass unchanged with the original query and filters. Invalid or expired cursors return 400; temporary pagination unavailability returns 503.\n\n- `duration?: 'any' | 'short' | 'medium' | 'long'`\n  Filter videos by YouTube duration band\n\n- `language_code?: string`\n  Language code for results\n\n- `limit?: number`\n  Maximum number of results to return\n\n- `sort_by?: 'relevance' | 'popular'`\n  Order results by relevance or view popularity\n\n- `upload_date?: 'any' | 'last_hour' | 'today' | 'this_week' | 'this_month' | 'this_year'`\n  Only return results uploaded within the selected window\n\n### Returns\n\n- `{ data: { estimated_results: number; next_cursor: string; query: string; results: { channel_handle: string; channel_id: string; channel_name: string; channel_verified: boolean; description: string; duration_seconds: number; duration_text: string; published_at: string; published_text: string; thumbnail_url: string; title: string; type: 'video'; url: string; video_id: string; view_count: number; view_count_text: string; } | { channel_handle: string; channel_id: string; channel_name: string; channel_verified: boolean; description: string; subscriber_count: number; thumbnail_url: string; type: 'channel'; url: string; video_count: number; }[]; scraped_at: string; }; }`\n\n  - `data: { estimated_results: number; next_cursor: string; query: string; results: { channel_handle: string; channel_id: string; channel_name: string; channel_verified: boolean; description: string; duration_seconds: number; duration_text: string; published_at: string; published_text: string; thumbnail_url: string; title: string; type: 'video'; url: string; video_id: string; view_count: number; view_count_text: string; } | { channel_handle: string; channel_id: string; channel_name: string; channel_verified: boolean; description: string; subscriber_count: number; thumbnail_url: string; type: 'channel'; url: string; video_count: number; }[]; scraped_at: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.youtube.search({ q: 'fitness workout' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.youtube.search',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.youtube.search({ q: 'fitness workout' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/youtube/search \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_video',
    endpoint: '/v1/raw/youtube/video/{video_id}',
    httpMethod: 'get',
    summary: 'Get YouTube Video Details',
    description:
      'Fetch fresh video metadata including description, exact publish timestamp when available, views, likes, comments, tags, categories, and channel identity.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)',
    stainlessPath: '(resource) raw.youtube > (method) get_video',
    qualified: 'client.raw.youtube.getVideo',
    params: ['video_id: string;'],
    response:
      '{ data: { availability: string; categories: string[]; channel_handle: string; channel_id: string; channel_name: string; comment_count: number; description: string; duration_seconds: number; like_count: number; live_status: string; published_at: string; published_date: string; scraped_at: string; tags: string[]; thumbnail_url: string; title: string; url: string; video_id: string; view_count: number; }; }',
    markdown:
      "## get_video\n\n`client.raw.youtube.getVideo(video_id: string): { data: object; }`\n\n**get** `/v1/raw/youtube/video/{video_id}`\n\nFetch fresh video metadata including description, exact publish timestamp when available, views, likes, comments, tags, categories, and channel identity.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)\n\n### Parameters\n\n- `video_id: string`\n  YouTube video ID\n\n### Returns\n\n- `{ data: { availability: string; categories: string[]; channel_handle: string; channel_id: string; channel_name: string; comment_count: number; description: string; duration_seconds: number; like_count: number; live_status: string; published_at: string; published_date: string; scraped_at: string; tags: string[]; thumbnail_url: string; title: string; url: string; video_id: string; view_count: number; }; }`\n\n  - `data: { availability: string; categories: string[]; channel_handle: string; channel_id: string; channel_name: string; comment_count: number; description: string; duration_seconds: number; like_count: number; live_status: string; published_at: string; published_date: string; scraped_at: string; tags: string[]; thumbnail_url: string; title: string; url: string; video_id: string; view_count: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.youtube.getVideo('dQw4w9WgXcQ');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.youtube.getVideo',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.youtube.getVideo('dQw4w9WgXcQ');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/youtube/video/$VIDEO_ID \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'typeahead',
    endpoint: '/v1/raw/youtube/typeahead',
    httpMethod: 'get',
    summary: 'Get YouTube Search Suggestions',
    description:
      'Get localized YouTube search suggestions for a partial query.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)',
    stainlessPath: '(resource) raw.youtube > (method) typeahead',
    qualified: 'client.raw.youtube.typeahead',
    params: ['q: string;', 'country_code?: string;', 'language_code?: string;'],
    response: '{ data: { query: string; scraped_at: string; suggestions: string[]; }; }',
    markdown:
      "## typeahead\n\n`client.raw.youtube.typeahead(q: string, country_code?: string, language_code?: string): { data: object; }`\n\n**get** `/v1/raw/youtube/typeahead`\n\nGet localized YouTube search suggestions for a partial query.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#youtube-live-data)\n\n### Parameters\n\n- `q: string`\n  Partial search query\n\n- `country_code?: string`\n\n- `language_code?: string`\n\n### Returns\n\n- `{ data: { query: string; scraped_at: string; suggestions: string[]; }; }`\n\n  - `data: { query: string; scraped_at: string; suggestions: string[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.youtube.typeahead({ q: 'x' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.youtube.typeahead',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.youtube.typeahead({ q: 'x' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/youtube/typeahead \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_profile',
    endpoint: '/v1/raw/tiktok/profile/{username}',
    httpMethod: 'get',
    summary: 'Get Live TikTok Profile',
    description:
      'Fetch a normalized TikTok profile with current identity, biography, verification, and audience metrics.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_profile',
    qualified: 'client.raw.tiktok.getProfile',
    params: ['username: string;'],
    response:
      '{ data: { avatar_url: string; biography: string; display_name: string; external_url: string; follower_count: number; following_count: number; is_business: boolean; is_private: boolean; is_verified: boolean; like_count: number; profile_url: string; scraped_at: string; user_id: string; username: string; video_count: number; }; }',
    markdown:
      "## get_profile\n\n`client.raw.tiktok.getProfile(username: string): { data: profile; }`\n\n**get** `/v1/raw/tiktok/profile/{username}`\n\nFetch a normalized TikTok profile with current identity, biography, verification, and audience metrics.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `username: string`\n  TikTok username, with or without a leading @\n\n### Returns\n\n- `{ data: { avatar_url: string; biography: string; display_name: string; external_url: string; follower_count: number; following_count: number; is_business: boolean; is_private: boolean; is_verified: boolean; like_count: number; profile_url: string; scraped_at: string; user_id: string; username: string; video_count: number; }; }`\n\n  - `data: { avatar_url: string; biography: string; display_name: string; external_url: string; follower_count: number; following_count: number; is_business: boolean; is_private: boolean; is_verified: boolean; like_count: number; profile_url: string; scraped_at: string; user_id: string; username: string; video_count: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getProfile('creator');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getProfile',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getProfile('creator');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/profile/$USERNAME \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'list_profile_videos',
    endpoint: '/v1/raw/tiktok/profile/{username}/videos',
    httpMethod: 'get',
    summary: 'List Live TikTok Profile Videos',
    description:
      'Fetch one cursor-paginated page of normalized TikTok videos. Signed media URLs are temporary and should be downloaded promptly.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) list_profile_videos',
    qualified: 'client.raw.tiktok.listProfileVideos',
    params: ['username: string;', 'cursor?: string;', "region?: 'US';", "sort_by?: 'latest' | 'popular';"],
    response:
      '{ data: { has_more: boolean; next_cursor: string; scraped_at: string; username: string; videos: object[]; }; }',
    markdown:
      "## list_profile_videos\n\n`client.raw.tiktok.listProfileVideos(username: string, cursor?: string, region?: 'US', sort_by?: 'latest' | 'popular'): { data: object; }`\n\n**get** `/v1/raw/tiktok/profile/{username}/videos`\n\nFetch one cursor-paginated page of normalized TikTok videos. Signed media URLs are temporary and should be downloaded promptly.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `username: string`\n  TikTok username, with or without a leading @\n\n- `cursor?: string`\n  Opaque cursor from the previous response\n\n- `region?: 'US'`\n  TikTok resolution region (US only)\n\n- `sort_by?: 'latest' | 'popular'`\n  Video ordering\n\n### Returns\n\n- `{ data: { has_more: boolean; next_cursor: string; scraped_at: string; username: string; videos: object[]; }; }`\n\n  - `data: { has_more: boolean; next_cursor: string; scraped_at: string; username: string; videos: { author: { avatar_url: string; display_name: string; is_verified: boolean; user_id: string; username: string; }; comment_count: number; created_at: string; description: string; duration_seconds: number; has_watermark: boolean; hashtags: string[]; images: string[]; is_pinned: boolean; like_count: number; media_type: 'video' | 'slideshow'; music: { author: string; duration_seconds: number; music_id: string; title: string; }; save_count: number; share_count: number; thumbnail_url: string; url: string; video_id: string; video_url: string; view_count: number; }[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.listProfileVideos('creator');\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.listProfileVideos',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.listProfileVideos('creator');\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/profile/$USERNAME/videos \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_video',
    endpoint: '/v1/raw/tiktok/video',
    httpMethod: 'get',
    summary: 'Get Live TikTok Video',
    description:
      'Fetch normalized details and current engagement metrics for a TikTok video URL. Malformed URL inputs return HTTP 400; correct the input before retrying. Signed media URLs are temporary and should be downloaded promptly.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_video',
    qualified: 'client.raw.tiktok.getVideo',
    params: ['url: string;', "region?: 'US';"],
    response: '{ data: { scraped_at: string; video: video; }; }',
    markdown:
      "## get_video\n\n`client.raw.tiktok.getVideo(url: string, region?: 'US'): { data: video_response; }`\n\n**get** `/v1/raw/tiktok/video`\n\nFetch normalized details and current engagement metrics for a TikTok video URL. Malformed URL inputs return HTTP 400; correct the input before retrying. Signed media URLs are temporary and should be downloaded promptly.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `url: string`\n  HTTPS TikTok video or share URL\n\n- `region?: 'US'`\n  TikTok resolution region (US only)\n\n### Returns\n\n- `{ data: { scraped_at: string; video: video; }; }`\n\n  - `data: { scraped_at: string; video: { author: object; comment_count: number; created_at: string; description: string; duration_seconds: number; has_watermark: boolean; hashtags: string[]; images: string[]; is_pinned: boolean; like_count: number; media_type: 'video' | 'slideshow'; music: object; save_count: number; share_count: number; thumbnail_url: string; url: string; video_id: string; video_url: string; view_count: number; }; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getVideo({ url: 'https://www.tiktok.com/@creator/video/7517114944362499342' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getVideo',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getVideo({\n  url: 'https://www.tiktok.com/@creator/video/7517114944362499342',\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/video \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_videos',
    endpoint: '/v1/raw/tiktok/videos',
    httpMethod: 'post',
    summary: 'Get TikTok Videos in a Batch',
    description:
      'Fetch up to 20 video URLs with ordered per-item results. Duplicate entries remain distinct requested items. API-key and OAuth billing counts successful items only. Premium payments quote all requested items and are nonrefundable once settled, including partial or failed items in a completed batch.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_videos',
    qualified: 'client.raw.tiktok.getVideos',
    params: ['urls: string[];'],
    response:
      '{ data: { failed: number; items: object | object[]; requested: number; scraped_at: string; succeeded: number; }; }',
    markdown:
      "## get_videos\n\n`client.raw.tiktok.getVideos(urls: string[]): { data: object; }`\n\n**post** `/v1/raw/tiktok/videos`\n\nFetch up to 20 video URLs with ordered per-item results. Duplicate entries remain distinct requested items. API-key and OAuth billing counts successful items only. Premium payments quote all requested items and are nonrefundable once settled, including partial or failed items in a completed batch.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `urls: string[]`\n\n### Returns\n\n- `{ data: { failed: number; items: object | object[]; requested: number; scraped_at: string; succeeded: number; }; }`\n\n  - `data: { failed: number; items: { data: object; success: true; url: string; } | { error: { code: string; message: string; }; status: number; success: false; url: string; }[]; requested: number; scraped_at: string; succeeded: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getVideos({ urls: ['https://example.com'] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getVideos',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getVideos({ urls: ['https://example.com'] });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/videos \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "urls": [\n            "https://example.com"\n          ]\n        }\'',
      },
    },
  },
  {
    name: 'list_video_comments',
    endpoint: '/v1/raw/tiktok/video/comments',
    httpMethod: 'get',
    summary: 'List Live TikTok Video Comments',
    description:
      'Fetch one cursor-paginated page of normalized comments for a TikTok video URL.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) list_video_comments',
    qualified: 'client.raw.tiktok.listVideoComments',
    params: ['url: string;', 'cursor?: string;'],
    response:
      '{ data: { comments: { author: object; comment_id: string; created_at: string; is_pinned: boolean; like_count: number; reply_count: number; text: string; video_id: string; }[]; has_more: boolean; next_cursor: string; scraped_at: string; total: number; video_id: string; }; }',
    markdown:
      "## list_video_comments\n\n`client.raw.tiktok.listVideoComments(url: string, cursor?: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/video/comments`\n\nFetch one cursor-paginated page of normalized comments for a TikTok video URL.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `url: string`\n  HTTPS TikTok video or share URL\n\n- `cursor?: string`\n  Opaque cursor from the previous response\n\n### Returns\n\n- `{ data: { comments: { author: object; comment_id: string; created_at: string; is_pinned: boolean; like_count: number; reply_count: number; text: string; video_id: string; }[]; has_more: boolean; next_cursor: string; scraped_at: string; total: number; video_id: string; }; }`\n\n  - `data: { comments: { author: { avatar_url: string; display_name: string; is_verified: boolean; user_id: string; username: string; }; comment_id: string; created_at: string; is_pinned: boolean; like_count: number; reply_count: number; text: string; video_id: string; }[]; has_more: boolean; next_cursor: string; scraped_at: string; total: number; video_id: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.listVideoComments({ url: 'https://www.tiktok.com/@creator/video/7517114944362499342' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.listVideoComments',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.listVideoComments({\n  url: 'https://www.tiktok.com/@creator/video/7517114944362499342',\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/video/comments \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'list_comment_replies',
    endpoint: '/v1/raw/tiktok/video/comment/replies',
    httpMethod: 'get',
    summary: 'List Live TikTok Comment Replies',
    description:
      'Fetch one cursor-paginated page of replies to a numeric parent comment ID. Keep the same video URL and parent comment ID when continuing with next_cursor.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) list_comment_replies',
    qualified: 'client.raw.tiktok.listCommentReplies',
    params: ['comment_id: string;', 'url: string;', 'cursor?: string;'],
    response:
      '{ data: { comments: { author: object; comment_id: string; created_at: string; is_pinned: boolean; like_count: number; reply_count: number; text: string; video_id: string; }[]; has_more: boolean; next_cursor: string; parent_comment_id: string; scraped_at: string; total: number; video_id: string; }; }',
    markdown:
      "## list_comment_replies\n\n`client.raw.tiktok.listCommentReplies(comment_id: string, url: string, cursor?: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/video/comment/replies`\n\nFetch one cursor-paginated page of replies to a numeric parent comment ID. Keep the same video URL and parent comment ID when continuing with next_cursor.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `comment_id: string`\n  Numeric ID of the parent comment\n\n- `url: string`\n  HTTPS TikTok video or share URL\n\n- `cursor?: string`\n  Opaque cursor from the previous response\n\n### Returns\n\n- `{ data: { comments: { author: object; comment_id: string; created_at: string; is_pinned: boolean; like_count: number; reply_count: number; text: string; video_id: string; }[]; has_more: boolean; next_cursor: string; parent_comment_id: string; scraped_at: string; total: number; video_id: string; }; }`\n\n  - `data: { comments: { author: { avatar_url: string; display_name: string; is_verified: boolean; user_id: string; username: string; }; comment_id: string; created_at: string; is_pinned: boolean; like_count: number; reply_count: number; text: string; video_id: string; }[]; has_more: boolean; next_cursor: string; parent_comment_id: string; scraped_at: string; total: number; video_id: string; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.listCommentReplies({ comment_id: '7517114944362499343', url: 'https://www.tiktok.com/@creator/video/7517114944362499342' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.listCommentReplies',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.listCommentReplies({\n  comment_id: '7517114944362499343',\n  url: 'https://www.tiktok.com/@creator/video/7517114944362499342',\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/video/comment/replies \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_video_transcript',
    endpoint: '/v1/raw/tiktok/video/transcript',
    httpMethod: 'get',
    summary: 'Get TikTok Video Transcript',
    description:
      'Fetch or generate a normalized TikTok transcript with plain text and timestamped segments. The detected-language transcript is reused on later requests.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_video_transcript',
    qualified: 'client.raw.tiktok.getVideoTranscript',
    params: ['url: string;'],
    response:
      "{ data: { duration_seconds: number; full_text: string; language: string; scraped_at: string; segments: object[]; source: 'captions' | 'generated'; transcript: string; url: string; video_id: string; word_count: number; }; }",
    markdown:
      "## get_video_transcript\n\n`client.raw.tiktok.getVideoTranscript(url: string): { data: transcript; }`\n\n**get** `/v1/raw/tiktok/video/transcript`\n\nFetch or generate a normalized TikTok transcript with plain text and timestamped segments. The detected-language transcript is reused on later requests.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `url: string`\n  HTTPS TikTok video or share URL\n\n### Returns\n\n- `{ data: { duration_seconds: number; full_text: string; language: string; scraped_at: string; segments: object[]; source: 'captions' | 'generated'; transcript: string; url: string; video_id: string; word_count: number; }; }`\n\n  - `data: { duration_seconds: number; full_text: string; language: string; scraped_at: string; segments: { end_ms: number; start_ms: number; text: string; }[]; source: 'captions' | 'generated'; transcript: string; url: string; video_id: string; word_count: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getVideoTranscript({ url: 'https://www.tiktok.com/@creator/video/7517114944362499342' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getVideoTranscript',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getVideoTranscript({\n  url: 'https://www.tiktok.com/@creator/video/7517114944362499342',\n});\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/video/transcript \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_video_transcripts',
    endpoint: '/v1/raw/tiktok/video/transcripts',
    httpMethod: 'post',
    summary: 'Get TikTok Transcripts in a Batch',
    description:
      'Process up to 10 video URLs with ordered per-item results. Choose auto (default) or captions (no transcript generation). API-key and OAuth billing counts successful items only. Premium payments quote all requested items and are nonrefundable once settled, including partial or failed items in a completed batch.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_video_transcripts',
    qualified: 'client.raw.tiktok.getVideoTranscripts',
    params: ['urls: string[];', "mode?: 'auto' | 'captions';"],
    response:
      "{ data: { failed: number; items: object | object[]; mode: 'auto' | 'captions'; requested: number; scraped_at: string; succeeded: number; }; }",
    markdown:
      "## get_video_transcripts\n\n`client.raw.tiktok.getVideoTranscripts(urls: string[], mode?: 'auto' | 'captions'): { data: object; }`\n\n**post** `/v1/raw/tiktok/video/transcripts`\n\nProcess up to 10 video URLs with ordered per-item results. Choose auto (default) or captions (no transcript generation). API-key and OAuth billing counts successful items only. Premium payments quote all requested items and are nonrefundable once settled, including partial or failed items in a completed batch.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `urls: string[]`\n\n- `mode?: 'auto' | 'captions'`\n\n### Returns\n\n- `{ data: { failed: number; items: object | object[]; mode: 'auto' | 'captions'; requested: number; scraped_at: string; succeeded: number; }; }`\n\n  - `data: { failed: number; items: { data: object; success: true; url: string; } | { error: { code: string; message: string; }; status: number; success: false; url: string; }[]; mode: 'auto' | 'captions'; requested: number; scraped_at: string; succeeded: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getVideoTranscripts({ urls: ['https://example.com'] });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getVideoTranscripts',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getVideoTranscripts({ urls: ['https://example.com'] });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/video/transcripts \\\n    -H \'Content-Type: application/json\' \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY" \\\n    -d \'{\n          "urls": [\n            "https://example.com"\n          ]\n        }\'',
      },
    },
  },
  {
    name: 'get_video_captions',
    endpoint: '/v1/raw/tiktok/video/captions',
    httpMethod: 'get',
    summary: 'Get TikTok Video Captions',
    description:
      'Return available TikTok captions without generating a transcript. Returns transcript_not_available when captions are unavailable. Successful cached results are charged at the ordinary rate.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_video_captions',
    qualified: 'client.raw.tiktok.getVideoCaptions',
    params: ['url: string;'],
    response:
      "{ data: { duration_seconds: number; full_text: string; language: string; scraped_at: string; segments: { end_ms: number; start_ms: number; text: string; }[]; source: 'captions'; transcript: string; url: string; video_id: string; word_count: number; }; }",
    markdown:
      "## get_video_captions\n\n`client.raw.tiktok.getVideoCaptions(url: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/video/captions`\n\nReturn available TikTok captions without generating a transcript. Returns transcript_not_available when captions are unavailable. Successful cached results are charged at the ordinary rate.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `url: string`\n\n### Returns\n\n- `{ data: { duration_seconds: number; full_text: string; language: string; scraped_at: string; segments: { end_ms: number; start_ms: number; text: string; }[]; source: 'captions'; transcript: string; url: string; video_id: string; word_count: number; }; }`\n\n  - `data: { duration_seconds: number; full_text: string; language: string; scraped_at: string; segments: { end_ms: number; start_ms: number; text: string; }[]; source: 'captions'; transcript: string; url: string; video_id: string; word_count: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getVideoCaptions({ url: 'https://example.com' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getVideoCaptions',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getVideoCaptions({ url: 'https://example.com' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/video/captions \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'get_music',
    endpoint: '/v1/raw/tiktok/music',
    httpMethod: 'get',
    summary: 'Get TikTok Sound Details',
    description:
      'Fetch metadata for a TikTok sound clip by music_id. Unknown fields are null. Audio and cover URLs are temporary upstream links, not durable downloads.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) get_music',
    qualified: 'client.raw.tiktok.getMusic',
    params: ['music_id: string;'],
    response:
      '{ data: { album: string; author: string; cover_url: string; duration_seconds: number; music_id: string; play_url: string; scraped_at: string; title: string; video_count: number; }; }',
    markdown:
      "## get_music\n\n`client.raw.tiktok.getMusic(music_id: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/music`\n\nFetch metadata for a TikTok sound clip by music_id. Unknown fields are null. Audio and cover URLs are temporary upstream links, not durable downloads.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `music_id: string`\n  TikTok sound clip ID, not a recording or album ID\n\n### Returns\n\n- `{ data: { album: string; author: string; cover_url: string; duration_seconds: number; music_id: string; play_url: string; scraped_at: string; title: string; video_count: number; }; }`\n\n  - `data: { album: string; author: string; cover_url: string; duration_seconds: number; music_id: string; play_url: string; scraped_at: string; title: string; video_count: number; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.getMusic({ music_id: '496' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.getMusic',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.getMusic({ music_id: '496' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/music \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'list_music_videos',
    endpoint: '/v1/raw/tiktok/music/videos',
    httpMethod: 'get',
    summary: 'Get TikTok Music Videos',
    description:
      'Fetch one page of TikTok videos using a sound clip, identified by music_id. Continue with next_cursor and the same music_id; cursors are opaque. Duplicate results are preserved. Each successful page, including an empty page, is charged once. Media links are temporary.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) list_music_videos',
    qualified: 'client.raw.tiktok.listMusicVideos',
    params: ['music_id: string;', 'cursor?: string;'],
    response:
      '{ data: { has_more: boolean; music_id: string; next_cursor: string; scraped_at: string; videos: object[]; }; }',
    markdown:
      "## list_music_videos\n\n`client.raw.tiktok.listMusicVideos(music_id: string, cursor?: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/music/videos`\n\nFetch one page of TikTok videos using a sound clip, identified by music_id. Continue with next_cursor and the same music_id; cursors are opaque. Duplicate results are preserved. Each successful page, including an empty page, is charged once. Media links are temporary.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `music_id: string`\n  TikTok sound clip ID, not a recording or album ID\n\n- `cursor?: string`\n\n### Returns\n\n- `{ data: { has_more: boolean; music_id: string; next_cursor: string; scraped_at: string; videos: object[]; }; }`\n\n  - `data: { has_more: boolean; music_id: string; next_cursor: string; scraped_at: string; videos: { author: { avatar_url: string; display_name: string; is_verified: boolean; user_id: string; username: string; }; comment_count: number; created_at: string; description: string; duration_seconds: number; has_watermark: boolean; hashtags: string[]; images: string[]; is_pinned: boolean; like_count: number; media_type: 'video' | 'slideshow'; music: { author: string; duration_seconds: number; music_id: string; title: string; }; save_count: number; share_count: number; thumbnail_url: string; url: string; video_id: string; video_url: string; view_count: number; }[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.listMusicVideos({ music_id: '496' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.listMusicVideos',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.listMusicVideos({ music_id: '496' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/music/videos \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'search_users',
    endpoint: '/v1/raw/tiktok/search/users',
    httpMethod: 'get',
    summary: 'Search TikTok Users',
    description:
      'Fetch one page of TikTok user search results. Unknown profile fields are null. Continue with next_cursor and the same query; treat cursors as opaque. A successful page is charged once, including an empty page.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) search_users',
    qualified: 'client.raw.tiktok.searchUsers',
    params: ['query: string;', 'cursor?: string;'],
    response:
      '{ data: { has_more: boolean; next_cursor: string; query: string; scraped_at: string; users: { avatar_url: string; biography: string; display_name: string; follower_count: number; following_count: number; is_verified: boolean; user_id: string; username: string; video_count: number; }[]; }; }',
    markdown:
      "## search_users\n\n`client.raw.tiktok.searchUsers(query: string, cursor?: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/search/users`\n\nFetch one page of TikTok user search results. Unknown profile fields are null. Continue with next_cursor and the same query; treat cursors as opaque. A successful page is charged once, including an empty page.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `query: string`\n\n- `cursor?: string`\n\n### Returns\n\n- `{ data: { has_more: boolean; next_cursor: string; query: string; scraped_at: string; users: { avatar_url: string; biography: string; display_name: string; follower_count: number; following_count: number; is_verified: boolean; user_id: string; username: string; video_count: number; }[]; }; }`\n\n  - `data: { has_more: boolean; next_cursor: string; query: string; scraped_at: string; users: { avatar_url: string; biography: string; display_name: string; follower_count: number; following_count: number; is_verified: boolean; user_id: string; username: string; video_count: number; }[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.searchUsers({ query: 'query' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.searchUsers',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.searchUsers({ query: 'query' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/search/users \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'search_videos',
    endpoint: '/v1/raw/tiktok/search/videos',
    httpMethod: 'get',
    summary: 'Search TikTok Videos',
    description:
      'Fetch one relevance-ordered page of TikTok videos matching a query. Continue with next_cursor and the same query; cursors are opaque. Duplicate results are preserved. Each successful page, including an empty page, is charged once. Media links are temporary.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) search_videos',
    qualified: 'client.raw.tiktok.searchVideos',
    params: ['query: string;', 'cursor?: string;'],
    response:
      '{ data: { has_more: boolean; next_cursor: string; query: string; scraped_at: string; videos: object[]; }; }',
    markdown:
      "## search_videos\n\n`client.raw.tiktok.searchVideos(query: string, cursor?: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/search/videos`\n\nFetch one relevance-ordered page of TikTok videos matching a query. Continue with next_cursor and the same query; cursors are opaque. Duplicate results are preserved. Each successful page, including an empty page, is charged once. Media links are temporary.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `query: string`\n\n- `cursor?: string`\n\n### Returns\n\n- `{ data: { has_more: boolean; next_cursor: string; query: string; scraped_at: string; videos: object[]; }; }`\n\n  - `data: { has_more: boolean; next_cursor: string; query: string; scraped_at: string; videos: { author: { avatar_url: string; display_name: string; is_verified: boolean; user_id: string; username: string; }; comment_count: number; created_at: string; description: string; duration_seconds: number; has_watermark: boolean; hashtags: string[]; images: string[]; is_pinned: boolean; like_count: number; media_type: 'video' | 'slideshow'; music: { author: string; duration_seconds: number; music_id: string; title: string; }; save_count: number; share_count: number; thumbnail_url: string; url: string; video_id: string; video_url: string; view_count: number; }[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.searchVideos({ query: 'query' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.searchVideos',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.searchVideos({ query: 'query' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/search/videos \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
  {
    name: 'list_hashtag_videos',
    endpoint: '/v1/raw/tiktok/hashtag/videos',
    httpMethod: 'get',
    summary: 'Get TikTok Hashtag Videos',
    description:
      'Fetch one page of videos under a hashtag, supplied without #. Continue with next_cursor and the same hashtag; cursors are opaque. Duplicate results are preserved. Each successful page, including an empty page, is charged once. Media links are temporary.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)',
    stainlessPath: '(resource) raw.tiktok > (method) list_hashtag_videos',
    qualified: 'client.raw.tiktok.listHashtagVideos',
    params: ['hashtag: string;', 'cursor?: string;'],
    response:
      '{ data: { has_more: boolean; hashtag: string; next_cursor: string; scraped_at: string; videos: object[]; }; }',
    markdown:
      "## list_hashtag_videos\n\n`client.raw.tiktok.listHashtagVideos(hashtag: string, cursor?: string): { data: object; }`\n\n**get** `/v1/raw/tiktok/hashtag/videos`\n\nFetch one page of videos under a hashtag, supplied without #. Continue with next_cursor and the same hashtag; cursors are opaque. Duplicate results are preserved. Each successful page, including an empty page, is charged once. Media links are temporary.\n\n**Availability:** When live data is temporarily unavailable this endpoint returns `503` with `error.code: service_unavailable` in the standard error envelope. Honor `Retry-After` when present and retry with bounded backoff; API-key/OAuth usage billing and x402 do not charge these failures. MPP may already be settled before a later service error; retain its payment receipt and do not assume a `503` reverses that payment.\n\n[See pricing](https://docs.influship.com/concepts/pricing#tiktok-live-data)\n\n### Parameters\n\n- `hashtag: string`\n\n- `cursor?: string`\n\n### Returns\n\n- `{ data: { has_more: boolean; hashtag: string; next_cursor: string; scraped_at: string; videos: object[]; }; }`\n\n  - `data: { has_more: boolean; hashtag: string; next_cursor: string; scraped_at: string; videos: { author: { avatar_url: string; display_name: string; is_verified: boolean; user_id: string; username: string; }; comment_count: number; created_at: string; description: string; duration_seconds: number; has_watermark: boolean; hashtags: string[]; images: string[]; is_pinned: boolean; like_count: number; media_type: 'video' | 'slideshow'; music: { author: string; duration_seconds: number; music_id: string; title: string; }; save_count: number; share_count: number; thumbnail_url: string; url: string; video_id: string; video_url: string; view_count: number; }[]; }`\n\n### Example\n\n```typescript\nimport Influship from 'influship';\n\nconst client = new Influship();\n\nconst response = await client.raw.tiktok.listHashtagVideos({ hashtag: 'hashtag' });\n\nconsole.log(response);\n```",
    perLanguage: {
      typescript: {
        method: 'client.raw.tiktok.listHashtagVideos',
        example:
          "import Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst response = await client.raw.tiktok.listHashtagVideos({ hashtag: 'hashtag' });\n\nconsole.log(response.data);",
      },
      http: {
        example:
          'curl https://api.influship.com/v1/raw/tiktok/hashtag/videos \\\n    -H "X-API-Key: $INFLUSHIP_API_KEY"',
      },
    },
  },
];

const EMBEDDED_READMES: { language: string; content: string }[] = [
  {
    language: 'typescript',
    content:
      "# Influship TypeScript API Library\n\n[![NPM version](https://img.shields.io/npm/v/influship.svg?label=npm%20(stable))](https://npmjs.org/package/influship) ![npm bundle size](https://img.shields.io/bundlephobia/minzip/influship)\n\nThis library provides convenient access to the Influship REST API from server-side TypeScript or JavaScript.\n\n\n\nThe REST API documentation can be found on [docs.influship.com](https://docs.influship.com). The full API of this library can be found in [api.md](api.md).\n\nIt is generated with [Stainless](https://www.stainless.com/).\n\n## MCP Server\n\nUse the Influship MCP Server to enable AI assistants to interact with this API, allowing them to explore endpoints, make test requests, and use documentation to help integrate this SDK into your application.\n\n[![Add to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en-US/install-mcp?name=influship-api-mcp&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImluZmx1c2hpcC1hcGktbWNwIl0sImVudiI6eyJJTkZMVVNISVBfQVBJX0tFWSI6Ik15IEFQSSBLZXkifX0)\n[![Install in VS Code](https://img.shields.io/badge/_-Add_to_VS_Code-blue?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MCA0MCI+PHBhdGggZmlsbD0iI0VFRSIgZmlsbC1ydWxlPSJldmVub2RkIiBkPSJNMzAuMjM1IDM5Ljg4NGEyLjQ5MSAyLjQ5MSAwIDAgMS0xLjc4MS0uNzNMMTIuNyAyNC43OGwtMy40NiAyLjYyNC0zLjQwNiAyLjU4MmExLjY2NSAxLjY2NSAwIDAgMS0xLjA4Mi4zMzggMS42NjQgMS42NjQgMCAwIDEtMS4wNDYtLjQzMWwtMi4yLTJhMS42NjYgMS42NjYgMCAwIDEgMC0yLjQ2M0w3LjQ1OCAyMCA0LjY3IDE3LjQ1MyAxLjUwNyAxNC41N2ExLjY2NSAxLjY2NSAwIDAgMSAwLTIuNDYzbDIuMi0yYTEuNjY1IDEuNjY1IDAgMCAxIDIuMTMtLjA5N2w2Ljg2MyA1LjIwOUwyOC40NTIuODQ0YTIuNDg4IDIuNDg4IDAgMCAxIDEuODQxLS43MjljLjM1MS4wMDkuNjk5LjA5MSAxLjAxOS4yNDVsOC4yMzYgMy45NjFhMi41IDIuNSAwIDAgMSAxLjQxNSAyLjI1M3YuMDk5LS4wNDVWMzMuMzd2LS4wNDUuMDk1YTIuNTAxIDIuNTAxIDAgMCAxLTEuNDE2IDIuMjU3bC04LjIzNSAzLjk2MWEyLjQ5MiAyLjQ5MiAwIDAgMS0xLjA3Ny4yNDZabS43MTYtMjguOTQ3LTExLjk0OCA5LjA2MiAxMS45NTIgOS4wNjUtLjAwNC0xOC4xMjdaIi8+PC9zdmc+)](https://vscode.stainless.com/mcp/%7B%22name%22%3A%22influship-api-mcp%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22influship-api-mcp%22%5D%2C%22env%22%3A%7B%22INFLUSHIP_API_KEY%22%3A%22My%20API%20Key%22%7D%7D)\n\n> Note: You may need to set environment variables in your MCP client.\n\n## Installation\n\n```sh\nnpm install influship\n```\n\n\n\n## Usage\n\nThe full API of this library can be found in [api.md](api.md).\n\n<!-- prettier-ignore -->\n```js\nimport Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst search = await client.search.create({\n  query: 'sustainable fashion creators with engaged audiences',\n  limit: 5,\n});\n\nconsole.log(search.search_id);\n```\n\n\n\n### Request & Response types\n\nThis library includes TypeScript definitions for all request params and response fields. You may import and use them like so:\n\n<!-- prettier-ignore -->\n```ts\nimport Influship from 'influship';\n\nconst client = new Influship({\n  apiKey: process.env['INFLUSHIP_API_KEY'], // This is the default and can be omitted\n});\n\nconst params: Influship.SearchCreateParams = {\n  query: 'fitness influencers in Los Angeles',\n  limit: 5,\n};\nconst search: Influship.SearchCreateResponse = await client.search.create(params);\n```\n\nDocumentation for each method, request param, and response field are available in docstrings and will appear on hover in most modern editors.\n\n\n\n\n\n## Handling errors\n\nWhen the library is unable to connect to the API,\nor if the API returns a non-success status code (i.e., 4xx or 5xx response),\na subclass of `APIError` will be thrown:\n\n<!-- prettier-ignore -->\n```ts\nconst search = await client.search\n  .create({ query: 'fitness influencers in Los Angeles', limit: 5 })\n  .catch(async (err) => {\n    if (err instanceof Influship.APIError) {\n      console.log(err.status); // 400\n      console.log(err.name); // BadRequestError\n      console.log(err.headers); // {server: 'nginx', ...}\n    } else {\n      throw err;\n    }\n  });\n```\n\nError codes are as follows:\n\n| Status Code | Error Type                 |\n| ----------- | -------------------------- |\n| 400         | `BadRequestError`          |\n| 401         | `AuthenticationError`      |\n| 403         | `PermissionDeniedError`    |\n| 404         | `NotFoundError`            |\n| 422         | `UnprocessableEntityError` |\n| 429         | `RateLimitError`           |\n| >=500       | `InternalServerError`      |\n| N/A         | `APIConnectionError`       |\n\n### Retries\n\nCertain errors will be automatically retried 2 times by default, with a short exponential backoff.\nConnection errors (for example, due to a network connectivity problem), 408 Request Timeout, 409 Conflict,\n429 Rate Limit, and >=500 Internal errors will all be retried by default.\n\nYou can use the `maxRetries` option to configure or disable this:\n\n<!-- prettier-ignore -->\n```js\n// Configure the default for all requests:\nconst client = new Influship({\n  maxRetries: 0, // default is 2\n});\n\n// Or, configure per-request:\nawait client.search.create({ query: 'fitness influencers in Los Angeles', limit: 5 }, {\n  maxRetries: 5,\n});\n```\n\n### Timeouts\n\nRequests time out after 3.5 minutes by default. You can configure this with a `timeout` option:\n\n<!-- prettier-ignore -->\n```ts\n// Configure the default for all requests:\nconst client = new Influship({\n  timeout: 20 * 1000, // 20 seconds (default is 3.5 minutes)\n});\n\n// Override per-request:\nawait client.search.create({ query: 'fitness influencers in Los Angeles', limit: 5 }, {\n  timeout: 5 * 1000,\n});\n```\n\nOn timeout, an `APIConnectionTimeoutError` is thrown.\n\nNote that requests which time out will be [retried twice by default](#retries).\n\n## Auto-pagination\n\nList methods in the Influship API are paginated.\nYou can use the `for await … of` syntax to iterate through items across all pages:\n\n```ts\nasync function fetchAllSearchRetrieveResponses(params) {\n  const allSearchRetrieveResponses = [];\n  // Automatically fetches more pages as needed.\n  for await (const searchRetrieveResponse of client.search.retrieve('search_abc123', {\n    cursor: 'eyJvZmZzZXQiOjEwfQ==',\n    limit: 10,\n  })) {\n    allSearchRetrieveResponses.push(searchRetrieveResponse);\n  }\n  return allSearchRetrieveResponses;\n}\n```\n\nAlternatively, you can request a single page at a time:\n\n```ts\nlet page = await client.search.retrieve('search_abc123', {\n  cursor: 'eyJvZmZzZXQiOjEwfQ==',\n  limit: 10,\n});\nfor (const searchRetrieveResponse of page.data) {\n  console.log(searchRetrieveResponse);\n}\n\n// Convenience methods are provided for manually paginating:\nwhile (page.hasNextPage()) {\n  page = await page.getNextPage();\n  // ...\n}\n```\n\n\n\n## Advanced Usage\n\n### Accessing raw Response data (e.g., headers)\n\nThe \"raw\" `Response` returned by `fetch()` can be accessed through the `.asResponse()` method on the `APIPromise` type that all methods return.\nThis method returns as soon as the headers for a successful response are received and does not consume the response body, so you are free to write custom parsing or streaming logic.\n\nYou can also use the `.withResponse()` method to get the raw `Response` along with the parsed data.\nUnlike `.asResponse()` this method consumes the body, returning once it is parsed.\n\n<!-- prettier-ignore -->\n```ts\nconst client = new Influship();\n\nconst response = await client.search\n  .create({ query: 'fitness influencers in Los Angeles', limit: 5 })\n  .asResponse();\nconsole.log(response.headers.get('X-My-Header'));\nconsole.log(response.statusText); // access the underlying Response object\n\nconst { data: search, response: raw } = await client.search\n  .create({ query: 'fitness influencers in Los Angeles', limit: 5 })\n  .withResponse();\nconsole.log(raw.headers.get('X-My-Header'));\nconsole.log(search.search_id);\n```\n\n### Logging\n\n> [!IMPORTANT]\n> All log messages are intended for debugging only. The format and content of log messages\n> may change between releases.\n\n#### Log levels\n\nThe log level can be configured in two ways:\n\n1. Via the `INFLUSHIP_LOG` environment variable\n2. Using the `logLevel` client option (overrides the environment variable if set)\n\n```ts\nimport Influship from 'influship';\n\nconst client = new Influship({\n  logLevel: 'debug', // Show all log messages\n});\n```\n\nAvailable log levels, from most to least verbose:\n\n- `'debug'` - Show debug messages, info, warnings, and errors\n- `'info'` - Show info messages, warnings, and errors\n- `'warn'` - Show warnings and errors (default)\n- `'error'` - Show only errors\n- `'off'` - Disable all logging\n\nAt the `'debug'` level, all HTTP requests and responses are logged, including headers and bodies.\nSome authentication-related headers are redacted, but sensitive data in request and response bodies\nmay still be visible.\n\n#### Custom logger\n\nBy default, this library logs to `globalThis.console`. You can also provide a custom logger.\nMost logging libraries are supported, including [pino](https://www.npmjs.com/package/pino), [winston](https://www.npmjs.com/package/winston), [bunyan](https://www.npmjs.com/package/bunyan), [consola](https://www.npmjs.com/package/consola), [signale](https://www.npmjs.com/package/signale), and [@std/log](https://jsr.io/@std/log). If your logger doesn't work, please open an issue.\n\nWhen providing a custom logger, the `logLevel` option still controls which messages are emitted, messages\nbelow the configured level will not be sent to your logger.\n\n```ts\nimport Influship from 'influship';\nimport pino from 'pino';\n\nconst logger = pino();\n\nconst client = new Influship({\n  logger: logger.child({ name: 'Influship' }),\n  logLevel: 'debug', // Send all messages to pino, allowing it to filter\n});\n```\n\n### Making custom/undocumented requests\n\nThis library is typed for convenient access to the documented API. If you need to access undocumented\nendpoints, params, or response properties, the library can still be used.\n\n#### Undocumented endpoints\n\nTo make requests to undocumented endpoints, you can use `client.get`, `client.post`, and other HTTP verbs.\nOptions on the client, such as retries, will be respected when making these requests.\n\n```ts\nawait client.post('/some/path', {\n  body: { some_prop: 'foo' },\n  query: { some_query_arg: 'bar' },\n});\n```\n\n#### Undocumented request params\n\nTo make requests using undocumented parameters, you may use `// @ts-expect-error` on the undocumented\nparameter. This library doesn't validate at runtime that the request matches the type, so any extra values you\nsend will be sent as-is.\n\n```ts\nclient.search.create({\n  // ...\n  // @ts-expect-error baz is not yet public\n  baz: 'undocumented option',\n});\n```\n\nFor requests with the `GET` verb, any extra params will be in the query, all other requests will send the\nextra param in the body.\n\nIf you want to explicitly send an extra argument, you can do so with the `query`, `body`, and `headers` request\noptions.\n\n#### Undocumented response properties\n\nTo access undocumented response properties, you may access the response object with `// @ts-expect-error` on\nthe response object, or cast the response object to the requisite type. Like the request params, we do not\nvalidate or strip extra properties from the response from the API.\n\n### Customizing the fetch client\n\nBy default, this library expects a global `fetch` function is defined.\n\nIf you want to use a different `fetch` function, you can either polyfill the global:\n\n```ts\nimport fetch from 'my-fetch';\n\nglobalThis.fetch = fetch;\n```\n\nOr pass it to the client:\n\n```ts\nimport Influship from 'influship';\nimport fetch from 'my-fetch';\n\nconst client = new Influship({ fetch });\n```\n\n### Fetch options\n\nIf you want to set custom `fetch` options without overriding the `fetch` function, you can provide a `fetchOptions` object when instantiating the client or making a request. (Request-specific options override client options.)\n\n```ts\nimport Influship from 'influship';\n\nconst client = new Influship({\n  fetchOptions: {\n    // `RequestInit` options\n  },\n});\n```\n\n#### Configuring proxies\n\nTo modify proxy behavior, you can provide custom `fetchOptions` that add runtime-specific proxy\noptions to requests:\n\n<img src=\"https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/node.svg\" align=\"top\" width=\"18\" height=\"21\"> **Node** <sup>[[docs](https://github.com/nodejs/undici/blob/main/docs/docs/api/ProxyAgent.md#example---proxyagent-with-fetch)]</sup>\n\n```ts\nimport Influship from 'influship';\nimport * as undici from 'undici';\n\nconst proxyAgent = new undici.ProxyAgent('http://localhost:8888');\nconst client = new Influship({\n  fetchOptions: {\n    dispatcher: proxyAgent,\n  },\n});\n```\n\n<img src=\"https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/bun.svg\" align=\"top\" width=\"18\" height=\"21\"> **Bun** <sup>[[docs](https://bun.sh/guides/http/proxy)]</sup>\n\n```ts\nimport Influship from 'influship';\n\nconst client = new Influship({\n  fetchOptions: {\n    proxy: 'http://localhost:8888',\n  },\n});\n```\n\n<img src=\"https://raw.githubusercontent.com/stainless-api/sdk-assets/refs/heads/main/deno.svg\" align=\"top\" width=\"18\" height=\"21\"> **Deno** <sup>[[docs](https://docs.deno.com/api/deno/~/Deno.createHttpClient)]</sup>\n\n```ts\nimport Influship from 'npm:influship';\n\nconst httpClient = Deno.createHttpClient({ proxy: { url: 'http://localhost:8888' } });\nconst client = new Influship({\n  fetchOptions: {\n    client: httpClient,\n  },\n});\n```\n\n## Frequently Asked Questions\n\n## Semantic versioning\n\nThis package generally follows [SemVer](https://semver.org/spec/v2.0.0.html) conventions, though certain backwards-incompatible changes may be released as minor versions:\n\n1. Changes that only affect static types, without breaking runtime behavior.\n2. Changes to library internals which are technically public but not intended or documented for external use. _(Please open a GitHub issue to let us know if you are relying on such internals.)_\n3. Changes that we do not expect to impact the vast majority of users in practice.\n\nWe take backwards-compatibility seriously and work hard to ensure you can rely on a smooth upgrade experience.\n\nWe are keen for your feedback; please open an [issue](https://www.github.com/Influship/influship-sdk-typescript/issues) with questions, bugs, or suggestions.\n\n## Requirements\n\nTypeScript >= 4.9 is supported.\n\nThe following runtimes are supported:\n\n- Web browsers (Up-to-date Chrome, Firefox, Safari, Edge, and more)\n- Node.js 20 LTS or later ([non-EOL](https://endoflife.date/nodejs)) versions.\n- Deno v1.28.0 or higher.\n- Bun 1.0 or later.\n- Cloudflare Workers.\n- Vercel Edge Runtime.\n- Jest 28 or greater with the `\"node\"` environment (`\"jsdom\"` is not supported at this time).\n- Nitro v2.6 or greater.\n\nNote that React Native is not supported at this time.\n\nIf you are interested in other runtime environments, please open or upvote an issue on GitHub.\n\n## Contributing\n\nSee [the contributing documentation](./CONTRIBUTING.md).\n",
  },
];

const INDEX_OPTIONS = {
  fields: [
    'name',
    'endpoint',
    'summary',
    'description',
    'qualified',
    'stainlessPath',
    'content',
    'sectionContext',
  ],
  storeFields: ['kind', '_original'],
  searchOptions: {
    prefix: true,
    fuzzy: 0.1,
    boost: {
      name: 5,
      stainlessPath: 3,
      endpoint: 3,
      qualified: 3,
      summary: 2,
      content: 1,
      description: 1,
    } as Record<string, number>,
  },
};

/**
 * Self-contained local search engine backed by MiniSearch.
 * Method data is embedded at SDK build time; prose documents
 * can be loaded from an optional docs directory at runtime.
 */
export class LocalDocsSearch {
  private methodIndex: MiniSearch<MiniSearchDocument>;
  private proseIndex: MiniSearch<MiniSearchDocument>;

  private constructor() {
    this.methodIndex = new MiniSearch<MiniSearchDocument>(INDEX_OPTIONS);
    this.proseIndex = new MiniSearch<MiniSearchDocument>(INDEX_OPTIONS);
  }

  static async create(opts?: { docsDir?: string }): Promise<LocalDocsSearch> {
    const instance = new LocalDocsSearch();
    instance.indexMethods(EMBEDDED_METHODS.map(correctInstagramProfileDocs));
    for (const readme of EMBEDDED_READMES) {
      instance.indexProse(readme.content, `readme:${readme.language}`);
    }
    if (opts?.docsDir) {
      await instance.loadDocsDirectory(opts.docsDir);
    }
    return instance;
  }

  search(props: {
    query: string;
    language?: string;
    detail?: string;
    maxResults?: number;
    maxLength?: number;
  }): SearchResult {
    const { query, language = 'typescript', detail = 'default', maxResults = 5, maxLength = 100_000 } = props;

    const useMarkdown = detail === 'verbose' || detail === 'high';

    // Search both indices and merge results by score.
    // Filter prose hits so language-tagged content (READMEs and docs with
    // frontmatter) only matches the requested language.
    const methodHits = this.methodIndex
      .search(query)
      .map((hit) => ({ ...hit, _kind: 'http_method' as const }));
    const proseHits = this.proseIndex
      .search(query)
      .filter((hit) => {
        const source = ((hit as Record<string, unknown>)['_original'] as ProseChunk | undefined)?.source;
        if (!source) return true;
        // Check for language-tagged sources: "readme:<lang>" or "lang:<lang>:<filename>"
        let taggedLang: string | undefined;
        if (source.startsWith('readme:')) taggedLang = source.slice('readme:'.length);
        else if (source.startsWith('lang:')) taggedLang = source.split(':')[1];
        if (!taggedLang) return true;
        return taggedLang === language || (language === 'javascript' && taggedLang === 'typescript');
      })
      .map((hit) => ({ ...hit, _kind: 'prose' as const }));
    const merged = [...methodHits, ...proseHits].sort((a, b) => b.score - a.score);
    const top = merged.slice(0, maxResults);

    const fullResults: (string | Record<string, unknown>)[] = [];

    for (const hit of top) {
      const original = (hit as Record<string, unknown>)['_original'];
      if (hit._kind === 'http_method') {
        const m = original as MethodEntry;
        if (useMarkdown && m.markdown) {
          fullResults.push(m.markdown);
        } else {
          // Use per-language data when available, falling back to the
          // top-level fields (which are TypeScript-specific in the
          // legacy codepath).
          const langData = m.perLanguage?.[language];
          fullResults.push({
            method: langData?.method ?? m.qualified,
            summary: m.summary,
            description: m.description,
            endpoint: `${m.httpMethod.toUpperCase()} ${m.endpoint}`,
            ...(langData?.example ? { example: langData.example } : {}),
            ...(m.params ? { params: m.params } : {}),
            ...(m.response ? { response: m.response } : {}),
          });
        }
      } else {
        const c = original as ProseChunk;
        fullResults.push({
          content: c.content,
          ...(c.source ? { source: c.source } : {}),
        });
      }
    }

    let totalLength = 0;
    const results: (string | Record<string, unknown>)[] = [];
    for (const result of fullResults) {
      const len = typeof result === 'string' ? result.length : JSON.stringify(result).length;
      totalLength += len;
      if (totalLength > maxLength) break;
      results.push(result);
    }

    if (results.length < fullResults.length) {
      results.unshift(`Truncated; showing ${results.length} of ${fullResults.length} results.`);
    }

    return { results };
  }

  private indexMethods(methods: MethodEntry[]): void {
    const docs: MiniSearchDocument[] = methods.map((m, i) => ({
      id: `method-${i}`,
      kind: 'http_method' as const,
      name: m.name,
      endpoint: m.endpoint,
      summary: m.summary,
      description: m.description,
      qualified: m.qualified,
      stainlessPath: m.stainlessPath,
      _original: m as unknown as Record<string, unknown>,
    }));
    if (docs.length > 0) {
      this.methodIndex.addAll(docs);
    }
  }

  private async loadDocsDirectory(docsDir: string): Promise<void> {
    let entries;
    try {
      entries = await fs.readdir(docsDir, { withFileTypes: true });
    } catch (err) {
      getLogger().warn({ err, docsDir }, 'Could not read docs directory');
      return;
    }

    const files = entries
      .filter((e) => e.isFile())
      .filter((e) => e.name.endsWith('.md') || e.name.endsWith('.markdown') || e.name.endsWith('.json'));

    for (const file of files) {
      try {
        const filePath = path.join(docsDir, file.name);
        const content = await fs.readFile(filePath, 'utf-8');

        if (file.name.endsWith('.json')) {
          const texts = extractTexts(JSON.parse(content));
          if (texts.length > 0) {
            this.indexProse(texts.join('\n\n'), file.name);
          }
        } else {
          // Parse optional YAML frontmatter for language tagging.
          // Files with a "language" field in frontmatter will only
          // surface in searches for that language.
          //
          // Example:
          //   ---
          //   language: python
          //   ---
          //   # Error handling in Python
          //   ...
          const frontmatter = parseFrontmatter(content);
          const source = frontmatter.language ? `lang:${frontmatter.language}:${file.name}` : file.name;
          this.indexProse(content, source);
        }
      } catch (err) {
        getLogger().warn({ err, file: file.name }, 'Failed to index docs file');
      }
    }
  }

  private indexProse(markdown: string, source: string): void {
    const chunks = chunkMarkdown(markdown);
    const baseId = this.proseIndex.documentCount;

    const docs: MiniSearchDocument[] = chunks.map((chunk, i) => ({
      id: `prose-${baseId + i}`,
      kind: 'prose' as const,
      content: chunk.content,
      ...(chunk.sectionContext != null ? { sectionContext: chunk.sectionContext } : {}),
      _original: { ...chunk, source } as unknown as Record<string, unknown>,
    }));

    if (docs.length > 0) {
      this.proseIndex.addAll(docs);
    }
  }
}

/** Lightweight markdown chunker — splits on headers, chunks by word count. */
function chunkMarkdown(markdown: string): { content: string; tag: string; sectionContext?: string }[] {
  // Strip YAML frontmatter
  const stripped = markdown.replace(/^---\n[\s\S]*?\n---\n?/, '');
  const lines = stripped.split('\n');

  const chunks: { content: string; tag: string; sectionContext?: string }[] = [];
  const headers: string[] = [];
  let current: string[] = [];

  const flush = () => {
    const text = current.join('\n').trim();
    if (!text) return;
    const sectionContext = headers.length > 0 ? headers.join(' > ') : undefined;
    // Split into ~200-word chunks
    const words = text.split(/\s+/);
    for (let i = 0; i < words.length; i += 200) {
      const slice = words.slice(i, i + 200).join(' ');
      if (slice) {
        chunks.push({ content: slice, tag: 'p', ...(sectionContext != null ? { sectionContext } : {}) });
      }
    }
    current = [];
  };

  for (const line of lines) {
    const headerMatch = line.match(/^(#{1,6})\s+(.+)/);
    if (headerMatch) {
      flush();
      const level = headerMatch[1]!.length;
      const text = headerMatch[2]!.trim();
      while (headers.length >= level) headers.pop();
      headers.push(text);
    } else {
      current.push(line);
    }
  }
  flush();

  return chunks;
}

/** Recursively extracts string values from a JSON structure. */
function extractTexts(data: unknown, depth = 0): string[] {
  if (depth > 10) return [];
  if (typeof data === 'string') return data.trim() ? [data] : [];
  if (Array.isArray(data)) return data.flatMap((item) => extractTexts(item, depth + 1));
  if (typeof data === 'object' && data !== null) {
    return Object.values(data).flatMap((v) => extractTexts(v, depth + 1));
  }
  return [];
}

/** Parses YAML frontmatter from a markdown string, extracting the language field if present. */
function parseFrontmatter(markdown: string): { language?: string } {
  const match = markdown.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return {};
  const body = match[1] ?? '';
  const langMatch = body.match(/^language:\s*(.+)$/m);
  return langMatch ? { language: langMatch[1]!.trim() } : {};
}
