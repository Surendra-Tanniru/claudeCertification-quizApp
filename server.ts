import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API client lazily / gracefully
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Healthcheck
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Endpoint to generate custom Claude certification MCQs using Gemini with Advanced Prompt Engineering Techniques
app.post("/api/generate-questions", async (req, res) => {
  try {
    const { topic, difficulty, count = 3, promptTechnique = "chain_of_thought" } = req.body;
    const ai = getAIClient();

    let systemPrompt = "";
    let prompt = "";

    const baseDomainContext = `Key Anthropic technical topics:
- Claude 3.7 Sonnet (Hybrid reasoning, thinking budget, extended thinking)
- Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus
- Messages API (\`/v1/messages\`), streaming, token usage breakdown
- Prompt Engineering: XML tags (\`<context>\`, \`<instructions>\`, \`<example>\`), Prefilling assistant messages, System Prompts, Chain of Thought
- Prompt Caching: \`cache_control: {"type": "ephemeral"}\`, TTL (5 min), minimum token limits (1024 / 2048), cost savings
- Tool Use / Function Calling: tool schema, \`tool_choice\` (\`auto\`, \`any\`, \`tool\`), response formatting
- Enterprise & Security: AWS Bedrock, GCP Vertex AI, Data Privacy policies, Rate Limits, Constitutional AI`;

    if (promptTechnique === "chain_of_thought") {
      systemPrompt = `You are a chief technical certification architect for Anthropic Claude LLM Certification.
You use CHAIN-OF-THOUGHT (CoT) Prompt Engineering to generate high-rigor, developer-focused certification MCQs.

CHAIN-OF-THOUGHT INSTRUCTIONS:
Before generating each question, you MUST perform step-by-step reasoning in the \`cot_reasoning\` property:
1. SPECIFICATION ANALYSIS: Identify exact Anthropic documentation specifications for the topic: "${topic || "Claude Messages API"}".
2. DEVELOPER MISCONCEPTIONS: Pinpoint 2-3 common false assumptions or legacy API habits software engineers make on this topic.
3. DISTRACTOR ARCHITECTURE: Formulate 1 unambiguously correct answer matching official specs, and 3 high-plausibility distractors mapping directly to the identified misconceptions.
4. EXPLANATION DRAFTING: Draft a precise technical rationale citing exact parameters, headers, or token rules.

${baseDomainContext}`;

      prompt = `Using Chain-of-Thought reasoning, generate ${count} ${difficulty || "intermediate"} level certification MCQs on "${topic || "Claude Prompt Engineering and Messages API"}". Provide detailed step-by-step reasoning in \`cot_reasoning\` for each item.`;
    } else if (promptTechnique === "xml_structured") {
      systemPrompt = `<system_instructions>
  <role>Anthropic Technical Certification Architect</role>
  <prompt_engineering_method>XML Tag Structuring</prompt_engineering_method>
  <objective>Generate accurate, challenging certification MCQs strictly based on official Anthropic documentation.</objective>
  <domain_knowledge>
    ${baseDomainContext}
  </domain_knowledge>
  <output_rules>
    <rule>In addition to JSON schema fields, populate \`xml_formatted_output\` with an explicit XML representation of the question block.</rule>
    <rule>Include <mcq><question>...</question><options><opt id="A">...</opt><opt id="B">...</opt><opt id="C">...</opt><opt id="D">...</opt></options><answer_key>...</answer_key><rationale>...</rationale></mcq> in \`xml_formatted_output\`.</rule>
  </output_rules>
</system_instructions>`;

      prompt = `<user_request>
  <topic>${topic || "Claude Prompt Engineering and Messages API"}</topic>
  <difficulty>${difficulty || "intermediate"}</difficulty>
  <count>${count}</count>
  <instruction>Format questions adhering strictly to Anthropic XML tag conventions and structured output schema.</instruction>
</user_request>`;
    } else if (promptTechnique === "prefill_fewshot") {
      systemPrompt = `You are a chief technical certification architect using ASSISTANT PREFILL & FEW-SHOT EXEMPLAR Prompt Engineering.

<few_shot_exemplars>
  <exemplar_1>
    <input>Topic: Prompt Caching TTL, Difficulty: intermediate</input>
    <prefilled_assistant_thought>Analyzing Prompt Caching spec: Default TTL is 5 minutes (300s). Minimum cacheable prompt length is 1024 tokens for Claude 3.5 Sonnet / 3.7 Sonnet, 2048 for Claude 3 Haiku. Cost for cache writes is 1.25x base input, cache reads is 0.10x base input.</prefilled_assistant_thought>
  </exemplar_1>
</few_shot_exemplars>

Apply this prefilling & exemplar methodology to simulate a prefilled assistant thought process in \`cot_reasoning\`.

${baseDomainContext}`;

      prompt = `Using Assistant Prefill & Exemplar techniques, generate ${count} ${difficulty || "intermediate"} level questions on "${topic || "Claude Prompt Engineering and Messages API"}". Prefill a thorough technical thought process in \`cot_reasoning\`.`;
    } else {
      // Standard direct prompt
      systemPrompt = `You are a chief technical certification architect for Anthropic Claude LLM Certification.
Your goal is to generate accurate, challenging, developer-oriented multiple choice questions (MCQs) strictly based on official Anthropic Claude technical documentation.

${baseDomainContext}`;

      prompt = `Generate ${count} ${difficulty || "intermediate"} difficulty level multiple choice questions on the topic: "${topic || "Claude Prompt Engineering and Messages API"}". Ensure only 1 option is objectively correct and distractors are realistic.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question_text: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correct_option_index: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              difficulty_level: { type: Type.STRING },
              category: { type: Type.STRING },
              code_snippet: { type: Type.STRING },
              cot_reasoning: { type: Type.STRING },
              xml_formatted_output: { type: Type.STRING },
            },
            required: [
              "question_text",
              "options",
              "correct_option_index",
              "explanation",
              "difficulty_level",
            ],
          },
        },
      },
    });

    const questionsText = response.text;
    if (!questionsText) {
      return res.status(500).json({ error: "Failed to generate questions text from AI." });
    }

    let parsedQuestions = JSON.parse(questionsText);
    // Attach promptTechniqueUsed
    parsedQuestions = parsedQuestions.map((q: any) => ({
      ...q,
      prompt_technique_used: promptTechnique,
    }));

    res.json({ success: true, questions: parsedQuestions });
  } catch (error: any) {
    console.error("Error generating questions:", error);
    res.status(500).json({
      error: error.message || "An error occurred while generating questions.",
    });
  }
});

// Endpoint to explain any Anthropic Claude concept in depth
app.post("/api/explain-concept", async (req, res) => {
  try {
    const { question, topic, userCode } = req.body;
    const ai = getAIClient();

    const prompt = `As an expert Anthropic Educator and Senior LLM Engineer, provide a clear, comprehensive, highly accurate technical explanation for the following user query about Claude & Anthropic documentation:

Question/Topic: ${question}
Context/Category: ${topic || "Claude LLM Architecture"}
${userCode ? `User Code/Snippet Context:\n\`\`\`\n${userCode}\n\`\`\`` : ""}

Format your response with:
1. Core Concept Summary
2. Official Anthropic Best Practice / Technical Architecture
3. Code / SDK Example (TypeScript or Python or Messages API JSON payload)
4. Key Pitfalls & Pro Tips for Certification`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an official Anthropic Claude Developer Advocate and Certification Tutor. Be authoritative, precise, and practical.",
      },
    });

    res.json({ success: true, explanation: response.text });
  } catch (error: any) {
    console.error("Error explaining concept:", error);
    res.status(500).json({
      error: error.message || "An error occurred while explaining concept.",
    });
  }
});

// Start Express + Vite Middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Claude Certification Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
