import {
  Code,
  Star,
  History,
  Palette,
  Layers,
  Settings,
  Terminal,
  Hash,
  Shield,
  FileText,
  Binary,
  Calendar,
  Sparkles,
  Clock,
  Key,
  Search,
} from "lucide-react";

export interface Tool {
  slug: string;
  name: string;
  category: string;
  path: string;
  description: string;
}

export const tools: Tool[] = [
  // Formatters & Converters
  {
    slug: "json-formatter",
    name: "JSON Formatter & Validator",
    category: "Formatters & Converters",
    path: "/tools/json-formatter",
    description: "Format, validate, and inspect JSON payloads with error pinpointing.",
  },
  {
    slug: "sql-formatter",
    name: "SQL Formatter",
    category: "Formatters & Converters",
    path: "/tools/sql-formatter",
    description: "Pretty print and standardize SQL queries across dialects.",
  },
  {
    slug: "html-formatter",
    name: "HTML Formatter",
    category: "Formatters & Converters",
    path: "/tools/html-formatter",
    description: "Clean up and beautify messy HTML markup structures.",
  },
  {
    slug: "xml-formatter",
    name: "XML Formatter",
    category: "Formatters & Converters",
    path: "/tools/xml-formatter",
    description: "Format and indent XML documents for clear readability.",
  },
  {
    slug: "yaml-formatter",
    name: "YAML Formatter & Validator",
    category: "Formatters & Converters",
    path: "/tools/yaml-formatter",
    description: "Validate syntax and format YAML configuration files.",
  },
  {
    slug: "csv-viewer-converter",
    name: "CSV Viewer & Converter",
    category: "Formatters & Converters",
    path: "/tools/csv-viewer-converter",
    description: "View CSV datasets in interactive tables and convert to JSON/Markdown.",
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder/Decoder",
    category: "Formatters & Converters",
    path: "/tools/base64-encoder-decoder",
    description: "Encode text and files to Base64 or decode back securely.",
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder/Decoder",
    category: "Formatters & Converters",
    path: "/tools/url-encoder-decoder",
    description: "Percent-encode or decode URL strings and query parameters.",
  },
  {
    slug: "unix-timestamp-epoch-converter",
    name: "Unix Timestamp & Epoch Converter",
    category: "Formatters & Converters",
    path: "/tools/unix-timestamp-epoch-converter",
    description: "Convert epoch timestamps to human-readable dates and vice-versa.",
  },

  // Security & Cryptography
  {
    slug: "hash-generator",
    name: "Hash Generator",
    category: "Security & Cryptography",
    path: "/tools/hash-generator",
    description: "Generate MD5, SHA-256, SHA-512, and HMAC cryptographic hashes.",
  },
  {
    slug: "hash-verifier",
    name: "Hash Verifier",
    category: "Security & Cryptography",
    path: "/tools/hash-verifier",
    description: "Compare and verify cryptographic file or text checksums.",
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    category: "Security & Cryptography",
    path: "/tools/jwt-decoder",
    description: "Inspect JSON Web Token headers, payloads, and signatures.",
  },
  {
    slug: "uuid-password-generator",
    name: "UUID & Password Generator",
    category: "Security & Cryptography",
    path: "/tools/uuid-password-generator",
    description: "Generate cryptographically secure random passwords and UUIDs (v1/v4).",
  },

  // Generators & Builders
  {
    slug: "meta-tag-generator",
    name: "Meta Tag Generator & Social Preview",
    category: "Generators & Builders",
    path: "/tools/meta-tag-generator",
    description: "Create optimized SEO meta tags and social media cards with live preview.",
  },
  {
    slug: "robots-txt-generator",
    name: "Robots.txt Generator",
    category: "Generators & Builders",
    path: "/tools/robots-txt-generator",
    description: "Build robust crawler rules and robots.txt files for search engines.",
  },
  {
    slug: "sitemap-xml-generator",
    name: "Sitemap XML Generator",
    category: "Generators & Builders",
    path: "/tools/sitemap-xml-generator",
    description: "Generate XML sitemaps for website indexing and SEO.",
  },
  {
    slug: "cron-expression-builder",
    name: "Cron Expression Builder",
    category: "Generators & Builders",
    path: "/tools/cron-expression-builder",
    description: "Build, test, and understand cron schedules with plain English descriptions.",
  },
  {
    slug: "css-shadow-gradient-generator",
    name: "CSS Box Shadow & Gradient Generator",
    category: "Generators & Builders",
    path: "/tools/css-shadow-gradient-generator",
    description: "Design custom CSS box shadows and gradients with live visual preview.",
  },
  {
    slug: "case-converter-lorem-ipsum-generator",
    name: "Case Converter & Lorem Ipsum Generator",
    category: "Generators & Builders",
    path: "/tools/case-converter-lorem-ipsum-generator",
    description: "Transform text casing (camelCase, snake_case, etc.) and generate placeholder text.",
  },

  // Network & APIs
  {
    slug: "http-header-viewer",
    name: "HTTP Header Inspector",
    category: "Network & APIs",
    path: "/tools/http-header-viewer",
    description: "Inspect incoming and outgoing HTTP request/response headers.",
  },
  {
    slug: "websocket-tester",
    name: "WebSocket Tester",
    category: "Network & APIs",
    path: "/tools/websocket-tester",
    description: "Connect to WebSocket servers, send messages, and monitor real-time frames.",
  },

  // Inspection & Visualizers
  {
    slug: "markdown-live-preview",
    name: "Markdown Live Preview",
    category: "Inspection & Visualizers",
    path: "/tools/markdown-live-preview",
    description: "Write Markdown and preview rendered HTML output side-by-side.",
  },
  {
    slug: "svg-optimizer-viewer",
    name: "SVG Optimizer & Viewer",
    category: "Inspection & Visualizers",
    path: "/tools/svg-optimizer-viewer",
    description: "Optimize SVG markup, minify file size, and inspect vector graphics.",
  },
  {
    slug: "color-picker",
    name: "Color Picker & Palette Generator",
    category: "Inspection & Visualizers",
    path: "/tools/color-picker",
    description: "Pick colors, convert between HEX/RGB/HSL, and generate harmonious palettes.",
  },
  {
    slug: "regex-tester-generator",
    name: "Regex Tester & Matcher",
    category: "Inspection & Visualizers",
    path: "/tools/regex-tester-generator",
    description: "Test regular expressions against test strings with real-time match highlighting.",
  },
  {
    slug: "sql-playground",
    name: "SQL Playground",
    category: "Inspection & Visualizers",
    path: "/tools/sql-playground",
    description: "Write, test, and execute SQL queries against simulated relational tables.",
  },
];

export function toolsByCategory(): Record<string, Tool[]> {
  const map: Record<string, Tool[]> = {};
  for (const tool of tools) {
    if (!map[tool.category]) {
      map[tool.category] = [];
    }
    map[tool.category].push(tool);
  }
  return map;
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase();
  return tools.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
  );
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}