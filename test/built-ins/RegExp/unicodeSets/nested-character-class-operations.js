// Copyright (C) 2026 Aditya Chandrajit Deore. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-compilecharacterclass
description: Nested character classes with complement, intersection, union and subtraction in v mode
features: [regexp-v-flag]
---*/

// Complement of an intersection: [^a] && \d is the digits, so the outer
// complement matches everything except digits.
assert.sameValue(/^[^[^a]&&\d]$/v.test("ſ"), true, "U+017F is not a digit");
assert.sameValue(/^[^[^a]&&\d]$/v.test("a"), true, "a is not a digit");
assert.sameValue(/^[^[^a]&&\d]$/v.test("5"), false, "5 is a digit");

// Intersection of a nested class with a single character.
assert.sameValue(/^[[a-z]&&a]$/v.test("a"), true, "a is in [a-z] and is a");
assert.sameValue(/^[[a-z]&&a]$/v.test("b"), false, "b is in [a-z] but is not a");
assert.sameValue(/^[[a-z]&&a]$/v.test("A"), false, "A is not in [a-z] without the i flag");

// Union with a nested complement: [^a] or k, complemented as a whole,
// leaves only a.
assert.sameValue(/^[^[^a]k]$/v.test("a"), true, "a is in neither [^a] nor k");
assert.sameValue(/^[^[^a]k]$/v.test("k"), false, "k is in the union");
assert.sameValue(/^[^[^a]k]$/v.test("b"), false, "b is in [^a]");

// Union of a character with a nested complement, with case folding:
// s or [^a] matches everything except a and A.
assert.sameValue(/^[s[^a]]$/iv.test("a"), false, "a is excluded by [^a] and is not s");
assert.sameValue(/^[s[^a]]$/iv.test("A"), false, "A folds to a, so it is excluded too");
assert.sameValue(/^[s[^a]]$/iv.test("s"), true, "s matches directly");
assert.sameValue(/^[s[^a]]$/iv.test("S"), true, "S folds to s");
assert.sameValue(/^[s[^a]]$/iv.test("b"), true, "b is in [^a]");

// Subtraction of one code point from another.
assert.sameValue(/^[\u{17F}--\u{212A}]$/v.test("ſ"), true, "U+017F remains after subtracting U+212A");
assert.sameValue(/^[\u{17F}--\u{212A}]$/v.test("K"), false, "U+212A was subtracted");
assert.sameValue(/^[\u{17F}--\u{212A}]$/v.test("k"), false, "k is neither code point without the i flag");

// An escaped hyphen inside a class string disjunction is part of the string.
assert.sameValue(/^[\q{a\-}]$/v.test("a-"), true, "\\q{a\\-} matches the two-character string a-");
assert.sameValue(/^[\q{a\-}]$/v.test("a"), false, "a alone does not match \\q{a\\-}");
assert.sameValue(/^[\q{a\-}]$/v.test("-"), false, "- alone does not match \\q{a\\-}");

// The empty class matches nothing, its complement matches any single character.
assert.sameValue(/^[]$/v.test(""), false, "[] does not match the empty string");
assert.sameValue(/^[]$/v.test("a"), false, "[] does not match a");
assert.sameValue(/^[^]$/v.test("a"), true, "[^] matches a");
assert.sameValue(/^[^]$/v.test("\n"), true, "[^] matches a line terminator");
