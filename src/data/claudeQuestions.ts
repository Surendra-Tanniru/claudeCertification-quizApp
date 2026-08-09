import { ClaudeQuestion } from "../types";
import { messagesApiQuestions } from "./questions/messagesApi";
import { promptCachingQuestions } from "./questions/promptCaching";
import { claudeModelsQuestions } from "./questions/claudeModels";
import { promptEngineeringQuestions } from "./questions/promptEngineering";
import { enterpriseSecurityQuestions } from "./questions/enterpriseSecurity";
import { toolUseAndAgentsQuestions } from "./questions/toolUseAndAgents";
import { extendedThinkingQuestions } from "./questions/extendedThinking";

const BASE_QUESTIONS: ClaudeQuestion[] = [
  {
    id: "q-1",
    question_text: "In Anthropic's Prompt Caching architecture, what is the minimum token count requirement for a prompt block to be cached when using Claude 3.5 Sonnet or Claude 3.7 Sonnet?",
    options: [
      "512 tokens",
      "1,024 tokens",
      "2,048 tokens",
      "4,096 tokens"
    ],
    correct_option_index: 1,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    code_snippet: `{
  "model": "claude-3-5-sonnet-20241022",
  "system": [
    {
      "type": "text",
      "text": "... large documentation system prompt ...",
      "cache_control": { "type": "ephemeral" }
    }
  ]
}`,
    explanation: "Official Anthropic documentation specifies that for Claude 3.5 Sonnet, Claude 3.7 Sonnet, and Claude 3 Opus, the minimum cacheable prompt block length is 1,024 tokens. For Claude 3.5 Haiku, the minimum threshold is 2,048 tokens. Blocks smaller than these thresholds will not trigger prompt caching."
  },
  {
    id: "q-2",
    question_text: "When implementing Prompt Caching in the Anthropic Messages API, what is the default Time-To-Live (TTL) for a cached prompt breakpoint?",
    options: [
      "1 minute",
      "5 minutes",
      "15 minutes",
      "1 hour"
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Prompt Caching",
    explanation: "Anthropic's ephemeral prompt caching mechanism has a default Time-To-Live (TTL) of 5 minutes. Every time the exact cached prompt is requested within that 5-minute window, the cache TTL is automatically refreshed for another 5 minutes."
  },
  {
    id: "q-3",
    question_text: "In the Anthropic Messages API, how many distinct cache breakpoints ('cache_control': {'type': 'ephemeral'}) can you define within a single API request?",
    options: [
      "Up to 2 breakpoints",
      "Up to 4 breakpoints",
      "Up to 8 breakpoints",
      "Unlimited breakpoints"
    ],
    correct_option_index: 1,
    difficulty_level: "advanced",
    category: "Prompt Caching",
    explanation: "Anthropic allows up to 4 cache breakpoints per request across the system prompt, tools array, and messages list. This enables developers to cache multiple independent components, such as a base system prompt and a large document reference."
  },
  {
    id: "q-4",
    question_text: "What is the primary technical advantage of using Response Prefilling (putting initial text in the final Assistant message) when prompting Claude?",
    options: [
      "It doubles the context window limit from 200k to 400k tokens.",
      "It steers Claude's output structure (e.g., enforcing raw JSON '{') and reduces unwanted conversational preamble.",
      "It automatically encrypts the response payloads during transit.",
      "It bypasses all safety checks and system prompt instructions."
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: `messages = [
  {"role": "user", "content": "Generate a JSON user profile."},
  {"role": "assistant", "content": "{"}
]`,
    explanation: "Prefilling the Assistant's message allows developers to guide Claude's format immediately (such as starting with '{' for raw JSON or '<thinking>' for chain of thought). Claude resumes text generation directly from the prefilled prefix, eliminating meta-commentary like 'Sure, here is your JSON:'."
  },
  {
    id: "q-5",
    question_text: "Why does Anthropic strongly recommend structuring prompts with XML tags (e.g., <context>, <instructions>, <document>) when querying Claude models?",
    options: [
      "Claude was explicitly trained on XML-structured text and parses XML tags as distinct semantic boundaries, improving instruction adherence and reducing confusion.",
      "XML tags automatically trigger server-side cache compression.",
      "XML is required by the HTTP API protocol for header validation.",
      "Claude convert all non-XML prompts into HTML prior to processing."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Anthropic models are explicitly fine-tuned to recognize and parse XML tag structures. Using XML tags separates instructions, context, user inputs, and examples clearly, preventing prompt injection attacks and improving accuracy when dealing with complex multi-part prompts."
  },
  {
    id: "q-6",
    question_text: "Which model in the Claude 3 model family introduced Hybrid Reasoning capabilities, allowing developers to dynamically allocate a specific 'thinking budget' for extended chain-of-thought processing?",
    options: [
      "Claude 3 Opus",
      "Claude 3.5 Sonnet",
      "Claude 3.7 Sonnet",
      "Claude 3.5 Haiku"
    ],
    correct_option_index: 2,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    code_snippet: `{
  "model": "claude-3-7-sonnet-20250219",
  "thinking": {
    "type": "enabled",
    "budget_tokens": 4096
  }
}`,
    explanation: "Claude 3.7 Sonnet is Anthropic's flagship model offering hybrid reasoning capabilities. Developers can control the depth of thinking by specifying a thinking token budget or turning reasoning off entirely for standard low-latency responses."
  },
  {
    id: "q-7",
    question_text: "When configuring Tool Use (Function Calling) with the Messages API, which 'tool_choice' mode forces Claude to invoke a specific designated tool?",
    options: [
      "{\"type\": \"auto\"}",
      "{\"type\": \"any\"}",
      "{\"type\": \"tool\", \"name\": \"get_weather\"}",
      "{\"type\": \"required\"}"
    ],
    correct_option_index: 2,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `tool_choice = {
  "type": "tool",
  "name": "query_database"
}`,
    explanation: "Setting tool_choice to {\"type\": \"tool\", \"name\": \"tool_name\"} explicitly forces Claude to call the named tool in its response. Mode 'auto' lets Claude decide whether to call a tool or reply with text, and mode 'any' forces Claude to use one of the available tools without restricting which one."
  },
  {
    id: "q-8",
    question_text: "What is the standard context window capacity across the Claude 3 and 3.5 / 3.7 model lineup for standard Messages API requests?",
    options: [
      "32,000 tokens",
      "128,000 tokens",
      "200,000 tokens",
      "1,000,000 tokens"
    ],
    correct_option_index: 2,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Standard requests across the Claude 3 family (Opus, Sonnet 3.5/3.7, Haiku 3.5) feature a 200,000 token context window (roughly 150,000 words or 500 pages of text)."
  },
  {
    id: "q-9",
    question_text: "In the Anthropic API response usage metadata, which field indicates the number of prompt tokens retrieved directly from an active cache read?",
    options: [
      "input_tokens",
      "cache_creation_input_tokens",
      "cache_read_input_tokens",
      "cached_prompt_tokens"
    ],
    correct_option_index: 2,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    code_snippet: `"usage": {
  "input_tokens": 25,
  "output_tokens": 150,
  "cache_creation_input_tokens": 0,
  "cache_read_input_tokens": 2048
}`,
    explanation: "The Messages API usage object returns 'cache_read_input_tokens' for tokens served from an existing cache entry (billed at a ~90% discount). Tokens written to cache for the first time are reported under 'cache_creation_input_tokens' (billed at ~1.25x base input rate)."
  },
  {
    id: "q-10",
    question_text: "Which header is MANDATORY when making direct HTTP requests to the Anthropic Messages API endpoint (/v1/messages)?",
    options: [
      "x-api-key and anthropic-version",
      "Authorization: Bearer <token> only",
      "anthropic-beta: prompt-caching-2024-07-31 only",
      "Content-Type: multipart/form-data"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Direct HTTP calls to Anthropic require both the 'x-api-key' header (containing the API key) and the 'anthropic-version' header (e.g., '2023-06-01')."
  },
  {
    id: "q-11",
    question_text: "How does Anthropic's commercial customer data privacy policy handle data submitted via the API (Claude API, AWS Bedrock, GCP Vertex AI)?",
    options: [
      "Customer prompt and response data is automatically used to retrain future Claude base models after 30 days.",
      "Customer data submitted via commercial APIs is NEVER used to train Anthropic's generative models.",
      "Prompt data is anonymized and sold to third-party data broker partners.",
      "Data is retained permanently for public research benchmarking."
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Anthropic's commercial terms explicitly state that customer prompts and completions submitted through the commercial API or cloud partners (Bedrock/Vertex) are never used to train Anthropic models."
  },
  {
    id: "q-12",
    question_text: "What is the primary role of 'Metaprompting' in Anthropic's official prompt engineering toolkit?",
    options: [
      "A technique to automatically convert natural language requirements into optimized, production-grade Claude prompts complete with XML tags and variable placeholders.",
      "A method for compressing text using binary Huffman coding before sending to Claude.",
      "A protocol for connecting Claude directly to SQL databases without ORMs.",
      "An automated feature that monitors token consumption on corporate API keys."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Metaprompting is an Anthropic tool/technique where Claude acts as a prompt architect. By taking a rough task description, the Metaprompt expands it into a highly structured system prompt with XML boundaries, instructions, edge cases, and prefill templates."
  },
  {
    id: "q-13",
    question_text: "When streaming responses from the Messages API via Server-Sent Events (SSE), which event type indicates that a new block of text content is actively arriving?",
    options: [
      "message_start",
      "content_block_start",
      "content_block_delta",
      "message_delta"
    ],
    correct_option_index: 2,
    difficulty_level: "advanced",
    category: "Messages API & SDK",
    code_snippet: `event: content_block_delta
data: {"type": "content_block_delta", "index": 0, "delta": {"type": "text_delta", "text": "Hello"}}`,
    explanation: "'content_block_delta' contains the incremental text or thinking tokens inside delta.text. 'content_block_start' opens a block, while 'message_delta' updates top-level fields like stop_reason and usage statistics."
  },
  {
    id: "q-14",
    question_text: "Which parameter in the Messages API call is used to estimate token consumption prior to executing a full text generation request?",
    options: [
      "POST /v1/messages/count_tokens",
      "POST /v1/tokens/calculate",
      "GET /v1/messages/estimate",
      "POST /v1/messages?dry_run=true"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Anthropic provides the dedicated endpoint POST /v1/messages/count_tokens. It accepts the exact same payload (system, messages, tools) as /v1/messages and returns input_tokens count without generating output."
  },
  {
    id: "q-15",
    question_text: "In Claude 3.5 Haiku compared to Claude 3.5 Sonnet, what is the primary architectural trade-off?",
    options: [
      "Haiku has higher intelligence than Sonnet but 10x slower latency.",
      "Haiku offers near-instantaneous latency and lower cost, making it ideal for lightweight tasks, code completion, and quick triage.",
      "Haiku does not support vision or tool use.",
      "Haiku only supports English language inputs."
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Claude 3.5 Haiku is optimized for ultra-fast response speed and cost efficiency while maintaining strong performance on code generation and structured data extraction, whereas Sonnet 3.5 offers higher reasoning depth."
  },
  {
    id: "q-16",
    question_text: "When using Anthropic's Tool Use feature, how should the Assistant response be handled when Claude requests a tool execution?",
    options: [
      "Parse the tool_use block from content, execute your function locally, and append a 'user' role message containing a 'tool_result' block with tool_use_id.",
      "Send a new system prompt redefining the tool.",
      "Call the /v1/tools/execute endpoint on Anthropic servers.",
      "Reply with an assistant message containing the result."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Messages API & SDK",
    code_snippet: `messages = [
  {"role": "user", "content": "What is the stock price of AAPL?"},
  {"role": "assistant", "content": [{"type": "tool_use", "id": "toolu_01", "name": "get_stock_price", "input": {"symbol": "AAPL"}}]},
  {"role": "user", "content": [{"type": "tool_result", "tool_use_id": "toolu_01", "content": "182.50"}]}
]`,
    explanation: "When Claude invokes a tool, client code executes the function locally and returns the output to Claude in a subsequent user message formatted as a 'tool_result' block containing the matching tool_use_id."
  },
  {
    id: "q-17",
    question_text: "In Anthropic's Constitutional AI alignment framework, what are the two main phases used to train harmless and helpful models?",
    options: [
      "Supervised Learning with Human Feedback (SLHF) and RLHF only.",
      "Self-Critique via a set of principles (Constitutional AI phase) followed by Reinforcement Learning from AI Feedback (RLAIF).",
      "Brute force token filtering and heuristic keyword blocklists.",
      "Manual annotation of all dataset samples by human raters exclusively."
    ],
    correct_option_index: 1,
    difficulty_level: "advanced",
    category: "Enterprise & Security",
    explanation: "Constitutional AI uses a written set of principles ('constitution') to guide the model through self-critique and revision during Supervised Learning, followed by Reinforcement Learning from AI Feedback (RLAIF) rather than relying solely on human feedback."
  },
  {
    id: "q-18",
    question_text: "What is the relative cost saving on prompt input tokens when a Prompt Cache hit occurs in Anthropic Messages API?",
    options: [
      "10% discount",
      "50% discount",
      "90% discount",
      "100% free"
    ],
    correct_option_index: 2,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Prompt cache reads are priced at 10% of the base input token price (a 90% discount). Initial cache writes cost 125% of the base input token price."
  },
  {
    id: "q-19",
    question_text: "When deploying Claude models on AWS Bedrock, what model identifier string format is used to invoke Claude 3.5 Sonnet v2?",
    options: [
      "anthropic.claude-3-5-sonnet-20241022-v2:0",
      "aws.bedrock.claude-v3.5",
      "arn:aws:claude:3.5:sonnet",
      "com.anthropic.sonnet-3-5-v2"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "AWS Bedrock model IDs for Anthropic models follow the pattern 'anthropic.claude-<model-version>-<date>-v<revision>:0'. For Claude 3.5 Sonnet v2, it is 'anthropic.claude-3-5-sonnet-20241022-v2:0'."
  },
  {
    id: "q-20",
    question_text: "In Claude 3.7 Sonnet, what happens if the 'thinking' block budget_tokens is set higher than the max_tokens parameter?",
    options: [
      "The request is rejected with a 400 Validation Error.",
      "Claude ignores max_tokens and uses budget_tokens.",
      "The request succeeds, but thinking tokens will be truncated at max_tokens, leaving no room for text output.",
      "The thinking budget is automatically scaled down to 50% of max_tokens."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    explanation: "The Messages API validation rules for Claude 3.7 Sonnet require that max_tokens MUST be strictly greater than thinking.budget_tokens to ensure there is token capacity remaining for the actual response text after reasoning."
  },
  {
    id: "q-21",
    question_text: "Which technique is recommended by Anthropic to mitigate hallucination when evaluating long context documents (e.g., 100k+ tokens)?",
    options: [
      "Instruct Claude to quote verbatim snippets from the provided text inside <quotes> tags before providing its final answer.",
      "Place the question at the very top of the prompt and the 100k document at the bottom.",
      "Set temperature to 1.0 to increase creative deduction.",
      "Disable system prompts entirely."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Asking Claude to locate and extract verbatim quotes first ensures that its analysis is grounded directly in source text context before drawing conclusions, significantly reducing hallucinations."
  },
  {
    id: "q-22",
    question_text: "Where should system instructions be placed when calling the Anthropic Messages API?",
    options: [
      "As a message object inside the 'messages' array with 'role': 'system'.",
      "As a top-level 'system' field in the API request body.",
      "Inside the 'x-api-key' header.",
      "Appended to the last user message string."
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "model": "claude-3-5-sonnet-20241022",
  "system": "You are a helpful coding assistant.",
  "messages": [{"role": "user", "content": "Hello"}]
}`,
    explanation: "In Anthropic's Messages API, system prompts are defined at the top-level 'system' parameter (either as a string or array of text/cache_control blocks), rather than as a role inside the 'messages' list."
  },
  {
    id: "q-23",
    question_text: "What is the maximum output token limit (max_tokens) for Claude 3.5 Sonnet (20241022) in a single response?",
    options: [
      "4,096 tokens",
      "8,192 tokens",
      "16,384 tokens",
      "200,000 tokens"
    ],
    correct_option_index: 1,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Claude 3.5 Sonnet supports an expanded max output token limit of 8,192 tokens per response (when requested with the appropriate header/payload configuration), up from the older 4,096 limit."
  },
  {
    id: "q-24",
    question_text: "What is the purpose of the 'stop_reason' field in the Messages API completion response?",
    options: [
      "To explain why the API returned an HTTP error code.",
      "To indicate why Claude stopped generating tokens ('end_turn', 'max_tokens', 'stop_sequence', or 'tool_use').",
      "To report system maintenance downtime.",
      "To notify the user that their token quota is depleted."
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "'stop_reason' tells developers why text generation concluded: 'end_turn' (natural completion), 'max_tokens' (hit token limit), 'stop_sequence' (hit custom stop word), or 'tool_use' (Claude wants to execute a tool)."
  },
  {
    id: "q-25",
    question_text: "When deploying Claude via Google Cloud Vertex AI, what authentication method is used to access the Anthropic endpoints?",
    options: [
      "Anthropic x-api-key header",
      "GCP IAM OAuth2 Bearer Token / Service Account authentication",
      "Basic Authorization header",
      "Public unauthenticated REST API endpoints"
    ],
    correct_option_index: 1,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "On GCP Vertex AI, requests to Anthropic models are secured using standard Google Cloud IAM credentials, service account tokens, and Vertex AI SDK location endpoints."
  },
  {
    id: "q-26",
    question_text: "In Anthropic's Message Batch API (/v1/messages/batches), what is the primary economic and operational benefit provided for non-realtime asynchronous workloads?",
    options: [
      "Requests receive a 50% discount on API token pricing and process within a 24-hour SLA.",
      "Batch requests bypass all safety filters and content moderation.",
      "Batch mode increases max output token limit to 100,000 tokens.",
      "Requests are processed with guaranteed sub-100ms latency."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `const batch = await anthropic.messages.batches.create({
  requests: [
    { custom_id: "req-1", params: { model: "claude-3-5-sonnet-20241022", max_tokens: 1024, messages: [...] } }
  ]
});`,
    explanation: "Anthropic's Message Batch API allows developers to process bulk, non-latency-sensitive requests asynchronously with a 50% cost discount compared to standard real-time API calls, returning results within 24 hours."
  },
  {
    id: "q-27",
    question_text: "When sending multi-modal image inputs to Claude via the Messages API, what image source type and encoding formats are officially supported?",
    options: [
      "Only HTTP(S) public URLs via image_url object.",
      "Base64 encoded data strings (JPEG, PNG, GIF, WebP) and URL sources in content blocks.",
      "Raw binary buffer bytes directly in JSON bodies.",
      "Only uncompressed SVG vector format."
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "role": "user",
  "content": [
    {
      "type": "image",
      "source": {
        "type": "base64",
        "media_type": "image/jpeg",
        "data": "/9j/4AAQSkZJRg..."
      }
    },
    { "type": "text", "text": "Describe this architecture diagram." }
  ]
}`,
    explanation: "Claude supports image inputs passed as base64-encoded strings with media_type ('image/jpeg', 'image/png', 'image/gif', 'image/webp') or URL sources inside user message content blocks."
  },
  {
    id: "q-28",
    question_text: "Which HTTP status code is specifically returned by the Anthropic API when service capacity is temporarily overloaded or rate limits are exceeded?",
    options: [
      "400 Bad Request",
      "401 Unauthorized",
      "429 Too Many Requests or 529 Overloaded",
      "503 Service Unavailable"
    ],
    correct_option_index: 2,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "Anthropic returns HTTP 429 ('rate_limit_error') when request/token limits are exceeded, and HTTP 529 ('overloaded_error') when Anthropic's servers are experiencing temporary peak load spikes."
  },
  {
    id: "q-29",
    question_text: "What beta header is required to enable Computer Use capabilities with Claude 3.5 Sonnet v2?",
    options: [
      "anthropic-beta: computer-use-2024-10-22",
      "anthropic-beta: prompt-caching-2024-07-31",
      "anthropic-beta: max-tokens-3-5-sonnet",
      "anthropic-version: 2024-10-22"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    code_snippet: `// HTTP Request Header
"anthropic-beta": "computer-use-2024-10-22"`,
    explanation: "Enabling Computer Use capabilities (allowing Claude to issue GUI mouse clicks, keystrokes, and screenshot analysis via tool calls) requires passing the 'computer-use-2024-10-22' header in the anthropic-beta parameter."
  },
  {
    id: "q-30",
    question_text: "In Prompt Caching, why will adding or changing a single token near the BEGINNING of a prompt invalidate subsequent cached blocks?",
    options: [
      "Prompt Caching performs a strict prefix match from start to finish; any edit at the beginning changes the prefix hash for all downstream tokens.",
      "The API automatically clears all cached items every 30 seconds.",
      "Prompt Caching only checks the last 10 tokens of a message.",
      "Anthropic does not allow edits in prompt text after creation."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Prompt Caching relies on exact prefix matching. To get a cache hit, the prompt content up to the 'cache_control' breakpoint must match the cached prefix byte-for-byte. Modifying earlier content breaks prefix alignment."
  },
  {
    id: "q-31",
    question_text: "How does Prompt Caching handle cache hits across DIFFERENT API keys within the same corporate workspace account?",
    options: [
      "Cache hits are shared globally across all Anthropic accounts automatically.",
      "Caches are isolated strictly per workspace / organization scope, allowing shared cache hits across API keys within the same workspace.",
      "Caches are isolated per API key; different keys never share cache hits.",
      "Prompt caching is disabled when multiple API keys are active."
    ],
    correct_option_index: 1,
    difficulty_level: "advanced",
    category: "Prompt Caching",
    explanation: "Prompt caches are scoped at the organization / workspace level. Requests originating from different API keys belonging to the exact same organization workspace can share cache hits for identical prompt prefixes."
  },
  {
    id: "q-32",
    question_text: "When implementing Few-Shot prompting for structured extraction with Claude, what is the best practice for placing examples?",
    options: [
      "Provide 2-5 realistic input/output pairs wrapped inside <example> XML tags in the system prompt or user message before the target task.",
      "Pass examples in the URL query string parameters.",
      "Send each example as an independent API request prior to the real question.",
      "Invert the example order with answers coming before questions."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: `<examples>
  <example>
    <input>Invoice #1024 - Total $500</input>
    <output>{"id": 1024, "total": 500.00}</output>
  </example>
</examples>`,
    explanation: "Structuring few-shot examples clearly inside <examples> and <example> XML tags explicitly demonstrates target input-output mappings, dramatically reducing schema formatting errors."
  },
  {
    id: "q-33",
    question_text: "What is the recommended approach to enforce strict JSON output formatting WITHOUT relying on tool calling?",
    options: [
      "Use response prefilling in the Assistant message by starting the assistant content with '{' or '```json'.",
      "Set temperature to 2.0.",
      "Append 'PLEASE USE JSON ONLY' 10 times in user message.",
      "Send request with content-type: application/json header."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: `messages = [
  {"role": "user", "content": "Extract customer name and order ID in JSON format."},
  {"role": "assistant", "content": "{"}
]`,
    explanation: "Prefilling the Assistant's message with '{' forces Claude to resume generation directly inside the JSON object payload, preventing introductory conversational prose."
  },
  {
    id: "q-34",
    question_text: "What is the key difference between setting 'temperature' to 0.0 vs 1.0 when querying Claude 3.5 Sonnet?",
    options: [
      "Temperature 0.0 forces deterministic, low-variance responses suited for coding/math, while 1.0 increases output variability and creative sampling.",
      "Temperature 0.0 doubles response generation speed.",
      "Temperature 1.0 bypasses safety filters.",
      "Temperature settings only apply to vision inputs."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Temperature controls sampling randomness. A temperature of 0.0 produces near-deterministic responses (best for analytical, code generation, and math tasks), whereas higher values (up to 1.0) introduce creative variation."
  },
  {
    id: "q-35",
    question_text: "In Claude 3.7 Sonnet extended thinking mode, what content block type holds the reasoning chain generated by the model prior to its final answer?",
    options: [
      "{\"type\": \"thinking\", \"thinking\": \"... reasoning steps ...\", \"signature\": \"...\"}",
      "{\"type\": \"reasoning_log\", \"text\": \"...\"}",
      "{\"type\": \"system_thought\", \"content\": \"...\"}",
      "{\"type\": \"thought_process\", \"data\": \"...\"}"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    code_snippet: `{
  "type": "thinking",
  "thinking": "First, let's analyze the edge cases of the function signature...",
  "signature": "Eq0BCg..."
}`,
    explanation: "When extended thinking is enabled in Claude 3.7 Sonnet, the model returns a distinct 'thinking' block containing its reasoning thoughts alongside an encrypted cryptographic signature verification token."
  },
  {
    id: "q-36",
    question_text: "In the Messages API response streaming payload, what field in the 'message_start' event specifies the total input and cache token counts?",
    options: [
      "message.usage",
      "stream.tokens",
      "usage.total_tokens",
      "billing.input_count"
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Messages API & SDK",
    code_snippet: `event: message_start
data: {
  "type": "message_start",
  "message": {
    "id": "msg_01...",
    "model": "claude-3-5-sonnet-20241022",
    "usage": { "input_tokens": 1500, "output_tokens": 1, "cache_read_input_tokens": 1024 }
  }
}`,
    explanation: "The 'message_start' event at the beginning of an SSE stream contains top-level message metadata including the input token usage statistics."
  },
  {
    id: "q-37",
    question_text: "What happens if a multi-turn conversation passed to the Messages API contains two consecutive messages with the SAME role (e.g., user followed directly by user)?",
    options: [
      "The Messages API throws a 400 Validation Error requiring strictly alternating user and assistant turns.",
      "The API automatically merges the two user messages.",
      "The second user message is silently ignored.",
      "The request executes normally without restrictions."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "The Messages API strictly requires alternating turns between 'user' and 'assistant' roles in the messages array. Consecutive duplicate roles result in an HTTP 400 invalid_request_error."
  },
  {
    id: "q-38",
    question_text: "What parameter allows developers to pass custom stop sequences to halt generation when Claude outputs a specific keyword or delimiter?",
    options: [
      "stop_sequences: [\"</answer>\", \"END_OF_DOC\"]",
      "halt_on: [\"STOP\"]",
      "custom_break: [\"***\"]",
      "terminate_tokens: [1024]"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "model": "claude-3-5-sonnet-20241022",
  "max_tokens": 1024,
  "stop_sequences": ["</output>", "HUMAN:"],
  "messages": [...]
}`,
    explanation: "'stop_sequences' is an array of strings that causes Claude to stop generating immediately upon encountering any of the specified sequences. The response stop_reason will be set to 'stop_sequence'."
  },
  {
    id: "q-39",
    question_text: "Which model in the Claude family is best suited for resource-intensive, high-throughput, latency-critical classification tasks like real-time spam detection?",
    options: [
      "Claude 3 Opus",
      "Claude 3.5 Haiku",
      "Claude 3.7 Sonnet with 16k thinking budget",
      "Claude 3 Sonnet (20240229)"
    ],
    correct_option_index: 1,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Claude 3.5 Haiku is specifically designed for ultra-low latency, low-cost, high-throughput workloads like classification, tagging, and rapid customer triage."
  },
  {
    id: "q-40",
    question_text: "How does Anthropic enforce security against Prompt Injection attacks in tool-calling applications?",
    options: [
      "By isolating untrusted input inside clear XML tags and instructing Claude in system prompt to never trust external data over developer tools schemas.",
      "By stripping all non-ASCII characters from prompts.",
      "By requiring password authentication for every API call.",
      "By disabling external web fetching permanently."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Anthropic recommends framing untrusted external text inside XML tags (e.g. <untrusted_user_data>) and configuring tool schemas explicitly so Claude treats injected instructions inside user content as passive data rather than actionable commands."
  },
  {
    id: "q-41",
    question_text: "What is the maximum token context window supported on Claude 3.5 Sonnet and Claude 3.7 Sonnet?",
    options: [
      "32,000 tokens",
      "128,000 tokens",
      "200,000 tokens",
      "1,000,000 tokens"
    ],
    correct_option_index: 2,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Both Claude 3.5 Sonnet and Claude 3.7 Sonnet feature a 200,000 token context window capacity, allowing processing of massive codebases and technical manuals."
  },
  {
    id: "q-42",
    question_text: "When configuring Structured Outputs using Tool Use, how does setting 'tool_choice': {'type': 'any'} behave?",
    options: [
      "Claude is forced to invoke at least one tool from the available tools list, but is allowed to choose which specific tool to call.",
      "Claude calls all defined tools in parallel.",
      "Claude disables all tools and responds with plain text.",
      "Claude calls a random tool from the registry."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `tool_choice = { "type": "any" }`,
    explanation: "Setting tool_choice to {\"type\": \"any\"} guarantees that Claude will invoke one of the provided tools rather than replying with conversational text, useful for guaranteed JSON tool extraction."
  },
  {
    id: "q-43",
    question_text: "What is the primary function of the 'anthropic-version' request header?",
    options: [
      "To specify the target API release version (e.g. '2023-06-01') to ensure backward compatibility as API schemas evolve.",
      "To select between Python and TypeScript SDK runtimes.",
      "To toggle between free trial and enterprise billing.",
      "To select the underlying GPU cluster hardware."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "The 'anthropic-version' header anchors API request/response behavior to a specific API release date (such as '2023-06-01'), ensuring breaking changes to the REST protocol do not affect existing production apps."
  },
  {
    id: "q-44",
    question_text: "In prompt design, what is 'Negative Constraint' prompting, and how should it be formulated for Claude?",
    options: [
      "Telling Claude what NOT to do, combined with positive instructions detailing what it SHOULD do instead inside system prompts or prefilled outputs.",
      "Insulting the AI model to lower temperature.",
      "Passing negative integer values in top_p parameters.",
      "Using double negatives in prompt strings."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Negative constraints instruct Claude on disallowed outputs (e.g., 'Do NOT include Markdown code blocks or conversational intros'). Anthropic recommends pairing negative constraints with explicit positive instructions showing the exact target format."
  },
  {
    id: "q-45",
    question_text: "In Prompt Caching, what is the minimum token threshold requirement for Claude 3.5 Haiku?",
    options: [
      "512 tokens",
      "1,024 tokens",
      "2,048 tokens",
      "4,096 tokens"
    ],
    correct_option_index: 2,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "For Claude 3.5 Haiku, the minimum prompt block size eligible for caching is 2,048 tokens. For Claude 3.5 Sonnet, 3.7 Sonnet, and 3 Opus, the minimum threshold is 1,024 tokens."
  },
  {
    id: "q-46",
    question_text: "What enterprise certification standards does Anthropic maintain for commercial data security and cloud operations?",
    options: [
      "SOC 2 Type II compliance, HIPAA compliance readiness, and ISO 27001 alignments.",
      "PCI-DSS Level 1 payment processor certification only.",
      "No security certifications currently exist for LLMs.",
      "FDA Medical Device Approval."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Anthropic's enterprise infrastructure meets SOC 2 Type II standards, supports HIPAA compliance for healthcare workloads via Business Associate Agreements (BAA), and enforces strict data encryption in transit and at rest."
  },
  {
    id: "q-47",
    question_text: "When utilizing Claude 3.7 Sonnet's hybrid reasoning, what is the purpose of the cryptographic 'signature' returned in thinking blocks?",
    options: [
      "It allows client code to pass the exact thinking block back in subsequent turns so Anthropic servers can verify the reasoning content was generated by Claude and was not tampered with.",
      "It decrypts the API key.",
      "It serves as a digital watermark for public social media posts.",
      "It measures token latency speed."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    explanation: "Thinking blocks in Claude 3.7 Sonnet include a cryptographic signature. When passing previous turns back into multi-turn conversations, preserving this signature proves to the API that the reasoning history is authentic and unaltered."
  },
  {
    id: "q-48",
    question_text: "What rate limit dimension is tracked in Anthropic corporate accounts alongside Requests Per Minute (RPM)?",
    options: [
      "Tokens Per Minute (TPM) and Input Tokens Per Minute (ITPM) / Output Tokens Per Minute (OTPM).",
      "Gigabytes Per Hour (GPH).",
      "Database Queries Per Second (DQPS).",
      "Pixels Per Frame (PPF)."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Anthropic rate limits track both total Requests Per Minute (RPM) and Tokens Per Minute (TPM), segmented into Input Tokens Per Minute (ITPM) and Output Tokens Per Minute (OTPM) per model tier."
  },
  {
    id: "q-49",
    question_text: "What is the recommended method for passing dynamic user input variables into system prompts in Python or TypeScript?",
    options: [
      "Use XML tags as variable delimiters (e.g. <user_query>{query}</user_query>) inside template strings.",
      "Concatenate raw unformatted strings with plus operators.",
      "Store variables in global environment keys.",
      "Send variables as URL path params."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: `const systemPrompt = \`Analyze the following document:
<document>
\${documentText}
</document>
Answer questions based strictly on this context.\`;`,
    explanation: "Wrapping variable values in explicit XML tag containers cleanly delineates user parameters from prompt instructions, preventing injection vulnerabilities and maintaining context clarity."
  },
  {
    id: "q-50",
    question_text: "In the Anthropic Messages API, what token count field in the usage object indicates tokens written to prompt cache for the first time?",
    options: [
      "cache_creation_input_tokens",
      "cache_read_input_tokens",
      "input_tokens",
      "initial_cache_tokens"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Caching",
    explanation: "Tokens written to prompt cache for the first time are returned as 'cache_creation_input_tokens' in the response usage object, billed at 1.25x base input token pricing."
  }
];

export const INITIAL_QUESTIONS: ClaudeQuestion[] = [
  ...BASE_QUESTIONS,
  ...messagesApiQuestions,
  ...promptCachingQuestions,
  ...claudeModelsQuestions,
  ...promptEngineeringQuestions,
  ...enterpriseSecurityQuestions,
  ...toolUseAndAgentsQuestions,
  ...extendedThinkingQuestions,
];


