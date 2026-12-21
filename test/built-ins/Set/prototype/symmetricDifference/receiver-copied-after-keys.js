// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-set.prototype.symmetricdifference
description: >
  Set.prototype.symmetricDifference copies the receiver after calling the keys method of the
  argument, so changes that keys makes to the receiver are in the result
info: |
  Set.prototype.symmetricDifference ( other )

  [...]
  3. Let otherRecord be ? GetSetRecord(other).
  4. Let keysIterator be ? GetIteratorFromMethod(otherRecord.[[SetObject]],
     otherRecord.[[Keys]]).
  5. Let resultSetData be a copy of set.[[SetData]].
  [...]
features: [set-methods]
includes: [compareArray.js]
---*/

const baseSet = new Set(["a"]);

const evilSetLike = {
  size: 1,
  has() {
    throw new Test262Error("Set.prototype.symmetricDifference should not invoke .has on its argument");
  },
  keys() {
    baseSet.delete("a");
    baseSet.add("b");
    return ["c"].values();
  },
};

const combined = baseSet.symmetricDifference(evilSetLike);
assert.compareArray([...combined], ["b", "c"], "the copy of the receiver is made after keys is called");
