// Copyright (C) 2026 Aditya Chandrajit Deore. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
description: >
  compareArray failure message names the first differing index and values,
  and the lengths when they differ
includes: [compareArray.js]
---*/

function failureMessage(actual, expected, message) {
  try {
    assert.compareArray(actual, expected, message);
  } catch (error) {
    assert.sameValue(error.constructor, Test262Error);
    return error.message;
  }
  throw new Test262Error('compareArray should have thrown');
}

// The example from the issue: a missing element in a long list.
assert.sameValue(
  failureMessage(
    ['up', 'up', 'down', 'down', 'left', 'right', 'left', 'b', 'a', 'start'],
    ['up', 'up', 'down', 'down', 'left', 'right', 'left', 'right', 'b', 'a', 'start']
  ),
  'Actual [up, up, down, down, left, right, left, b, a, start] and expected ' +
  '[up, up, down, down, left, right, left, right, b, a, start] should have ' +
  'the same contents. First difference at index 7: actual "b", expected ' +
  '"right". Lengths differ: actual length 10, expected length 11.'
);

// Same length: only the first difference is reported.
assert.sameValue(
  failureMessage([0, 'a', undefined], [0, 'b', undefined]),
  'Actual [0, a, undefined] and expected [0, b, undefined] should have the ' +
  'same contents. First difference at index 1: actual "a", expected "b".'
);

// One array is a prefix of the other: no differing element to name.
assert.sameValue(
  failureMessage([1, 2], [1, 2, 3]),
  'Actual [1, 2] and expected [1, 2, 3] should have the same contents. ' +
  'Arrays agree up to index 2. Lengths differ: actual length 2, ' +
  'expected length 3.'
);

// Values that format alike in the array listing are still told apart,
// and a custom message is kept after the detail.
assert.sameValue(
  failureMessage([-0], [0], 'sign matters'),
  'Actual [0] and expected [0] should have the same contents. ' +
  'First difference at index 0: actual -0, expected 0. sign matters'
);
