// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-typedarray-set
description: >
  Setting a canonical numeric string of 25 characters that is not an integer
  does not create a property and does not use the prototype chain
info: |
  [[Set]] ( P, V, Receiver )

  1. If P is a String, then
    a. Let numericIndex be CanonicalNumericIndexString(P).
    b. If numericIndex is not undefined, then
      i. If SameValue(O, Receiver) is true, then
        1. Perform ? TypedArraySetElement(O, numericIndex, V).
        2. Return true.
includes: [testTypedArray.js]
features: [Reflect, TypedArray]
---*/

var key = "-0.0000010000000000000002";
assert.sameValue(String(Number(key)), key, "The key is a canonical numeric string");

Object.defineProperty(TypedArray.prototype, key, {
  set: function(_value) {
    throw new Test262Error("The prototype chain should not be used");
  },
  configurable: true
});

testWithTypedArrayConstructors(function(TA, makeCtorArg) {
  var sample = new TA(makeCtorArg([42]));

  assert.sameValue(Reflect.set(sample, key, 1), true, "Reflect.set returns true");
  assert.sameValue(sample.hasOwnProperty(key), false, "No own property is created");
  assert.sameValue(sample[0], 42, "The elements are unchanged");
}, null, null, ["immutable"]);
