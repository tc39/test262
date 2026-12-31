// Copyright (C) 2026 Riya Amemiya. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-arraybuffer.prototype.resize
description: >
  A new length that is not an index throws a RangeError before a detached buffer throws a TypeError
info: |
  ArrayBuffer.prototype.resize ( newLength )

  4. Let newByteLength be ? ToIndex(newLength).
  5. If IsDetachedBuffer(obj) is true, throw a TypeError exception.

  ToIndex ( arg )

  1. Let int be ? ToIntegerOrInfinity(arg).
  2. If int is not in the inclusive interval from 0 to 2**53 - 1, throw a RangeError exception.
includes: [detachArrayBuffer.js]
features: [resizable-arraybuffer]
---*/

const buffer = new ArrayBuffer(4, { maxByteLength: 8 });
$DETACHBUFFER(buffer);

for (const length of [-1, -Infinity, 2 ** 53, Infinity]) {
  assert.throws(RangeError, () => {
    buffer.resize(length);
  }, String(length));
}

assert.throws(TypeError, () => {
  buffer.resize(2 ** 53 - 1);
}, String(2 ** 53 - 1));
