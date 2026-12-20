// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-typedarray-hasproperty
description: >
  A canonical numeric string of 25 characters that is not an integer is not
  found, even if the prototype chain has it
info: |
  [[HasProperty]] ( P )

  1. If P is a String, then
    a. Let numericIndex be CanonicalNumericIndexString(P).
    b. If numericIndex is not undefined, return IsValidIntegerIndex(O, numericIndex).
includes: [testTypedArray.js]
features: [Reflect, TypedArray]
---*/

var key = "-0.0000010000000000000002";
assert.sameValue(String(Number(key)), key, "The key is a canonical numeric string");

TypedArray.prototype[key] = "test262";

testWithTypedArrayConstructors(function(TA, makeCtorArg) {
  var sample = new TA(makeCtorArg([42]));

  assert.sameValue(Reflect.has(sample, key), false);
});
