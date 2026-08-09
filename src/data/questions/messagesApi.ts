import { ClaudeQuestion } from "../../types";

export const messagesApiQuestions: ClaudeQuestion[] = [
  {
    id: "mapi-1",
    question_text: "What is the mandatory top-level parameter required in every POST request to the Anthropic /v1/messages API endpoint?",
    options: [
      "Both 'model' and 'max_tokens' are mandatory parameters along with 'messages'.",
      "Only 'model' is required; 'max_tokens' defaults to infinity.",
      "Only 'messages' is required; 'model' defaults to claude-3-5-sonnet.",
      "'stream' must be explicitly set to true."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `POST /v1/messages
Content-Type: application/json
x-api-key: $ANTHROPIC_API_KEY
anthropic-version: 2023-06-01

{
  "model": "claude-3-5-sonnet-20241022",
  "max_tokens": 1024,
  "messages": [{"role": "user", "content": "Hello"}]
}`,
    explanation: "The Anthropic Messages API requires 'model', 'max_tokens', and 'messages' in every valid request payload. Omitting 'max_tokens' or 'model' returns a 400 invalid_request_error."
  },
  {
    id: "mapi-2",
    question_text: "In the Messages API REST schema, where should system instructions be specified?",
    options: [
      "As a top-level 'system' parameter in the JSON root object.",
      "As a message object inside the 'messages' array with 'role': 'system'.",
      "In the HTTP request header 'x-system-prompt'.",
      "Inside a special user message wrapped in <system> tags."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "model": "claude-3-5-sonnet-20241022",
  "max_tokens": 1024,
  "system": "You are an expert Python engineer.",
  "messages": [{"role": "user", "content": "Write a binary search function."}]
}`,
    explanation: "Unlike legacy OpenAI APIs that use role:'system' in the messages array, Anthropic's Messages API specifies system prompts at the top level via the 'system' string parameter or array of system blocks."
  },
  {
    id: "mapi-3",
    question_text: "When streaming responses from the Messages API via Server-Sent Events (SSE), what event type signifies that Claude has finished emitting text for a specific content block?",
    options: [
      "content_block_stop",
      "message_stop",
      "block_done",
      "stream_end"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `event: content_block_stop
data: {"type": "content_block_stop", "index": 0}`,
    explanation: "'content_block_stop' emitted over SSE indicates completion of the current content block at the given index. 'message_stop' comes later at the very end of the entire streaming request."
  },
  {
    id: "mapi-4",
    question_text: "What SSE event in a streaming response contains incremental output text chunks emitted by Claude?",
    options: [
      "content_block_delta with delta type 'text_delta'",
      "message_delta with text payload",
      "text_stream_event",
      "chunk_event"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `event: content_block_delta
data: {
  "type": "content_block_delta",
  "index": 0,
  "delta": { "type": "text_delta", "text": "Hello world" }
}`,
    explanation: "Text tokens stream inside 'content_block_delta' events where delta.type is 'text_delta' and delta.text contains the incremental token fragment."
  },
  {
    id: "mapi-5",
    question_text: "What parameter controls token nucleus sampling in the Messages API, allowing developers to constrain cumulative probability threshold?",
    options: [
      "top_p",
      "top_k",
      "temperature",
      "presence_penalty"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "'top_p' specifies nucleus sampling cutoffs (e.g. 0.9 means considering tokens making up the top 90% probability mass). Anthropic recommends altering either temperature or top_p, but not both."
  },
  {
    id: "mapi-6",
    question_text: "How does the 'top_k' sampling parameter differ from 'top_p' in Anthropic model generation?",
    options: [
      "top_k restricts choices to the top K most likely tokens by raw count, whereas top_p restricts choices based on cumulative probability percentage.",
      "top_k only works with vision models.",
      "top_k controls the maximum number of tools invoked.",
      "top_k sets the maximum system prompt length."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "top_k truncates token choices to the top K highest-probability tokens (e.g., top_k: 40). top_p dynamically selects a variable number of tokens whose cumulative probability reaches P."
  },
  {
    id: "mapi-7",
    question_text: "When uploading a PDF document into Claude via the Messages API document understanding capability, what media type is passed in document source object?",
    options: [
      "application/pdf",
      "text/pdf",
      "document/pdf",
      "application/x-pdf"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `{
  "type": "document",
  "source": {
    "type": "base64",
    "media_type": "application/pdf",
    "data": "JVBERi0xLj..."
  }
}`,
    explanation: "PDF documents passed as base64 content blocks must specify media_type: 'application/pdf' along with type: 'document' in the source payload."
  },
  {
    id: "mapi-8",
    question_text: "What beta header must be supplied to enable PDF document understanding in the Anthropic Messages API?",
    options: [
      "anthropic-beta: pdfs-2024-09-25",
      "anthropic-beta: prompt-caching-2024-07-31",
      "anthropic-beta: document-reader-v1",
      "anthropic-version: 2024-09-25"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Processing PDF documents natively requires passing 'anthropic-beta: pdfs-2024-09-25' in the HTTP request headers."
  },
  {
    id: "mapi-9",
    question_text: "When using the Anthropic TypeScript SDK (@anthropic-ai/sdk), how do you initialize the client with an explicit API key?",
    options: [
      "import Anthropic from '@anthropic-ai/sdk'; const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });",
      "const anthropic = Anthropic.connect(process.env.ANTHROPIC_API_KEY);",
      "import { Claude } from '@anthropic-ai/sdk'; const anthropic = new Claude();",
      "const anthropic = require('anthropic').initKey(key);"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});`,
    explanation: "The standard Anthropic TypeScript SDK is imported as `Anthropic` and instantiated via `new Anthropic({ apiKey })`."
  },
  {
    id: "mapi-10",
    question_text: "What is the result of passing `max_tokens: 10` when asking Claude to summarize a 1,000-page medical textbook?",
    options: [
      "Claude generates 10 tokens and stops, setting stop_reason: 'max_tokens' in the response.",
      "The API throws a 400 invalid_request_error.",
      "Claude ignores max_tokens and finishes the full summary.",
      "The request hangs indefinitely."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "When generation reaches the `max_tokens` limit before completing naturally, Claude stops immediately and sets `stop_reason` to `'max_tokens'`."
  },
  {
    id: "mapi-11",
    question_text: "What values can the `stop_reason` attribute take in a completed Message response object?",
    options: [
      "'end_turn', 'max_tokens', 'stop_sequence', 'tool_use'",
      "'completed', 'failed', 'timeout'",
      "'ok', 'error', 'canceled'",
      "'done', 'truncated', 'tool_called'"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Valid `stop_reason` values in Anthropic Messages API responses are: 'end_turn' (natural completion), 'max_tokens' (hit token limit), 'stop_sequence' (hit custom stop string), or 'tool_use' (Claude wants to execute a tool)."
  },
  {
    id: "mapi-12",
    question_text: "In the Anthropic Python SDK (`anthropic`), what helper method provides non-blocking async stream iteration?",
    options: [
      "async with client.messages.stream(...) as stream: async for text in stream.text_stream:",
      "client.messages.create_async_stream()",
      "client.stream_threaded()",
      "client.messages.listen_event_loop()"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `async with client.messages.stream(
    model="claude-3-5-sonnet-20241022",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hi"}]
) as stream:
    async for text in stream.text_stream:
        print(text, end="")`,
    explanation: "The Python SDK's `client.messages.stream()` context manager yields `stream.text_stream` for clean async iteration over incremental text tokens."
  },
  {
    id: "mapi-13",
    question_text: "What is the purpose of the `custom_id` field inside individual request objects sent to the Message Batch API (/v1/messages/batches)?",
    options: [
      "To map asynchronous batch results back to your internal application database records.",
      "To set the user authentication ID.",
      "To specify the database primary key in Anthropic servers.",
      "To tag requests for billing department invoice splits."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `{
  "custom_id": "user-db-record-98421",
  "params": {
    "model": "claude-3-5-sonnet-20241022",
    "max_tokens": 512,
    "messages": [...]
  }
}`,
    explanation: "Because batch requests execute asynchronously and out of order, developers provide `custom_id` strings to correlate incoming batch outputs with internal entities upon completion."
  },
  {
    id: "mapi-14",
    question_text: "How do you retrieve the status and download generated outputs from an asynchronous Message Batch job?",
    options: [
      "Poll GET /v1/messages/batches/{batch_id} until processing_status is 'ended', then fetch results from results_url.",
      "The API sends a synchronous webhook immediately.",
      "Batch outputs are sent as an email attachment.",
      "Results are written directly to an AWS S3 bucket."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "You check batch progress via GET /v1/messages/batches/{batch_id}. Once `processing_status` reaches `'ended'`, you stream the JSONL results file from `results_url`."
  },
  {
    id: "mapi-15",
    question_text: "When passing multi-modal text and image blocks in a single user message turn, what is the correct schema structure?",
    options: [
      "Pass an array of block objects in 'content', containing type:'text' and type:'image' blocks.",
      "Pass text in 'content' and image URLs in 'images' array.",
      "Send text and image in two separate HTTP requests.",
      "Embed base64 images inside system prompts."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "role": "user",
  "content": [
    { "type": "text", "text": "What is shown in this image?" },
    { "type": "image", "source": { "type": "base64", "media_type": "image/png", "data": "..." } }
  ]
}`,
    explanation: "User message `content` can be an array containing heterogeneous content blocks including `type: 'text'`, `type: 'image'`, `type: 'document'`, and `type: 'tool_result'`."
  },
  {
    id: "mapi-16",
    question_text: "What HTTP header does the Anthropic API use to pass customer workspace organization IDs when multiple organizations are accessible?",
    options: [
      "x-api-key for key identification, and optional organization ID in request headers or SDK configuration.",
      "x-anthropic-organization-id",
      "x-workspace-tenant-header",
      "auth-org-bearer"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "API keys are intrinsically bound to a specific workspace/organization. SDK clients automatically send `x-api-key` which routes requests to the corresponding organization."
  },
  {
    id: "mapi-17",
    question_text: "Which of the following describes the correct event sequence emitted during a standard text generation stream over SSE?",
    options: [
      "message_start -> content_block_start -> content_block_delta (repeated) -> content_block_stop -> message_delta -> message_stop",
      "content_block_delta -> message_start -> message_stop",
      "message_start -> message_stop -> content_block_delta",
      "stream_init -> token_data -> stream_close"
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Messages API & SDK",
    explanation: "Anthropic SSE streams strictly follow this hierarchy: top-level message_start, block start, repeated content_block_delta, block stop, top-level message_delta (stop reason/usage), and finally message_stop."
  },
  {
    id: "mapi-18",
    question_text: "What is the max output token capability for Claude 3.5 Sonnet (20241022) when using the `anthropic-beta: output-128k-2024-02-19` or large output header?",
    options: [
      "8,192 tokens standard max output (or up to 64k/128k tokens under specific beta headers / extended output configurations).",
      "Only 1,024 tokens.",
      "Unlimited output tokens.",
      "2,048 tokens max."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Claude 3.5 Sonnet supports 8,192 max output tokens by default, with extended max output token limits available via specific beta headers or model updates."
  },
  {
    id: "mapi-19",
    question_text: "What happens if you set `stream: true` in the request body but use a standard non-streaming HTTP client method like `client.messages.create()` in the SDK?",
    options: [
      "The SDK automatically handles parsing the SSE stream and aggregates it into a complete Message object, or you can use `client.messages.stream()` for explicit event handling.",
      "The request fails with a JSON syntax error.",
      "The server cancels the connection after 1 second.",
      "The SDK crashes with an unhandled exception."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "The official Anthropic SDK provides high-level `stream()` helpers that manage SSE event parsing under the hood and expose clean streams, text iterators, and final message accumulation."
  },
  {
    id: "mapi-20",
    question_text: "In the Anthropic Messages API, how are system prompts represented when passing multiple system instructions with prompt caching?",
    options: [
      "As an array of system blocks in the 'system' top-level field, e.g. system: [{ type: 'text', text: '...', cache_control: {...} }]",
      "As multiple user turns.",
      "Inside a list of system headers.",
      "Inside system_0, system_1 JSON keys."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `{
  "system": [
    { "type": "text", "text": "Base documentation...", "cache_control": { "type": "ephemeral" } },
    { "type": "text", "text": "Current user tenant context..." }
  ]
}`,
    explanation: "The `system` parameter can accept either a plain string or an array of text block objects, allowing developer teams to attach `cache_control` to specific system blocks."
  },
  {
    id: "mapi-21",
    question_text: "Which header is required for enabling Prompt Caching in the Anthropic Messages API?",
    options: [
      "anthropic-beta: prompt-caching-2024-07-31",
      "anthropic-beta: cache-enabled",
      "anthropic-cache: true",
      "x-enable-prompt-caching: 1"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "Prompt Caching requires passing the HTTP request header `anthropic-beta: prompt-caching-2024-07-31` (or using an SDK version that includes prompt caching beta support)."
  },
  {
    id: "mapi-22",
    question_text: "What message role must be assigned to tool execution results returned from client code back to Claude?",
    options: [
      "'user' role with content block of type 'tool_result'",
      "'tool' role",
      "'system' role with type 'tool_response'",
      "'assistant' role with type 'tool_output'"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `{
  "role": "user",
  "content": [
    {
      "type": "tool_result",
      "tool_use_id": "toolu_01A09q906",
      "content": "15 degrees Celsius, Sunny"
    }
  ]
}`,
    explanation: "Tool outputs must be sent back in a 'user' turn containing a `tool_result` content block linked to the original `tool_use_id`."
  },
  {
    id: "mapi-23",
    question_text: "What parameter controls Claude's output randomness on a scale from 0.0 to 1.0?",
    options: [
      "temperature",
      "randomness",
      "top_k",
      "variance"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "`temperature` scales the probability distribution of generated tokens. Values closer to 0.0 make output deterministic; values closer to 1.0 increase randomness."
  },
  {
    id: "mapi-24",
    question_text: "What happens if a prompt exceeds the 200,000 token context limit on Claude 3.5 Sonnet?",
    options: [
      "The API rejects the request with HTTP status 400 (invalid_request_error: prompt is too long).",
      "The API automatically truncates the user message.",
      "The API charges a 10x penalty fee.",
      "The response is generated with degraded accuracy."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "Submitting a prompt exceeding the maximum context length limit triggers an immediate HTTP 400 invalid_request_error stating prompt length exceeds context window bounds."
  },
  {
    id: "mapi-25",
    question_text: "In Python SDK, how do you handle API errors gracefully using Anthropic exception classes?",
    options: [
      "try: ... except anthropic.APIError as e: print(e.status_code, e.message)",
      "try: ... except Exception as e: e.get_error()",
      "try: ... except anthropic.ClaudeException: pass",
      "try: ... except http.HTTPStatusError: pass"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `import anthropic

try:
    response = client.messages.create(...)
except anthropic.APIConnectionError:
    print("Network error")
except anthropic.RateLimitError:
    print("Rate limit 429 hit")
except anthropic.APIStatusError as e:
    print(f"HTTP {e.status_code}: {e.message}")`,
    explanation: "The official SDK exports specific exception classes (`APIError`, `APIConnectionError`, `RateLimitError`, `APIStatusError`) for robust error handling."
  }
];
