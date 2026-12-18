// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-typedarray-get
description: >
  A canonical numeric string of 25 characters that is not an integer returns
  undefined, without looking up the prototype chain
info: |
  [[Get]] ( P, Receiver )

  1. If P is a String, then
    a. Let numericIndex be CanonicalNumericIndexString(P).
    b. If numericIndex is not undefined, then
      i. Return TypedArrayGetElement(O, numericIndex).
includes: [testTypedArray.js]
features: [TypedArray]
---*/

var key = "-0.0000010000000000000002";
assert.sameValue(String(Number(key)), key, "The key is a canonical numeric string");

Object.defineProperty(TypedArray.prototype, key, {
  get: function() {
    throw new Test262Error("The prototype chain should not be used");
  },
  configurable: true
});

testWithTypedArrayConstructors(function(TA, makeCtorArg) {
  var sample = new TA(makeCtorArg([42]));

  assert.sameValue(sample[key], undefined);
});
