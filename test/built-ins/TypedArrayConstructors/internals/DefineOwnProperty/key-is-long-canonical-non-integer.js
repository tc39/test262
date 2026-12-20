// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-typedarray-defineownproperty
description: >
  A canonical numeric string of 25 characters that is not an integer is not a
  valid integer index, so it cannot be defined
info: |
  [[DefineOwnProperty]] ( P, Desc )

  1. If P is a String, then
    a. Let numericIndex be CanonicalNumericIndexString(P).
    b. If numericIndex is not undefined, then
      i. If IsValidIntegerIndex(O, numericIndex) is false, return false.
      ...

  CanonicalNumericIndexString ( argument )

  ...
  2. Let n be ! ToNumber(argument).
  3. If ! ToString(n) is argument, return n.
  4. Return undefined.
includes: [testTypedArray.js]
features: [Reflect, TypedArray]
---*/

var key = "-0.0000010000000000000002";
assert.sameValue(String(Number(key)), key, "The key is a canonical numeric string");
assert.sameValue(key.length, 25);

testWithTypedArrayConstructors(function(TA, makeCtorArg) {
  var sample = new TA(makeCtorArg([42]));

  assert.sameValue(
    Reflect.defineProperty(sample, key, {
      value: 1,
      writable: true,
      enumerable: true,
      configurable: true
    }),
    false,
    "Reflect.defineProperty returns false"
  );
  assert.sameValue(sample.hasOwnProperty(key), false, "No own property is defined");
});
