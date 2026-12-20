// Copyright (C) 2026 Akchhya Singh. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
description: >
  In fullUnicode mode a failed match advances past the whole surrogate pair,
  so a zero-width match is never found between its two halves.
esid: sec-regexpbuiltinexec
features: [regexp-lookbehind]
info: |
  RegExpBuiltinExec ( R, S )

  [...]
  13. Repeat, while matchSucceeded is false,
    [...]
    d. If result is failure, then
      [...]
      ii. Set lastIndex to AdvanceStringIndex(string, lastIndex, fullUnicode).
---*/

var pair = '\uD83D\uDE00';

assert.sameValue(/(?<![\s\S])(?![\s\S])/u.exec(pair), null,
  'no position in a one-character string is both its start and its end');

assert.sameValue(/\B/u.exec('a' + pair).index, 3, '\\B after "a"');
assert.sameValue(/(?![\s\S])/u.exec(pair + 'x').index, 3, 'end of input');

var re = /(?![\s\S])/gu;
assert.sameValue(re.exec(pair + 'x').index, 3, 'global: end of input');
assert.sameValue(re.lastIndex, 3, 'global: lastIndex');
