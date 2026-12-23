// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-getsetrecord
description: >
  Set.prototype.symmetricDifference reads the size property of its argument even when the
  argument is a Set
info: |
  GetSetRecord ( obj )

  1. If obj is not an Object, throw a TypeError exception.
  2. Let rawSize be ? Get(obj, "size").
  [...]
features: [set-methods]
includes: [compareArray.js]
---*/

const s1 = new Set([1, 2]);
const s2 = new Set([2, 3]);
let sizeCount = 0;

Object.defineProperty(s2, "size", {
  get() {
    sizeCount++;
    return 2;
  },
});

const result = s1.symmetricDifference(s2);

assert.sameValue(sizeCount, 1, "the size getter of the argument is called once");
assert.compareArray([...result], [1, 3], "the result has the expected elements");
