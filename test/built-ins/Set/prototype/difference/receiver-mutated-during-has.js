// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-set.prototype.difference
description: >
  When this.size <= other.size, Set.prototype.difference calls the has method
  of the argument with the elements of a copy of the receiver, so changes that
  has makes to the receiver do not change which elements are visited
info: |
  Set.prototype.difference ( other )

  [...]
  4. Let resultSetData be a copy of set.[[SetData]].
  5. If SetDataSize(set.[[SetData]]) ≤ otherRecord.[[Size]], then
     a. Let thisSize be the number of elements in set.[[SetData]].
     b. Let index be 0.
     c. Repeat, while index < thisSize,
        i. Let entry be resultSetData[index].
        ii. If entry is not empty, then
            1. Let inOther be ToBoolean(? Call(otherRecord.[[Has]],
               otherRecord.[[SetObject]], « entry »)).
            [...]
        iii. Set index to index + 1.
  [...]
features: [set-methods]
includes: [compareArray.js]
---*/

const baseSet = new Set(["a", "b"]);
const visited = [];

const evilSetLike = {
  size: 2,
  has(value) {
    visited.push(value);
    if (visited.length === 1) {
      baseSet.delete("b");
      baseSet.add("c");
    }
    return false;
  },
  keys() {
    throw new Test262Error("Set.prototype.difference should not call its argument's keys iterator when this.size ≤ arg.size");
  },
};

const combined = baseSet.difference(evilSetLike);
assert.compareArray(visited, ["a", "b"], "has is called with the elements of the copy");
assert.compareArray([...combined], ["a", "b"], "the result is the copy of the receiver");
