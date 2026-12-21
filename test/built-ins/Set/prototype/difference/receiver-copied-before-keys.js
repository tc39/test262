// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-set.prototype.difference
description: >
  Set.prototype.difference copies the receiver before calling the keys method
  of the argument, so changes that keys makes to the receiver are not in the
  result
info: |
  Set.prototype.difference ( other )

  [...]
  3. Let otherRecord be ? GetSetRecord(other).
  4. Let resultSetData be a copy of set.[[SetData]].
  5. If SetDataSize(set.[[SetData]]) ≤ otherRecord.[[Size]], then
     [...]
  6. Else,
     a. Let keysIterator be ? GetIteratorFromMethod(otherRecord.[[SetObject]],
        otherRecord.[[Keys]]).
  [...]
features: [set-methods]
includes: [compareArray.js]
---*/

const baseSet = new Set(["a", "x"]);

const evilSetLike = {
  size: 1,
  has() {
    throw new Test262Error("Set.prototype.difference should not call its argument's has method when this.size > arg.size");
  },
  keys() {
    baseSet.delete("a");
    baseSet.add("b");
    return ["c"].values();
  },
};

const combined = baseSet.difference(evilSetLike);
assert.compareArray([...combined], ["a", "x"], "the copy of the receiver is made before keys is called");
