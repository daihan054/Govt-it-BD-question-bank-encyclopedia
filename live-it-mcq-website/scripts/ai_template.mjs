#!/usr/bin/env node
// Prints the Firebase AI Logic server prompt templates (Dotprompt format) built from src/lib/aiGrade.ts.
// Usage: node scripts/ai_template.mjs [khata-grade-v1|khata-grade-text-v1]
// Paste the output into Firebase console > AI Logic > Prompt templates, under the same template id.
import '../src/lib/node-test-hooks.mjs';

const g = await import('../src/lib/aiGrade.ts');

const UNSAFE = /: | #|[()[\]{}]/;

function desc(d) {
  if (!d) return '';
  if (UNSAFE.test(d)) throw new Error('description not safe for Picoschema/YAML: ' + d);
  return ', ' + d;
}

function scalar(s) {
  if (s.enum) return 'string' + desc(['one of ' + s.enum.join(' / '), s.description].filter(Boolean).join('; '));
  return s.type + desc(s.description);
}

// JSON Schema -> Picoschema. Server templates do not accept JSON Schema or enum constraints in the output schema yet,
// so enums become descriptions; parseAiReply enforces them on the client.
function pico(schema, indent) {
  const pad = ' '.repeat(indent);
  const lines = [];
  for (const [key, s] of Object.entries(schema.properties)) {
    if (s.type === 'array' && s.items.type === 'object') {
      // The console drops an array of objects that has a description, so its description lives in the prompt only.
      lines.push(`${pad}${key}(array):`, ...pico(s.items, indent + 2));
    } else if (s.type === 'array') {
      lines.push(`${pad}${key}(array${desc(s.description)}): ${scalar(s.items)}`);
    } else if (s.type === 'object') {
      lines.push(`${pad}${key}(object${desc(s.description)}):`, ...pico(s, indent + 2));
    } else {
      lines.push(`${pad}${key}: ${scalar(s)}`);
    }
  }
  return lines;
}

const INPUT_COMMON = [
  '    subject: string, paper or topic name',
  '    question: string',
  '    modelAnswer: string, reference answer, may be empty',
  '    fullMarks: number',
  '    minutes: number',
];

const INPUT = {
  [g.TEMPLATE_ID]: [
    ...INPUT_COMMON,
    '    pages(array, answer sheet pages in order):',
    '      type: object',
    '      properties:',
    '        mimeType: string',
    '        data: string, base64 JPEG without the data URL prefix',
  ],
  [g.TEXT_TEMPLATE_ID]: [...INPUT_COMMON, '    transcript: string, typed answer'],
};

export function templateText(id) {
  const input = INPUT[id];
  if (!input) throw new Error('unknown template id: ' + id);
  const user = id === g.TEMPLATE_ID ? g.USER_PROMPT : g.TEXT_USER_PROMPT;
  return [
    '---',
    `model: '${g.AI_MODEL}'`,
    'config:',
    '  thinkingConfig:',
    `    thinkingLevel: ${g.AI_THINKING}`,
    'input:',
    '  schema:',
    ...input,
    'output:',
    '  format: json',
    '  schema:',
    ...pico(g.OUTPUT_SCHEMA, 4),
    '---',
    '',
    '{{role "system"}}',
    g.SYSTEM_PROMPT,
    '',
    '{{role "user"}}',
    user,
    '',
  ].join('\n');
}

export const TEMPLATE_IDS = [g.TEMPLATE_ID, g.TEXT_TEMPLATE_ID];

if (import.meta.main) {
  const ids = process.argv.slice(2);
  try {
    if (ids.length) {
      for (const id of ids) process.stdout.write(templateText(id));
    } else {
      for (const id of TEMPLATE_IDS) process.stdout.write(`===== template id: ${id} (paste the lines below, up to the next =====) =====\n${templateText(id)}`);
    }
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
