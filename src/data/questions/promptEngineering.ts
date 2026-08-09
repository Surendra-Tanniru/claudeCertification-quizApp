import { ClaudeQuestion } from "../../types";

export const promptEngineeringQuestions: ClaudeQuestion[] = [
  {
    id: "peng-1",
    question_text: "Why does Anthropic strongly recommend wrapping distinct contextual sections in custom XML tags (e.g., <documents>, <instructions>, <user_input>) when prompting Claude?",
    options: [
      "XML tags provide clear semantic boundaries that prevent context contamination and drastically reduce prompt injection vulnerabilities.",
      "Claude was trained exclusively on XML and cannot understand JSON or Markdown.",
      "XML tags bypass token counting limits.",
      "XML tags automatically trigger prompt caching."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: "<system>\nYou are an expert auditor. Analyze the following contract:\n<contract>\n[CONTRACT_TEXT_HERE]\n</contract>\nAnswer strictly using facts from <contract>.\n</system>",
    explanation: "XML tags delineate prompt structure cleanly. Claude is heavily fine-tuned to recognize XML tag boundaries, keeping instructions isolated from user data."
  },
  {
    id: "peng-2",
    question_text: "What technique is known as 'Assistant Response Prefilling', and how is it used in Anthropic API requests?",
    options: [
      "Providing a partial content string in the last 'assistant' message turn to guide the exact starting format of Claude's generation.",
      "Preloading responses in local browser memory.",
      "Writing responses manually before sending the request.",
      "Filling in form inputs on web pages."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: "messages = [\n  {\"role\": \"user\", \"content\": \"Extract summary in JSON format.\"},\n  {\"role\": \"assistant\", \"content\": \"{\\n  \\\"summary\\\":\"}\n]",
    explanation: "Assistant prefilling steers output structure by starting the assistant turn with desired syntax (e.g. opening brace or bracket), bypassing preamble conversational chatter."
  },
  {
    id: "peng-3",
    question_text: "What is the effect of telling Claude 'Do NOT use jargon' without providing positive alternative instructions?",
    options: [
      "Negative constraints alone can cause confusion; pairing negative constraints with clear positive guidance ('Use plain language accessible to an 8th-grade reader') yields far superior results.",
      "Claude will stop responding entirely.",
      "Claude will generate output in Latin.",
      "It makes responses 50% shorter automatically."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Anthropic prompt engineering guidelines emphasize that telling a model what NOT to do works best when paired with explicit positive instructions showing what TO do."
  },
  {
    id: "peng-4",
    question_text: "How does Chain-of-Thought (CoT) prompting improve Claude's performance on complex math and multi-step logic problems?",
    options: [
      "Asking Claude to 'Think step by step before providing your final answer' inside <thinking> tags allows intermediate token computations to guide logical deduction.",
      "CoT lowers the price per token.",
      "CoT forces Claude to execute Python code automatically.",
      "CoT increases GPU clock speeds."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: "<instructions>\nBefore giving your final decision, write out your reasoning step-by-step inside <thinking> tags.\nThen place your final answer inside <answer> tags.\n</instructions>",
    explanation: "LLMs compute sequence likelihoods token-by-token. Forcing intermediate reasoning steps inside <thinking> tags lets the model compute facts before generating final conclusions."
  },
  {
    id: "peng-5",
    question_text: "When implementing Few-Shot prompting for Claude, what is the optimal format according to Anthropic documentation?",
    options: [
      "Wrap exemplars inside <examples> and <example> XML tags, providing clear <input> and <output> pairs.",
      "Pass examples as CSV spreadsheets in system prompt.",
      "Include 50 examples in the URL path.",
      "Put examples in a separate text file on S3."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    code_snippet: "<examples>\n  <example>\n    <input>Convert '2025-02-19' to ISO timestamp.</input>\n    <output>2025-02-19T00:00:00Z</output>\n  </example>\n</examples>",
    explanation: "Structuring few-shot examples inside <examples><example><input>...</input><output>...</output></example></examples> establishes explicit pattern matching for Claude."
  },
  {
    id: "peng-6",
    question_text: "How should long context documents (e.g. 50k token legal contracts) be placed relative to instructions in a prompt for maximum accuracy?",
    options: [
      "Place reference documents at the TOP of the prompt inside XML tags, and place specific instructions / questions at the BOTTOM.",
      "Place instructions at the very top and documents at the bottom.",
      "Interleave instructions inside document paragraphs.",
      "Instruction placement makes zero difference."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Anthropic empirical benchmarks show putting reference data at the top (e.g. <documents>...</documents>) and specific user questions/instructions at the bottom improves recall accuracy."
  },
  {
    id: "peng-7",
    question_text: "What is the purpose of role prompting (e.g., 'You are a Principal Cyber Security Architect with 20 years experience') in system prompts?",
    options: [
      "It primes the model's latent weights toward domain-specific technical vocabulary, risk perspectives, and analytical depth.",
      "It grants admin privileges to external server infrastructure.",
      "It bypasses all corporate billing quotas.",
      "It disables safety filters."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Assigning an explicit persona or professional role grounds Claude in the technical style, domain vocabulary, and implicit assumptions appropriate for that domain."
  },
  {
    id: "peng-8",
    question_text: "How can prompt engineers prevent conversational chatter ('Here is the JSON you requested:') when asking for structured code outputs?",
    options: [
      "Combine XML output tags (<json>...</json>) with Assistant response prefilling starting with opening brace or JSON brackets.",
      "Increase temperature to 1.0.",
      "Use all caps instructions.",
      "Repeatedly type 'NO CHATTER'."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Pairing XML output delimiters with Assistant message prefilling (e.g., starting assistant text with an opening brace) reliably eliminates preamble conversational prose."
  },
  {
    id: "peng-9",
    question_text: "In prompt injection defense, what is the 'Indirect Prompt Injection' threat vector?",
    options: [
      "When untrusted external data processed by Claude (e.g. scraped web page, customer email, PDF document) contains malicious instructions targeting the AI agent.",
      "When a developer types an invalid API key.",
      "When a user attacks the physical server router.",
      "When a database query runs out of RAM."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Indirect prompt injection occurs when third-party context ingested by the AI (like an uploaded resume or fetched webpage) contains hidden malicious commands intended to hijack agent behavior."
  },
  {
    id: "peng-10",
    question_text: "How can developers instruct Claude to handle cases where information is MISSING from reference context documents?",
    options: [
      "Explicitly specify in prompt: 'If the answer cannot be determined strictly from <context>, respond with \"INSUFFICIENT_DATA\" rather than guessing.'",
      "Rely on model defaults.",
      "Set temperature to 0.9.",
      "Provide incorrect dummy answers in context."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Providing an explicit fallback string instruction for missing data prevents hallucinations by giving Claude a designated path when facts are absent."
  },
  {
    id: "peng-11",
    question_text: "What benefit does Anthropic's 'Prompt Generator' tool (in Console Workbench) provide to developer teams?",
    options: [
      "It converts high-level natural language intent into optimized, production-ready system prompts complete with XML tags, variable placeholders, and edge case handling.",
      "It automatically writes Python code to call the API.",
      "It generates random API keys.",
      "It calculates monthly invoice costs."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Anthropic's Metaprompt / Prompt Generator takes basic descriptions and turns them into well-structured, production-grade prompts leveraging Anthropic best practices."
  },
  {
    id: "peng-12",
    question_text: "When asking Claude to evaluate or grade student code essays, what technique ensures fair and consistent scoring?",
    options: [
      "Provide an explicit evaluation rubric inside <rubric> tags and require Claude to output criteria-by-criteria justification inside <rationale> tags before giving the score.",
      "Ask for a single letter grade with no explanation.",
      "Set temperature to 1.0.",
      "Grade 10 essays in a single prompt without tags."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Providing explicit scoring criteria inside <rubric> tags and requiring intermediate scoring rationales ensures objective, transparent evaluation."
  },
  {
    id: "peng-13",
    question_text: "What is 'System Prompt Metaprompting' in enterprise Claude prompt engineering?",
    options: [
      "Using Claude itself to draft, test, refactor, and optimize system prompts for downstream task execution.",
      "Writing prompts in C++ instead of English.",
      "Connecting two different LLMs together via RPC.",
      "Storing prompts in DNS records."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Metaprompting involves prompting Claude with structured instructions to craft or optimize target prompts for specific enterprise workflows."
  },
  {
    id: "peng-14",
    question_text: "Why is placing closing XML tags in instructions (e.g., 'Output your rationale inside <reasoning></reasoning> tags') effective?",
    options: [
      "It gives Claude unambiguous start and end targets for parsing, making automated client regex/parser extraction trivial.",
      "It reduces token consumption by half.",
      "It automatically validates JSON schemas.",
      "It forces streaming mode."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Explicit matching XML tag pairs (<tag>...</tag>) allow clean output segmentation that client code can reliably parse using standard DOM/regex matchers."
  },
  {
    id: "peng-15",
    question_text: "How does temperature selection interact with structured JSON output generation?",
    options: [
      "Setting temperature to 0.0 minimizes output randomness, reducing likelihood of syntax errors or schema deviations during JSON parsing.",
      "High temperature (1.0) improves JSON validity.",
      "Temperature has no effect on JSON syntax.",
      "JSON generation requires temperature 2.0."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "For deterministic, rule-bound tasks like JSON generation, setting temperature to 0.0 ensures tight adherence to formatting constraints."
  },
  {
    id: "peng-16",
    question_text: "What is the recommended method for formatting multi-document context in a Retrieval-Augmented Generation (RAG) system with Claude?",
    options: [
      "Wrap each retrieved document in a <document index='N'> tag containing <source> and <document_content> tags.",
      "Concatenate all documents into a single comma-separated line.",
      "Pass document IDs in HTTP headers.",
      "Convert documents to binary hex."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    code_snippet: "<documents>\n  <document index=\"1\">\n    <source>api_docs_v2.md</source>\n    <document_content>...</document_content>\n  </document>\n  <document index=\"2\">\n    <source>security_policy.pdf</source>\n    <document_content>...</document_content>\n  </document>\n</documents>",
    explanation: "Indexing RAG documents inside nested <documents><document index='N'> XML containers enables Claude to cite exact document sources accurately in its answers."
  },
  {
    id: "peng-17",
    question_text: "In prompt engineering, what is 'Multimodal Prompting' best practice for Claude 3.5 Sonnet?",
    options: [
      "Reference image content explicitly in text instructions (e.g. 'Compare the chart in Image 1 with the table in Image 2').",
      "Pass images without any text instructions.",
      "Convert images to ASCII art text strings.",
      "Vision models cannot read text instructions."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "When providing multiple visual inputs, explicitly referencing them in text instructions ('Image 1', 'Image 2') guides Claude's comparative analysis."
  },
  {
    id: "peng-18",
    question_text: "How should long prompts be tested during development to ensure robustness?",
    options: [
      "Test across edge-case inputs, malformed user queries, boundary lengths, and adversarial injection attempts using automated evaluation datasets.",
      "Test once with 'Hello World'.",
      "Only test on mobile browsers.",
      "Check token counts without running API calls."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Prompt Engineering",
    explanation: "Rigorous prompt engineering involves establishing test suites (evals) that evaluate accuracy, formatting adherence, and injection resistance across diverse inputs."
  },
  {
    id: "peng-19",
    question_text: "What is the function of the <thinking> tag convention when prompting Claude for complex analysis?",
    options: [
      "It provides a dedicated sandbox for scratchpad mental notes that can be parsed or hidden before presenting final user-facing text.",
      "It triggers server GPU overclocking.",
      "It encrypts prompt text.",
      "It forces the response to be rendered in bold."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "The <thinking> scratchpad convention gives Claude space to formulate intermediate steps without polluting final answer output."
  },
  {
    id: "peng-20",
    question_text: "When asking Claude to write code, how can you ensure the output includes full, production-ready code without placeholders (e.g. '// TODO: implement here')?",
    options: [
      "Explicitly specify in prompt: 'Output complete, functional code. Do NOT use placeholders, stubs, or skipped implementation comments.'",
      "Set temperature to 0.9.",
      "Ask Claude in Spanish.",
      "Limit max_tokens to 100."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Prompt Engineering",
    explanation: "Explicit anti-placeholder instructions prevent Claude from taking shortcuts when generating long code files."
  }
];
