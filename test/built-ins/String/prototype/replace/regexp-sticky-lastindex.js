// Copyright (C) 2026 Jared Allen. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-string.prototype.replace
description: >
  String.prototype.replace with a non-global sticky (/y) RegExp starts matching
  at lastIndex, updates lastIndex on match, and resets lastIndex to 0 on
  mismatch (for both string and function replacers).
info: |
  String.prototype.replace ( searchValue, replaceValue )
  ...
  3. If searchValue is neither undefined nor null, then
    a. Let replacer be ? GetMethod(searchValue, %Symbol.replace%).
    b. If replacer is not undefined, then
      i. Return ? Call(replacer, searchValue, « O, replaceValue »).

  RegExp.prototype [ %Symbol.replace% ] ( string, replaceValue )
  ...
  11. Let result be ? RegExpExec(rx, S).
features: [Symbol.replace]
---*/

// String replacer: match at lastIndex > 0 updates lastIndex
var r1 = /a/y;
r1.lastIndex = 1;
assert.sameValue("ba".replace(r1, "X"), "bX", "string replacer matches at lastIndex = 1");
assert.sameValue(r1.lastIndex, 2, "string replacer updates lastIndex after match");

// Function replacer: match at lastIndex > 0 updates lastIndex
var r2 = /a/y;
r2.lastIndex = 1;
assert.sameValue("ba".replace(r2, function() { return "X"; }), "bX", "function replacer matches at lastIndex = 1");
assert.sameValue(r2.lastIndex, 2, "function replacer updates lastIndex after match");

// Mismatch at lastIndex > 0 resets lastIndex to 0 (string replacer)
var r3 = /z/y;
r3.lastIndex = 1;
assert.sameValue("ba".replace(r3, "X"), "ba", "sticky mismatch leaves string unchanged");
assert.sameValue(r3.lastIndex, 0, "sticky mismatch resets lastIndex to 0");

// Mismatch at lastIndex > 0 resets lastIndex to 0 (function replacer)
var r4 = /z/y;
r4.lastIndex = 1;
assert.sameValue("ba".replace(r4, function() { return "X"; }), "ba", "sticky function mismatch leaves string unchanged");
assert.sameValue(r4.lastIndex, 0, "sticky function mismatch resets lastIndex to 0");

// Unicode sticky (/uy) behaves identically
var r5 = /a/uy;
r5.lastIndex = 1;
assert.sameValue("ba".replace(r5, "X"), "bX", "/uy string replacer matches at lastIndex = 1");
assert.sameValue(r5.lastIndex, 2, "/uy string replacer updates lastIndex after match");

// Sticky match at offset 0 updates lastIndex instead of leaving it at 0
var r6 = /b/y;
r6.lastIndex = 0;
assert.sameValue("ba".replace(r6, "X"), "Xa", "sticky match at 0 replaces prefix");
assert.sameValue(r6.lastIndex, 1, "sticky match at 0 advances lastIndex to 1");
