import { ClaudeQuestion } from "../../types";

export const toolUseAndAgentsQuestions: ClaudeQuestion[] = [
  {
    id: "tool-1",
    question_text: "In the Anthropic Messages API Tool Use specification, what format must be used to define tool input schemas?",
    options: [
      "JSON Schema draft-07 (or OpenAPI object schema) passed inside the 'input_schema' property of each tool object.",
      "TypeScript interface string declarations.",
      "GraphQL query definition language.",
      "Python class docstrings."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "name": "get_weather",
  "description": "Get current weather for a city.",
  "input_schema": {
    "type": "object",
    "properties": {
      "location": { "type": "string", "description": "City name, e.g. San Francisco, CA" },
      "unit": { "type": "string", "enum": ["celsius", "fahrenheit"] }
    },
    "required": ["location"]
  }
}`,
    explanation: "Tool input schemas in Anthropic Messages API require standard JSON Schema format defined inside `input_schema`."
  },
  {
    id: "tool-2",
    question_text: "When Claude decides to call a tool, what content block type and stop reason are returned in the API response?",
    options: [
      "Content block type 'tool_use' and stop_reason 'tool_use'.",
      "Content block type 'function_call' and stop_reason 'function'.",
      "Content block type 'text' with JSON embedded.",
      "Stop reason 'end_turn' with HTTP 201."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    code_snippet: `{
  "stop_reason": "tool_use",
  "content": [
    {
      "type": "tool_use",
      "id": "toolu_01A09q906",
      "name": "get_weather",
      "input": { "location": "San Francisco, CA", "unit": "celsius" }
    }
  ]
}`,
    explanation: "When Claude invokes a tool, the response contains a content block of type `'tool_use'` with unique ID and parsed input payload, and sets `stop_reason: 'tool_use'`."
  },
  {
    id: "tool-3",
    question_text: "How does the `tool_choice` parameter force Claude to call a specific designated tool?",
    options: [
      "Set `tool_choice: { type: 'tool', name: 'target_tool_name' }` in the top-level request body.",
      "Set `tool_choice: 'mandatory'`.",
      "Pass `force_tool: true`.",
      "Append tool name to URL."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `{
  "tools": [...],
  "tool_choice": { "type": "tool", "name": "extract_invoice_data" }
}`,
    explanation: "Setting `tool_choice: { type: 'tool', name: 'target_tool_name' }` forces Claude to invoke that exact tool name in its response turn."
  },
  {
    id: "tool-4",
    question_text: "What happens when client application code encounters an execution error while running a requested tool (e.g., database connection timeout)?",
    options: [
      "Return a `tool_result` content block with `is_error: true` and a clear error message in content so Claude can adapt or retry.",
      "Crash the entire application.",
      "Omit the tool_result turn entirely.",
      "Send a system prompt wiping memory."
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
      "is_error": true,
      "content": "DatabaseConnectionError: Connection timed out after 5000ms."
    }
  ]
}`,
    explanation: "Setting `is_error: true` in the `tool_result` block informs Claude that tool execution failed, allowing it to gracefully explain the error or attempt alternative tool calls."
  },
  {
    id: "tool-5",
    question_text: "In the Computer Use beta tool suite, what three core tools are provided by Anthropic for desktop GUI control?",
    options: [
      "computer_20241022 (mouse/screen/keyboard), bash_20241022 (terminal command execution), and text_editor_20241022 (file editing).",
      "web_browser, python_interpreter, database_query",
      "gui_clicker, keyboard_typer, screen_recorder",
      "docker_exec, chrome_driver, file_system"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Anthropic's official computer use beta defines three standardized tools: `computer_20241022`, `bash_20241022`, and `text_editor_20241022`."
  },
  {
    id: "tool-6",
    question_text: "What argument parameters are sent to the `computer_20241022` tool when Claude wants to perform a mouse click on an element at display coordinates (x=450, y=300)?",
    options: [
      "{ action: 'left_click', coordinate: [450, 300] }",
      "{ command: 'click', x: 450, y: 300 }",
      "{ event: 'mouse_down', pos: '450,300' }",
      "{ action: 'press_mouse_button_1' }"
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    code_snippet: `{
  "type": "tool_use",
  "name": "computer",
  "input": {
    "action": "left_click",
    "coordinate": [450, 300]
  }
}`,
    explanation: "The official `computer` tool schema uses `action` names (e.g. 'left_click', 'mouse_move', 'screenshot', 'key', 'type') with integer pixel `coordinate` arrays."
  },
  {
    id: "tool-7",
    question_text: "When returning screenshot image content to Claude after executing a `computer` screenshot action, what content block type is passed in `tool_result`?",
    options: [
      "An array containing a `tool_result` block with an embedded `type: 'image'` content block.",
      "A text string containing base64 HTML.",
      "A link to an S3 URL.",
      "An image binary stream header."
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Claude Model Family",
    code_snippet: `{
  "role": "user",
  "content": [
    {
      "type": "tool_result",
      "tool_use_id": "toolu_01...",
      "content": [
        {
          "type": "image",
          "source": { "type": "base64", "media_type": "image/png", "data": "..." }
        }
      ]
    }
  ]
}`,
    explanation: "`tool_result` content can be an array of blocks, allowing client applications to return vision images (like screenshots) directly inside tool response turns."
  },
  {
    id: "tool-8",
    question_text: "In an agentic loop, how is the conversation state maintained when Claude calls multiple tools in succession?",
    options: [
      "Append each assistant `tool_use` message and subsequent user `tool_result` message to the `messages` array for every iteration of the loop.",
      "Clear the messages array after every tool call.",
      "Send tool results in system prompts.",
      "Tool results are saved automatically in Anthropic servers without needing history."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Agentic loops append both the model's `tool_use` output turn and the client's corresponding `tool_result` turn to the ongoing conversation history array."
  },
  {
    id: "tool-9",
    question_text: "What setting in `tool_choice` permits Claude to choose whether to call a tool OR respond with standard text?",
    options: [
      "tool_choice: { type: 'auto' } (which is also the default behavior when tools are provided)",
      "tool_choice: { type: 'none' }",
      "tool_choice: 'optional'",
      "tool_choice: false"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "`tool_choice: { type: 'auto' }` allows Claude to evaluate the prompt and autonomously decide whether a tool call is needed or if a direct text response is sufficient."
  },
  {
    id: "tool-10",
    question_text: "Can Claude invoke MULTIPLE tools in parallel within a single API response turn?",
    options: [
      "Yes, Claude can output multiple `tool_use` content blocks inside the `content` array in a single response turn.",
      "No, only one tool call is allowed per request.",
      "Parallel tool calls require a custom server plugin.",
      "Parallel tool calls work on Haiku only."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    code_snippet: `{
  "stop_reason": "tool_use",
  "content": [
    { "type": "tool_use", "id": "call_1", "name": "get_stock_price", "input": { "ticker": "AAPL" } },
    { "type": "tool_use", "id": "call_2", "name": "get_stock_price", "input": { "ticker": "GOOGL" } }
  ]
}`,
    explanation: "Claude natively supports parallel tool calls, returning multiple `tool_use` blocks in a single content array when querying multiple independent sources."
  },
  {
    id: "tool-11",
    question_text: "When returning tool execution results for parallel tool calls, how must client code respond?",
    options: [
      "Provide a single `user` turn containing a `tool_result` block for EVERY `tool_use` ID emitted by Claude.",
      "Send separate HTTP requests for each tool result.",
      "Send only the first tool result.",
      "Combine all tool results into one plain text message without IDs."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "All tool calls generated in a parallel turn must have corresponding `tool_result` content blocks (matching their respective `tool_use_id` values) in the subsequent user turn."
  },
  {
    id: "tool-12",
    question_text: "How should tool descriptions be written to maximize tool selection accuracy by Claude?",
    options: [
      "Provide clear, detailed descriptions explaining what the tool does, when to use it, parameter constraints, and expected output schemas.",
      "Keep tool descriptions as short as 1 word.",
      "Use obfuscated code names.",
      "Tool descriptions are ignored by the model."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "Claude relies heavily on tool descriptions and parameter schemas to determine when and how to invoke functions accurately."
  },
  {
    id: "tool-13",
    question_text: "In Python SDK, how can Pydantic models be converted automatically into Anthropic tool schemas?",
    options: [
      "Using tool definitions or SDK helpers that serialize Pydantic model JSON schemas into `input_schema` structures.",
      "Pydantic is unsupported.",
      "By casting Pydantic models to plain strings.",
      "By passing raw Python bytecode."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Modern Python SDK integrations leverage `pydantic.BaseModel.model_json_schema()` to effortlessly generate compliant JSON Schema payloads for tools."
  },
  {
    id: "tool-14",
    question_text: "What parameter in `tool_choice` disables tool use entirely for a specific request, even if tools are defined in the request body?",
    options: [
      "tool_choice: { type: 'none' }",
      "tool_choice: false",
      "disable_tools: true",
      "tools: []"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "`tool_choice: { type: 'none' }` prevents Claude from calling any tools during that turn, forcing a standard text response."
  },
  {
    id: "tool-15",
    question_text: "In agentic software design, what is 'Human-in-the-Loop' (HITL) approval pattern for high-stakes tool execution?",
    options: [
      "Intercepting dangerous tool calls (e.g. database drop table, financial wire transfer) before execution, pausing agent execution to request explicit human confirmation.",
      "Having a human write all tool responses manually.",
      "Running code on client laptops instead of cloud servers.",
      "Requiring 2FA codes for every prompt."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Human-in-the-loop patterns pause agent loops when destructive or sensitive tools are proposed, requiring human verification before submitting `tool_result` output."
  },
  {
    id: "tool-16",
    question_text: "What beta header must be supplied when using Computer Use capabilities with Claude 3.5 Sonnet?",
    options: [
      "anthropic-beta: computer-use-2024-10-22",
      "anthropic-beta: gui-automation-v1",
      "anthropic-computer: enabled",
      "x-enable-computer-use: 1"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Claude Model Family",
    explanation: "Computer Use is enabled by providing the HTTP header `anthropic-beta: computer-use-2024-10-22`."
  },
  {
    id: "tool-17",
    question_text: "How should tool result outputs be formatted if a tool returns a massive JSON payload (e.g. 50,000 database rows)?",
    options: [
      "Summarize, truncate, or filter the tool output in client code before returning it to Claude to prevent exceeding context window or degrading reasoning accuracy.",
      "Pass all 50,000 raw rows without filtering.",
      "Convert the JSON to binary hex string.",
      "Drop the connection immediately."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "Best practices for agentic tools dictate truncating or summarizing huge database outputs in client code before sending `tool_result` back to Claude."
  },
  {
    id: "tool-18",
    question_text: "What content block type is contained in `tool_use` objects?",
    options: [
      "`type: 'tool_use'` with `id`, `name`, and `input` parameters.",
      "`type: 'function'` with `arguments` string.",
      "`type: 'action'` with `payload`.",
      "`type: 'call'` with `schema`."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "Anthropic tool calls are formatted as `{ type: 'tool_use', id: '...', name: '...', input: { ... } }`."
  },
  {
    id: "tool-19",
    question_text: "Can tool execution results contain multiple text and image content blocks?",
    options: [
      "Yes, the `content` property of a `tool_result` block can be an array of text, image, or document blocks.",
      "No, tool_result content must be a plain string only.",
      "Only on Bedrock.",
      "Only for computer use."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Messages API & SDK",
    explanation: "`tool_result` content accepts an array of content blocks, making it possible to return combined diagnostic text logs alongside screenshot visual outputs."
  },
  {
    id: "tool-20",
    question_text: "Why is setting `temperature: 0.0` recommended for tool-calling applications?",
    options: [
      "It ensures deterministic, reliable tool parameter generation conforming strictly to JSON Schema rules.",
      "It makes tool execution 10x faster.",
      "It bypasses API rate limits.",
      "It reduces tool pricing."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Messages API & SDK",
    explanation: "Setting temperature to 0.0 stabilizes function schema generation, minimizing tool parameter formatting errors."
  }
];
