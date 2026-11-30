import {
  Code, Star, History, Palette, Layers, Settings, Terminal, Hash, Shield, FileText, Binary, Calendar, Sparkles, Clock, Key, Search,
  Type, // For Case Converter
  AlignLeft, // For Lorem Ipsum
  Image, // For Base64 Image
  Database, // For SQL Playground
} from 'lucide-react';

export interface Tool {
  slug: string;
  name: string;
  category: string;
  path: string;
  description: string;
}

export const tools: Tool[] = [
  // Favorites & History
  {
    slug: 'favorites',
    name: 'Favorites',
    category: 'General',
    path: '/tools/favorites',
    description: 'Your most loved and frequently used tools.',
  },
  {
    slug: 'history',
    name: 'History',
    category: 'General',
    path: '/tools/history',
    description: 'Recently used tools for quick access.',
  },

  // Converters & Encoders
  {
    slug: 'base64-encoder-decoder',
    name: 'Base64 Encoder / Decoder',
    category: 'Converters & Encoders',
    path: '/tools/base64-encoder-decoder',
    description: 'Encode and decode Base64 strings.',
  },
  {
    slug: 'base64-image-encoder-decoder',
    name: 'Base64 Image Encoder / Decoder',
    category: 'Converters & Encoders',
    path: '/tools/base64-image-encoder-decoder',
    description: 'Encode and decode images to/from Base64.',
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder / Decoder',
    category: 'Converters & Encoders',
    path: '/tools/url-encoder-decoder',
    description: 'Encode and decode URLs.',
  },
  {
    slug: 'unix-timestamp-epoch-converter',
    name: 'Unix Timestamp & Epoch Converter',
    category: 'Converters & Encoders',
    path: '/tools/unix-timestamp-epoch-converter',
    description: 'Convert Unix timestamps to human-readable dates and vice versa.',
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    category: 'Converters & Encoders',
    path: '/tools/day-7-implement-case-converter-lorem-ipsum-generator-tools',
    description: 'Convert text between different cases (e.g., camelCase, snake_case).',
  },

  // Generators
  {
    slug: 'hash-generator',
    name: 'Hash Generator',
    category: 'Generators',
    path: '/tools/hash-generator',
    description: 'Generate various hash checksums (MD5, SHA1, SHA256, etc.).',
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    category: 'Generators',
    path: '/tools/day-6-implement-uuid-password-generator-tools',
    description: 'Generate universally unique identifiers (UUIDs).',
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    category: 'Generators',
    path: '/tools/day-6-implement-uuid-password-generator-tools',
    description: 'Create strong, random passwords.',
  },
  {
    slug: 'cron-expression-builder',
    name: 'Cron Expression Builder',
    category: 'Generators',
    path: '/tools/cron-expression-builder',
    description: 'Build and visualize cron job schedules.',
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    category: 'Generators',
    path: '/tools/day-7-implement-case-converter-lorem-ipsum-generator-tools',
    description: 'Generate placeholder text for your designs.',
  },
  {
    slug: 'meta-tag-generator',
    name: 'Meta Tag Generator',
    category: 'Generators',
    path: '/tools/meta-tag-generator',
    description: 'Generate essential meta tags for SEO and social media.',
  },
  {
    slug: 'robots-txt-generator',
    name: 'Robots.txt Generator',
    category: 'Generators',
    path: '/tools/robots-txt-generator',
    description: 'Create a robots.txt file to manage crawler access.',
  },
  {
    slug: 'sitemap-xml-generator',
    name: 'Sitemap XML Generator',
    category: 'Generators',
    path: '/tools/sitemap-xml-generator',
    description: 'Generate an XML sitemap for your website.',
  },
  {
    slug: 'css-shadow-generator',
    name: 'CSS Shadow Generator',
    category: 'Generators',
    path: '/tools/day-4-implement-css-shadow-gradient-generator-tools',
    description: 'Generate complex CSS box and text shadows.',
  },
  {
    slug: 'css-gradient-generator',
    name: 'CSS Gradient Generator',
    category: 'Generators',
    path: '/tools/day-4-implement-css-shadow-gradient-generator-tools',
    description: 'Create beautiful CSS gradients with ease.',
  },

  // Formatters
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    category: 'Formatters',
    path: '/tools/json-formatter',
    description: 'Beautify or minify JSON data.',
  },
  {
    slug: 'xml-formatter',
    name: 'XML Formatter',
    category: 'Formatters',
    path: '/tools/xml-formatter',
    description: 'Beautify or minify XML data.',
  },
  {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    category: 'Formatters',
    path: '/tools/html-formatter',
    description: 'Beautify or minify HTML markup.',
  },
  {
    slug: 'sql-formatter',
    name: 'SQL Formatter',
    category: 'Formatters',
    path: '/tools/sql-formatter',
    description: 'Format SQL queries for readability.',
  },
  {
    slug: 'yaml-formatter',
    name: 'YAML Formatter',
    category: 'Formatters',
    path: '/tools/yaml-formatter',
    description: 'Beautify or minify YAML data.',
  },
  {
    slug: 'csv-viewer-converter',
    name: 'CSV Viewer / Converter',
    category: 'Formatters',
    path: '/tools/csv-viewer-converter',
    description: 'View and convert CSV data.',
  },

  // Web Utilities
  {
    slug: 'http-header-viewer',
    name: 'HTTP Header Viewer',
    category: 'Web Utilities',
    path: '/tools/http-header-viewer',
    description: 'Inspect HTTP headers of any URL.',
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    category: 'Web Utilities',
    path: '/tools/jwt-decoder',
    description: 'Decode and inspect JSON Web Tokens.',
  },
  {
    slug: 'websocket-tester',
    name: 'WebSocket Tester',
    category: 'Web Utilities',
    path: '/tools/websocket-tester',
    description: 'Test WebSocket connections and send/receive messages.',
  },
  {
    slug: 'regex-tester-generator',
    name: 'Regex Tester & Generator',
    category: 'Web Utilities',
    path: '/tools/regex-tester-generator',
    description: 'Test and generate regular expressions.',
  },
  {
    slug: 'markdown-live-preview',
    name: 'Markdown Live Preview',
    category: 'Web Utilities',
    path: '/tools/markdown-live-preview',
    description: 'Write Markdown and see the live preview.',
  },
  {
    slug: 'svg-optimizer-viewer',
    name: 'SVG Optimizer & Viewer',
    category: 'Web Utilities',
    path: '/tools/svg-optimizer-viewer',
    description: 'Optimize and view SVG files.',
  },
  {
    slug: 'color-picker',
    name: 'Color Picker',
    category: 'Web Utilities',
    path: '/tools/color-picker',
    description: 'Pick colors and get their values in different formats.',
  },
  {
    slug: 'meta-tag-og-preview',
    name: 'Open Graph Preview',
    category: 'Web Utilities',
    path: '/tools/meta-tag-generator-og-preview',
    description: 'Preview how your links will look on social media.',
  },

  // Database Tools
  {
    slug: 'sql-playground',
    name: 'SQL Playground',
    category: 'Database Tools',
    path: '/tools/sql-playground',
    description: 'Experiment with SQL queries against a mock in-memory database.',
  },
];

// Helper functions (DO NOT MODIFY these functions, only the tools array above)
export function toolsByCategory(): Record<string, Tool[]> {
  return tools.reduce((acc, tool) => {
    (acc[tool.category] = acc[tool.category] || []).push(tool);
    return acc;
  }, {} as Record<string, Tool[]>);
}

export function getToolBySlug(slug: string): Tool | undefined {
  return tools.find((tool) => tool.slug === slug);
}