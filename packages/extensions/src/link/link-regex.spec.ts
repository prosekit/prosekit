import { describe, expect, it } from 'vitest'

import { LINK_MARK_RE } from './link-regex.ts'

describe('LINK_MARK_RE', () => {
  const cases = [
    ['Not a link', null],
    ['contact me@www.example.com', null],
    ['contact john.com.bob@example.com', null],
    ['https://user@example.com/path', 'https://user@example.com/path'],
    ['(example.com)', 'example.com'],
    ['(see https://example.com/docs)', 'https://example.com/docs'],
    ['(see https://example.com/A_(B_(C)))', 'https://example.com/A_(B_(C))'],
    ['https://example.com/a)b)', 'https://example.com/a)b'],
    ['https://example.com/a)b(c)', 'https://example.com/a)b(c)'],
    ['(https://example.com/path.)', 'https://example.com/path'],
    ['https://example.com/café_(漢字))', 'https://example.com/café_(漢字)'],

    ['example.com', 'example.com'],
    ['https://example.com', 'https://example.com'],
    ['Foo https://example.com Bar', 'https://example.com'],
    ['https://example.com/', 'https://example.com/'],
    ['https://example.com/?query=1', 'https://example.com/?query=1'],
    ['https://example.com/#fragment', 'https://example.com/#fragment'],
    [
      'https://example.com/path?query=1#fragment',
      'https://example.com/path?query=1#fragment',
    ],
    [
      'https://example.com/path?query=1#fragment',
      'https://example.com/path?query=1#fragment',
    ],
    [
      'Foo https://example.com/path?query=1#fragment Bar',
      'https://example.com/path?query=1#fragment',
    ],

    // Ignore the period at the end
    ['https://example.com.', 'https://example.com'],
    ['https://example.com.uk', 'https://example.com.uk'],

    // .goog is a TLD
    ['Foo www.goog', 'www.goog'],
    // .googl is not a TLD
    ['Foo www.googl', null],
    // .google is a TLD
    ['Foo www.google', 'www.google'],

    // Don't match ? when there is nothing after it
    ['www.example.com?', 'www.example.com'],
    ['www.example.com/?', 'www.example.com/'],
    ['www.example.com/?=', 'www.example.com/?='],

    // Don't match . when there is nothing after it
    ['www.example.com.', 'www.example.com'],
    ['www.example.com/.', 'www.example.com/'],
    ['www.example.com/subpath.', 'www.example.com/subpath'],
    ['www.example.com/subpath/.', 'www.example.com/subpath/'],
    ['www.example.com/.gitignore', 'www.example.com/.gitignore'],

    // with ( and )
    [
      'https://en.wikipedia.org/wiki/Specials_(Unicode_block)',
      'https://en.wikipedia.org/wiki/Specials_(Unicode_block)',
    ],

    // with '
    [
      `https://en.wikipedia.org/wiki/The_Power_of_the_Powerless#Havel's_greengrocer`,
      `https://en.wikipedia.org/wiki/The_Power_of_the_Powerless#Havel's_greengrocer`,
    ],

    // Trailing punctuation
    [`www.example.com?a!`, `www.example.com?a`],
    [`www.example.com?a! `, `www.example.com?a`],
    [`www.example.com?a!!`, `www.example.com?a`],
    [`www.example.com?a!b`, `www.example.com?a!b`],
    [`www.example.com?a!b `, `www.example.com?a!b`],
    [`www.example.com?a!b! `, `www.example.com?a!b`],
    [`www.example.com?a!b!! `, `www.example.com?a!b`],
  ] as const

  it.each(cases)('should handle %s', (str, expected) => {
    LINK_MARK_RE.lastIndex = 0
    const received = LINK_MARK_RE.exec(str)?.[0] ?? null
    expect(received).toEqual(expected)
  })
  it('preserves match indices and captured text across links', () => {
    const text = 'mail a@example.com (example.org/one) example.net'
    LINK_MARK_RE.lastIndex = 0
    const matches = Array.from(text.matchAll(LINK_MARK_RE), (match) => [match.index, match[0], match[1]])
    expect(matches).toEqual([
      [text.indexOf('example.org'), 'example.org/one', 'example.org/one'],
      [text.indexOf('example.net'), 'example.net', 'example.net'],
    ])
  })
})
