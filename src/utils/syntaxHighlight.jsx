import React from 'react';

const TOKEN_REGEX =
  /(\/\/.*$|#.*$|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][A-Za-z0-9.]*|\b(?:import|from|const|let|var|export|default|async|await|return|function|if|else|new|package|func|def|using|require|public|class|static|void|throws|curl)\b|\b\d+(?:\.\d+)?\b)/g;

const KEYWORDS = new Set([
  'import',
  'from',
  'const',
  'let',
  'var',
  'export',
  'default',
  'async',
  'await',
  'return',
  'function',
  'if',
  'else',
  'new',
  'package',
  'func',
  'def',
  'using',
  'require',
  'public',
  'class',
  'static',
  'void',
  'throws',
  'curl',
]);

export function highlightCodeLine(line) {
  if (!line) return ' ';

  const parts = [];
  let lastIndex = 0;
  TOKEN_REGEX.lastIndex = 0;
  let match = TOKEN_REGEX.exec(line);

  while (match !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let color = '#e4e4e7';

    if (token.startsWith('//') || token.startsWith('#')) {
      color = '#6b7280';
    } else if (
      token.startsWith("'") ||
      token.startsWith('"') ||
      token.startsWith('`')
    ) {
      color = '#34d399';
    } else if (token.startsWith('<')) {
      color = '#38bdf8';
    } else if (KEYWORDS.has(token)) {
      color = '#c084fc';
    } else if (/^\d/.test(token)) {
      color = '#fbbf24';
    }

    parts.push(
      <span key={`${match.index}-${token}`} style={{ color }}>
        {token}
      </span>
    );

    lastIndex = TOKEN_REGEX.lastIndex;
    match = TOKEN_REGEX.exec(line);
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length > 0 ? parts : line;
}
