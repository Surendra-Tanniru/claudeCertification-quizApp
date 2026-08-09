import { ClaudeQuestion } from "../../types";

export const claudeModelsQuestions: ClaudeQuestion[] = [
  {
    id: "cmodels-1",
    question_text: "What key capability distinguishes Claude 3.7 Sonnet from prior Sonnet model generations?",
    options: [
      "Hybrid reasoning architecture allowing standard instant responses OR controllable extended thinking with user-configurable token budgets.",
      "Support for 1 million context window tokens.",
      "Native voice call audio output.",
      "Offline execution without internet connectivity."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Claude 3.7 Sonnet introduces hybrid reasoning, giving developers fine-grained control over model thinking budget (from 0 tokens up to 64,000+ tokens) within a single unified model."
  },
  {
    id: "cmodels-2",
    question_text: "In Claude 3.7 Sonnet, how do you enable extended thinking mode in the Messages API request body?",
    options: [
      "Provide `thinking: { type: 'enabled', budget_tokens: 2048 }` in the top-level JSON request body.",
      "Set `thinking_mode: true`.",
      "Pass `model: 'claude-3-7-sonnet-thinking'`.",
      "Add `extended_thinking=1` to query params."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    code_snippet: `{
  "model": "claude-3-7-sonnet-20250219",
  "max_tokens": 4096,
  "thinking": {
    "type": "enabled",
    "budget_tokens": 2048
  },
  "messages": [...]
}`,
    explanation: "Extended thinking in Claude 3.7 Sonnet is enabled by setting `thinking: { type: 'enabled', budget_tokens: <N> }` where `budget_tokens` specifies the maximum target reasoning tokens."
  },
  {
    id: "cmodels-3",
    question_text: "What constraint applies to `max_tokens` when `thinking.budget_tokens` is configured in Claude 3.7 Sonnet?",
    options: [
      "`max_tokens` MUST be strictly greater than `thinking.budget_tokens` to leave room for final response text.",
      "`max_tokens` must equal `budget_tokens`.",
      "`max_tokens` must be smaller than `budget_tokens`.",
      "No constraint exists."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    explanation: "Because `max_tokens` caps the sum of BOTH thinking tokens AND output text tokens, `max_tokens` must exceed `budget_tokens`, otherwise generation will terminate prematurely during thinking."
  },
  {
    id: "cmodels-4",
    question_text: "What parameter constraint is enforced when `thinking` mode is enabled on Claude 3.7 Sonnet?",
    options: [
      "`temperature` must be set to 1.0 (or omitted); setting temperature to values other than 1.0 throws a 400 validation error.",
      "`temperature` must be set to 0.0.",
      "`top_p` must be 0.0.",
      "Multi-modal image inputs are disabled."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    explanation: "Extended thinking uses specialized inner-loop reasoning search algorithms. Anthropic API requires `temperature` to be 1.0 (or left unset) when extended thinking is active."
  },
  {
    id: "cmodels-5",
    question_text: "What is the primary positioning of Claude 3.5 Haiku in the Anthropic model lineup?",
    options: [
      "Ultra-fast execution speed and low cost, outperforming Claude 3 Opus on standard benchmarks while keeping Haiku-tier pricing.",
      "Heavy mathematical research proof solver.",
      "Generative image rendering.",
      "Legacy model retained for backward compatibility only."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Claude 3.5 Haiku represents a major leap in speed and intelligence for low-cost, high-volume operational tasks, matching or exceeding prior generation flagship capabilities."
  },
  {
    id: "cmodels-6",
    question_text: "Which model in the Claude 3 family is historically renowned for supreme depth, nuanced prose writing, and complex reasoning on intricate multi-step domain problems?",
    options: [
      "Claude 3 Opus",
      "Claude 3 Haiku",
      "Claude 2.1",
      "Claude Instant"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Claude 3 Opus is Anthropic's deep-reasoning intelligence model, excelling at complex open-ended analysis, creative writing, and high-stakes decision making."
  },
  {
    id: "cmodels-7",
    question_text: "What context window capacity is supported by Claude 3.5 Sonnet, Claude 3.5 Haiku, and Claude 3.7 Sonnet?",
    options: [
      "200,000 tokens",
      "100,000 tokens",
      "32,000 tokens",
      "1,000,000 tokens"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "All current Claude 3.5 and 3.7 generation models share a standard 200,000 token context window."
  },
  {
    id: "cmodels-8",
    question_text: "What is the official recommended model string alias for targeting the latest version of Claude 3.5 Sonnet?",
    options: [
      "claude-3-5-sonnet-latest (or claude-3-5-sonnet-20241022)",
      "claude-3.5-sonnet-v2-final",
      "claude-sonnet-35",
      "anthropic-sonnet-3.5"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Anthropic provides point-in-time model IDs (e.g., `claude-3-5-sonnet-20241022`) as well as auto-updating version aliases (e.g., `claude-3-5-sonnet-latest`)."
  },
  {
    id: "cmodels-9",
    question_text: "What feature introduced in Claude 3.5 Sonnet (20241022) enables software agents to interact directly with computer desktop environments?",
    options: [
      "Computer Use capabilities (mouse clicks, cursor positioning, keyboard input, screenshot evaluation via tool calling).",
      "Voice synthesis audio loop.",
      "Hardware GPU direct access.",
      "Automated database SQL migrations."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Computer Use allows Claude 3.5 Sonnet to control operating systems via structured GUI action tools (`computer`, `bash`, `text_editor`), analyzing visual screenshots."
  },
  {
    id: "cmodels-10",
    question_text: "In streaming mode, how are thinking tokens emitted by Claude 3.7 Sonnet delivered over SSE?",
    options: [
      "Inside `content_block_delta` events where delta.type is `thinking_delta` and delta.thinking holds text.",
      "In `message_start` header metadata.",
      "Inside standard `text_delta` blocks without distinction.",
      "In a separate WebSocket sideband."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    code_snippet: `event: content_block_delta
data: {
  "type": "content_block_delta",
  "index": 0,
  "delta": { "type": "thinking_delta", "thinking": "Let us check the base case..." }
}`,
    explanation: "Thinking content streams as `thinking_delta` blocks before transitioning to text generation blocks (`text_delta`)."
  },
  {
    id: "cmodels-11",
    question_text: "What is the minimum recommended thinking budget when turning on extended thinking for hard code debugging in Claude 3.7 Sonnet?",
    options: [
      "At least 1,024 tokens (budget_tokens >= 1024) to give the model sufficient reasoning space.",
      "10 tokens.",
      "50,000 tokens minimum.",
      "1 token."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Setting too low a thinking budget (e.g. 50 tokens) causes thinking to cut off mid-reasoning. Anthropic recommends budgets of at least 1,024 to 4,096+ tokens for non-trivial tasks."
  },
  {
    id: "cmodels-12",
    question_text: "What happens if Claude 3.7 Sonnet exhausts its `thinking.budget_tokens` before completing its reasoning process?",
    options: [
      "Thinking terminates safely at the budget limit, and the model transitions directly to producing the output text block.",
      "The entire API request crashes with an unhandled exception.",
      "The request loops infinitely.",
      "The API discards all output and returns an error."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "When thinking reaches `budget_tokens`, Claude gracefully concludes reasoning and switches to emitting the final response text within remaining `max_tokens` room."
  },
  {
    id: "cmodels-13",
    question_text: "Which model is ideal for building high-speed real-time customer support auto-responders where latency must remain under 1 second?",
    options: [
      "Claude 3.5 Haiku",
      "Claude 3 Opus",
      "Claude 3.7 Sonnet with 32k thinking budget",
      "Claude 2.0"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Claude 3.5 Haiku is engineered for low latency, delivering rapid responses ideal for interactive chat routing and customer support triage."
  },
  {
    id: "cmodels-14",
    question_text: "How does vision capability perform across Claude 3.5 Sonnet and Claude 3.7 Sonnet?",
    options: [
      "Both models support state-of-the-art visual understanding (diagrams, charts, UI screenshots, handwritten notes, document OCR).",
      "Vision is only available on Claude 3 Opus.",
      "Vision requires a separate model endpoint.",
      "Vision works only for black and white images."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "All current Sonnet models feature native vision capabilities, processing complex visual layouts, charts, code screenshots, and multi-page documents seamlessly."
  },
  {
    id: "cmodels-15",
    question_text: "What model ID string targets Claude 3.5 Haiku in the Messages API?",
    options: [
      "claude-3-5-haiku-20241022 (or claude-3-5-haiku-latest)",
      "claude-haiku-3.5",
      "anthropic-haiku-v2",
      "claude-3-haiku-fast"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "The official identifier for Claude 3.5 Haiku is `claude-3-5-haiku-20241022` or `claude-3-5-haiku-latest`."
  },
  {
    id: "cmodels-16",
    question_text: "In multi-turn conversations with Claude 3.7 Sonnet extended thinking, how should previous assistant thinking blocks be handled when passing chat history back to API?",
    options: [
      "Include the entire assistant turn content (including both thinking block and text block, preserving signature) so the model retains reasoning continuity.",
      "Strip out all thinking blocks from conversation history.",
      "Convert thinking blocks into user turns.",
      "Delete signature attributes."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    explanation: "Preserving previous assistant turns verbatim (including thinking blocks and cryptographic signatures) gives Claude full history context for follow-up questions."
  },
  {
    id: "cmodels-17",
    question_text: "What maximum thinking budget is supported on Claude 3.7 Sonnet?",
    options: [
      "Up to 64,000 tokens (or max output token limit).",
      "Max 512 tokens.",
      "Max 2,048 tokens.",
      "Unlimited without boundary."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Claude 3.7 Sonnet supports extended thinking budgets up to 64,000 tokens, enabling deep architectural analysis and multi-step math/coding proofs."
  },
  {
    id: "cmodels-18",
    question_text: "Can Claude 3.7 Sonnet execute Tool Use while extended thinking is active?",
    options: [
      "Yes, Claude can reason through complex tool selection inside its thinking budget before generating tool_use calls.",
      "No, tool use and thinking mode are mutually exclusive.",
      "Only if temperature is 0.0.",
      "Only on GCP Vertex AI."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Extended thinking pairs seamlessly with Tool Use. Claude uses its reasoning chain to carefully validate schemas, check edge cases, and formulate precise tool arguments."
  },
  {
    id: "cmodels-19",
    question_text: "What model ID is used for Claude 3.7 Sonnet point-in-time release?",
    options: [
      "claude-3-7-sonnet-20250219",
      "claude-3-7-sonnet-v1",
      "claude-3.7-sonnet",
      "anthropic-claude-37"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "The point-in-time model ID for Claude 3.7 Sonnet release is `claude-3-7-sonnet-20250219`."
  },
  {
    id: "cmodels-20",
    question_text: "How does pricing for thinking tokens in Claude 3.7 Sonnet compare to standard output token pricing?",
    options: [
      "Thinking tokens are billed at the exact same rate as standard generated output tokens.",
      "Thinking tokens are 10x more expensive.",
      "Thinking tokens are free.",
      "Thinking tokens are billed as input tokens."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Claude Model Family",
    explanation: "Thinking tokens generated by Claude 3.7 Sonnet are output tokens produced by the model and are billed at the standard output token price."
  }
];
