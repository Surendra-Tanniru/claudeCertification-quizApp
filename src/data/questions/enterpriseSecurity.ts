import { ClaudeQuestion } from "../../types";

export const enterpriseSecurityQuestions: ClaudeQuestion[] = [
  {
    id: "esec-1",
    question_text: "Does Anthropic use customer data submitted via the commercial Messages API to train foundation models?",
    options: [
      "No. By default, Anthropic does NOT train foundation models on customer prompts, completions, or data submitted through commercial API endpoints.",
      "Yes, all API data is used for model training.",
      "Yes, but only vision images.",
      "Only for free tier accounts."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Anthropic's commercial privacy commitment guarantees that data sent via commercial API endpoints is never used to train foundation models."
  },
  {
    id: "esec-2",
    question_text: "When deploying Claude 3.5 Sonnet on AWS Bedrock, how is authentication and authorization managed?",
    options: [
      "Using standard AWS Identity and Access Management (IAM) roles, policies, and AWS credentials.",
      "Using Anthropic API keys sent to AWS endpoints.",
      "Using basic HTTP auth passwords.",
      "No authentication is required on AWS."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    code_snippet: `import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({ region: "us-east-1" });`,
    explanation: "Claude on AWS Bedrock operates entirely within AWS security boundaries, authenticated via standard AWS IAM credentials, IAM policies, and SigV4 signing."
  },
  {
    id: "esec-3",
    question_text: "What model ID format is used to invoke Claude 3.5 Sonnet v2 on AWS Bedrock?",
    options: [
      "us.anthropic.claude-3-5-sonnet-20241022-v2:0 (or anthropic.claude-3-5-sonnet-20241022-v2:0)",
      "arn:aws:claude:sonnet-3.5",
      "bedrock-claude-v2",
      "aws.claude-sonnet.latest"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "AWS Bedrock model identifiers use domain-prefixed strings (e.g. `us.anthropic.claude-3-5-sonnet-20241022-v2:0` for cross-region inference profile IDs)."
  },
  {
    id: "esec-4",
    question_text: "When accessing Claude models on Google Cloud Vertex AI, what authentication mechanism is required?",
    options: [
      "Google Cloud service account OAuth2 Bearer tokens generated via Google Auth libraries.",
      "Anthropic API keys.",
      "AWS Access Keys.",
      "SSH Key Pairs."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    code_snippet: `import { GoogleAuth } from 'google-auth-library';

const auth = new GoogleAuth({
  scopes: 'https://www.googleapis.com/auth/cloud-platform'
});`,
    explanation: "GCP Vertex AI enforces standard GCP IAM security. API calls to Anthropic model endpoints on Vertex AI use Google service account OAuth2 tokens."
  },
  {
    id: "esec-5",
    question_text: "What compliance certification demonstrates that Anthropic maintains rigorous operational security, availability, and data confidentiality controls verified by third-party auditors?",
    options: [
      "SOC 2 Type II compliance audit report",
      "PCI-DSS Level 4",
      "ISO 9001 Quality Certificate",
      "FedRAMP Low non-audit status"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Anthropic completes annual SOC 2 Type II audits evaluating Security, Availability, and Confidentiality trust services criteria."
  },
  {
    id: "esec-6",
    question_text: "How can healthcare organizations build HIPAA-compliant applications using Anthropic Claude?",
    options: [
      "By signing a Business Associate Agreement (BAA) with Anthropic (or deploying via AWS Bedrock / GCP Vertex AI under cloud BAAs) and handling PHI appropriately.",
      "HIPAA compliance is impossible on public cloud.",
      "By encrypting API keys with base64.",
      "By enabling temperature 0.0."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Enterprise customers processing Protected Health Information (PHI) can execute BAAs directly with Anthropic or leverage AWS/GCP cloud provider BAAs."
  },
  {
    id: "esec-7",
    question_text: "What rate limit metric tracks maximum input token throughput per minute on Anthropic API accounts?",
    options: [
      "ITPM (Input Tokens Per Minute)",
      "RPM (Requests Per Month)",
      "OTPM (Output Tokens Per Millisecond)",
      "BPS (Bytes Per Second)"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Anthropic rate limits track Requests Per Minute (RPM), Tokens Per Minute (TPM), Input Tokens Per Minute (ITPM), and Output Tokens Per Minute (OTPM)."
  },
  {
    id: "esec-8",
    question_text: "What HTTP status code is returned when an account exceeds its configured rate limits or concurrent request quotas?",
    options: [
      "429 Too Many Requests",
      "401 Unauthorized",
      "403 Forbidden",
      "500 Internal Error"
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "HTTP status 429 (`rate_limit_error`) signifies that request, token, or concurrency quotas have been exceeded."
  },
  {
    id: "esec-9",
    question_text: "What is the recommended retry strategy when encountering 429 Rate Limit or 529 Overloaded errors?",
    options: [
      "Exponential backoff with randomized jitter (e.g., initial wait 1s, doubling up to max retry cap, with small random offset).",
      "Immediate retry in a tight while loop without delay.",
      "Abort immediately and terminate application.",
      "Send 100 parallel requests simultaneously."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Exponential backoff with jitter spreads retry attempts over time, allowing server capacity to recover without overwhelming the API."
  },
  {
    id: "esec-10",
    question_text: "In the Anthropic Console, how do 'Workspaces' help enterprise organizations manage environment security and access control?",
    options: [
      "Workspaces isolate API keys, team member access roles, spend limits, and rate limit tiers across distinct environments (e.g. Development, Staging, Production).",
      "Workspaces partition hardware GPUs.",
      "Workspaces automatically write code.",
      "Workspaces translate text to French."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Anthropic Workspaces allow administrators to segregate team permissions, billing controls, and API keys between projects or environments."
  },
  {
    id: "esec-11",
    question_text: "What is Constitutional AI, the training methodology developed by Anthropic?",
    options: [
      "A training framework where human-written behavioral principles (a 'constitution') guide AI self-critique, alignment, and safety evaluation during training.",
      "A law passed by US Congress.",
      "An automated legal document generator.",
      "A hardware firewall installed in data centers."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Constitutional AI trains models to adhere to ethical principles by using a set of explicit behavioral rules to critique and refine responses during training."
  },
  {
    id: "esec-12",
    question_text: "How does Anthropic handle data encryption for API request traffic in transit and at rest?",
    options: [
      "Data in transit is encrypted using TLS 1.2+ (HTTPS), and data at rest is encrypted using AES-256 standard encryption.",
      "Data is sent unencrypted over HTTP.",
      "Only user passwords are encrypted.",
      "Encryption is optional for commercial plans."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "All communication with Anthropic API endpoints uses TLS 1.2+ transport security, and stored system artifacts are encrypted at rest with AES-256."
  },
  {
    id: "esec-13",
    question_text: "In AWS Bedrock, what feature allows developers to apply custom PII masking, safety guardrails, and content filtering across Claude models?",
    options: [
      "Amazon Bedrock Guardrails",
      "AWS CloudWatch Alarms",
      "AWS Lambda Layers",
      "Amazon DynamoDB Streams"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Amazon Bedrock Guardrails enables organizations to apply customized content filters, word blocklists, and PII redaction rules to Claude requests."
  },
  {
    id: "esec-14",
    question_text: "What header is returned in Anthropic API responses to convey remaining rate limit token allowances?",
    options: [
      "anthropic-ratelimit-requests-remaining and anthropic-ratelimit-tokens-remaining",
      "x-rate-left",
      "quota-remaining-count",
      "server-capacity-header"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "API response headers include `anthropic-ratelimit-requests-remaining`, `anthropic-ratelimit-tokens-remaining`, and reset timestamps."
  },
  {
    id: "esec-15",
    question_text: "What data retention policy applies to standard commercial Anthropic API log data by default?",
    options: [
      "API request data is retained for up to 30 days solely for security monitoring and trust & safety audits, then deleted (with Zero Data Retention options for qualified enterprises).",
      "Data is retained permanently for public search.",
      "Data is deleted within 1 millisecond.",
      "Data is backed up on public GitHub repositories."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Standard commercial API log data is held securely for 30 days to detect abuse, after which it is deleted. Zero Data Retention (ZDR) is available for eligible enterprises."
  },
  {
    id: "esec-16",
    question_text: "Which IAM permission is required in AWS to call Claude models via Bedrock Converse API?",
    options: [
      "bedrock:InvokeModel and bedrock:InvokeModelWithResponseStream",
      "s3:GetObject",
      "ec2:RunInstances",
      "iam:CreateUser"
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Calling Claude on AWS Bedrock requires IAM permissions for `bedrock:InvokeModel` (for non-streaming) and `bedrock:InvokeModelWithResponseStream` (for streaming)."
  },
  {
    id: "esec-17",
    question_text: "In GCP Vertex AI, what region endpoint structure is used to route requests to Anthropic models hosted in the US?",
    options: [
      "https://us-central1-aiplatform.googleapis.com/v1/projects/{PROJECT_ID}/locations/us-central1/publishers/anthropic/models/{MODEL_ID}:streamRawPredict",
      "https://api.anthropic.com/gcp",
      "https://vertex.google.com/claude",
      "https://cloud.google.com/ai/claude3"
    ],
    correct_option_index: 0,
    difficulty_level: "advanced",
    category: "Enterprise & Security",
    explanation: "Vertex AI uses Google Cloud publisher endpoints structured under regional AI Platform locations (`us-central1-aiplatform.googleapis.com`)."
  },
  {
    id: "esec-18",
    question_text: "How should API keys be secured in client-side web applications?",
    options: [
      "API keys must NEVER be embedded in browser code; all requests should proxy through a secure backend server that manages key storage.",
      "Store API keys in LocalStorage.",
      "Embed API keys in public React components.",
      "Encode API keys in base64 in HTML meta tags."
    ],
    correct_option_index: 0,
    difficulty_level: "beginner",
    category: "Enterprise & Security",
    explanation: "Exposing API keys in client-side JavaScript allows unauthorized users to extract and abuse keys. All API calls must route through backend proxies."
  },
  {
    id: "esec-19",
    question_text: "What is Zero Data Retention (ZDR) in Anthropic enterprise security agreements?",
    options: [
      "A custom security tier where Anthropic logs zero request or response data to persistent disk, processing requests purely in transient memory.",
      "A policy where users cannot save files.",
      "A feature that deletes database backups.",
      "A discount program for open-source developers."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Zero Data Retention ensures request payloads and completions exist only in volatile server memory during generation, leaving no logs on disk."
  },
  {
    id: "esec-20",
    question_text: "How does AWS Bedrock cross-region inference profiles improve uptime for Claude deployments?",
    options: [
      "By dynamically routing traffic across multiple AWS geographical regions during peak demand spikes to maximize throughput and bypass single-region quotas.",
      "By backing up databases to local hard drives.",
      "By translating text into 50 languages automatically.",
      "By lowering electricity usage in data centers."
    ],
    correct_option_index: 0,
    difficulty_level: "intermediate",
    category: "Enterprise & Security",
    explanation: "Bedrock cross-region inference profiles automatically balance request volume across regional clusters (e.g., us-east-1, us-west-2), boosting resilience and capacity."
  }
];
