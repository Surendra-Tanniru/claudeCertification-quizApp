import { ClaudeQuestion } from "../../types";

export const promptCachingQuestions: ClaudeQuestion[] = [
  {
    id: "pcache-1",
    question_text: "What is the exact pricing discount offered for cache reads when hitting an existing Prompt Cache block in Anthropic Claude API?",
    options: [
      "90% discount on input token costs (cache read price is 0.10x of base input token price).",
      "50% discount on total response cost.",
      "100% free (0 cost).",
      "25% discount on output tokens."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Prompt Caching reads cost only 10% of standard base input token pricing (a 90% discount). Cache creation writes cost 1.25x base input token pricing."
  },
  {
    id: "pcache-2",
    question_text: "What is the default Time-To-Live (TTL) duration for a cached prompt block in Anthropic Prompt Caching?",
    options: [
      "5 minutes (300 seconds), refreshed automatically whenever a cache hit occurs.",
      "1 hour.",
      "24 hours.",
      "10 seconds."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Cached prompt blocks have an initial 5-minute TTL. Every time a request matches the cached prefix within 5 minutes, the 5-minute lifetime resets."
  },
  {
    id: "pcache-3",
    question_text: "What property must be added to a content block to designate it as a cache breakpoint for Prompt Caching?",
    options: [
      "cache_control: { type: 'ephemeral' }",
      "cache: true",
      "cache_policy: 'ttl_5m'",
      "save_to_cache: 1"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    code_snippet: `{
  "type": "text",
  "text": "Huge technical manual content...",
  "cache_control": { "type": "ephemeral" }
}`,
    explanation: "To create a cache breakpoint, set `cache_control: { \"type\": \"ephemeral\" }` on the designated content block."
  },
  {
    id: "pcache-4",
    question_text: "What is the minimum prompt token requirement to create a cached block when using Claude 3.5 Sonnet or Claude 3.7 Sonnet?",
    options: [
      "1,024 tokens",
      "2,048 tokens",
      "512 tokens",
      "4,096 tokens"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "For Claude 3.5 Sonnet, Claude 3.7 Sonnet, and Claude 3 Opus, the minimum prompt length up to the `cache_control` marker must be at least 1,024 tokens."
  },
  {
    id: "pcache-5",
    question_text: "What is the maximum number of explicit `cache_control` breakpoints allowed in a single API request?",
    options: [
      "4 breakpoints",
      "1 breakpoint",
      "10 breakpoints",
      "Unlimited breakpoints"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Anthropic API allows up to 4 explicit `cache_control` breakpoints per request, enabling multi-layered caching (e.g., system instructions + reference docs + tool schemas + turn history)."
  },
  {
    id: "pcache-6",
    question_text: "What happens if you mark a content block with `cache_control: { type: 'ephemeral' }` but the preceding prompt text contains only 300 tokens on Claude 3.5 Sonnet?",
    options: [
      "The request executes successfully, but prompt caching is skipped because token count is below the 1,024 minimum threshold.",
      "The API throws a 400 validation error.",
      "The server pads the prompt with dummy spaces to reach 1,024 tokens.",
      "The call is billed at 2x price."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "If prompt length is under the minimum threshold (1,024 tokens for Sonnet/Opus, 2,048 for Haiku), the API safely ignores the cache instruction and processes the request normally without creating a cache write."
  },
  {
    id: "pcache-7",
    question_text: "In the usage output object of an API response, which two attributes report prompt cache activity?",
    options: [
      "cache_creation_input_tokens and cache_read_input_tokens",
      "cached_tokens and fresh_tokens",
      "input_cache_hit and input_cache_miss",
      "prompt_cache_written and prompt_cache_loaded"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    code_snippet: `"usage": {
  "input_tokens": 50,
  "output_tokens": 300,
  "cache_creation_input_tokens": 0,
  "cache_read_input_tokens": 2048
}`,
    explanation: "`cache_creation_input_tokens` tracks tokens written to cache (1.25x price), while `cache_read_input_tokens` tracks tokens retrieved from cache (0.10x price)."
  },
  {
    id: "pcache-8",
    question_text: "When building a multi-turn conversational chatbot, where should `cache_control` be placed to cache conversation context efficiently?",
    options: [
      "On the system prompt and on the latest assistant turn in the multi-turn history.",
      "On every single user character typed.",
      "Only on the final user question.",
      "Inside tool definition names."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Placing `cache_control` on the system prompt and the preceding assistant message allows the entire past conversation history to be read from cache in subsequent turns."
  },
  {
    id: "pcache-9",
    question_text: "How does Prompt Caching impact latency for large, complex prompts (e.g. 100k token codebases)?",
    options: [
      "It drastically reduces Time-To-First-Token (TTFT) latency by up to 85% because pre-computed attention states are loaded directly from memory.",
      "It has no impact on latency.",
      "It increases latency by 2x due to lookup overhead.",
      "It only accelerates output token generation speed."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Prompt Caching bypasses repetitive transformer attention processing for cached prefixes, reducing TTFT latency by up to 85% for long contexts."
  },
  {
    id: "pcache-10",
    question_text: "In Python SDK, how do you specify prompt caching on a tool definition?",
    options: [
      "Add `cache_control={\"type\": \"ephemeral\"}` inside the tool definition dictionary.",
      "Pass `cache_tools=True` in client initialization.",
      "Tool definitions cannot be cached.",
      "Set `tool_choice={\"cache\": True}`."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    code_snippet: `tools = [
  {
    "name": "search_database",
    "description": "...",
    "input_schema": { ... },
    "cache_control": { "type": "ephemeral" }
  }
]`,
    explanation: "Tool definitions can include `cache_control: {\"type\": \"ephemeral\"}` to cache extensive tool schemas and API function registries."
  },
  {
    id: "pcache-11",
    question_text: "Does Prompt Caching require exact string matching for prefix retrieval?",
    options: [
      "Yes, exact token-for-token prefix matching is required up to the cache_control breakpoint.",
      "No, semantic embeddings match similar meanings automatically.",
      "No, minor whitespace changes are ignored automatically.",
      "Yes, but only for English words."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Prompt Caching relies on exact prefix matching. Any modification, token deletion, or insertion prior to the `cache_control` breakpoint results in a cache miss."
  },
  {
    id: "pcache-12",
    question_text: "How does Prompt Caching calculate billing when a request experiences a CACHE MISS on a marked block?",
    options: [
      "The tokens up to the breakpoint are written to cache and billed at the cache creation price (1.25x base input rate).",
      "The call is billed at standard 1.0x input rate only.",
      "The call fails with a 404 Cache Not Found error.",
      "The output tokens are billed at 2x rate."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "When a cache miss occurs, the API processes and writes the prefix to cache, reporting those tokens in `cache_creation_input_tokens` billed at 1.25x base input rate."
  },
  {
    id: "pcache-13",
    question_text: "What is the lifetime extension behavior when a request achieves a CACHE HIT on a cached prompt block?",
    options: [
      "The 5-minute TTL clock is reset, extending cache availability for another 5 minutes from the timestamp of the hit.",
      "The cache block is deleted immediately.",
      "The TTL increases to 24 hours.",
      "The cache is frozen and cannot be updated."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Cache hits refresh the 5-minute TTL window, keeping frequently queried contexts warm indefinitely without incurring re-creation fees."
  },
  {
    id: "pcache-14",
    question_text: "Can Prompt Caching be used simultaneously with response streaming (`stream: true`)?",
    options: [
      "Yes, Prompt Caching works identically with streaming and non-streaming requests.",
      "No, prompt caching is strictly disabled during streaming.",
      "Yes, but cache read discounts are halved.",
      "Only on Bedrock, not direct API."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Prompt Caching operates on prompt ingestion prior to response generation and works seamlessly with both streaming and non-streaming requests."
  },
  {
    id: "pcache-15",
    question_text: "Which of the following use cases derives the HIGHEST return on investment (ROI) from Prompt Caching?",
    options: [
      "Chatbots with long system instructions or codebase context queried frequently within 5-minute windows.",
      "Single-turn short queries sent once per week.",
      "Random 5-word search prompts.",
      "Short image captioning requests with unique images every time."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Prompt Caching yields massive cost and latency savings for repeated, high-volume queries sharing static context blocks (documentation, legal contracts, codebases, agent system prompts)."
  },
  {
    id: "pcache-16",
    question_text: "What is the minimum prompt token cache threshold for Claude 3.5 Haiku?",
    options: [
      "2,048 tokens",
      "1,024 tokens",
      "512 tokens",
      "4,096 tokens"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Claude 3.5 Haiku enforces a 2,048 token minimum threshold for prompt caching, compared to 1,024 tokens for Sonnet and Opus."
  },
  {
    id: "pcache-17",
    question_text: "In an API payload with 3 messages, where should `cache_control` be placed if you want to cache message 1 and message 2 together?",
    options: [
      "Place `cache_control: { type: 'ephemeral' }` on the last content block of message 2.",
      "Place `cache_control` on message 1 only.",
      "Place `cache_control` on message 3.",
      "Add `cache_control` to top-level json root."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Caching is prefix-based. Setting `cache_control` on the last block of message 2 caches the contiguous prefix containing message 1 and message 2."
  },
  {
    id: "pcache-18",
    question_text: "Does Prompt Caching support caching image content blocks inside multi-modal user messages?",
    options: [
      "Yes, base64 images and document content blocks can be cached like text.",
      "No, only plain text strings can be cached.",
      "Yes, but images incur a 5x creation surcharge.",
      "Only PNG images are supported."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Prompt Caching supports all valid content block types, including multi-modal images and PDF documents, caching vision attention calculations."
  },
  {
    id: "pcache-19",
    question_text: "If you send a request with a cached system prompt and 100 new output tokens are generated, how are the output tokens billed?",
    options: [
      "Output tokens are billed at standard base output token rates.",
      "Output tokens receive a 90% discount.",
      "Output tokens are billed at 1.25x rate.",
      "Output tokens are free."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Prompt Caching applies exclusively to input token ingestion. Generated output tokens are billed at standard output token prices."
  },
  {
    id: "pcache-20",
    question_text: "What header is used when accessing Prompt Caching on AWS Bedrock for Claude models?",
    options: [
      "On AWS Bedrock, prompt caching is configured directly in the Converse API or InvokeModel payload via cacheControl fields without needing anthropic-beta headers.",
      "x-amzn-bedrock-cache: 1",
      "anthropic-beta: bedrock-cache-v1",
      "bedrock-cache-control: true"
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Prompt Caching",
    explanation: "AWS Bedrock supports prompt caching natively within the Bedrock Converse API payload schema via `cachePoint` attributes."
  }
];
