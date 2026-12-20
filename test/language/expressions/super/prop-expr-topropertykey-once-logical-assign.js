// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-super-keyword-runtime-semantics-evaluation
description: >
  A logical assignment to super[key] converts the key to a property key once
info: |
  SuperProperty : super [ Expression ]

  ...
  7. Return ? MakeSuperPropertyReference(actualThis, propertyNameValue, strict).

  GetValue ( V )

  ...
  3. If IsPropertyReference(V) is true, then
    ...
    c. If V.[[ReferencedName]] is not a property key, then
      i. Set V.[[ReferencedName]] to ? ToPropertyKey(V.[[ReferencedName]]).
    d. Return ? baseObj.[[Get]](V.[[ReferencedName]], GetThisValue(V)).

  PutValue ( V, W )

  ...
  3. If IsPropertyReference(V) is true, then
    ...
    c. If V.[[ReferencedName]] is not a property key, then
      i. Set V.[[ReferencedName]] to ? ToPropertyKey(V.[[ReferencedName]]).
features: [super, logical-assignment-operators]
---*/

var toStringCalls = 0;
var key = {
  toString: function() {
    toStringCalls++;
    return "p";
  }
};

var object = {
  __proto__: { p: 0 },
  m() {
    return super[key] ||= 2;
  }
};

assert.sameValue(object.m(), 2);
assert.sameValue(toStringCalls, 1, "ToPropertyKey is performed once");
assert.sameValue(object.p, 2, "The property is stored with the converted key");
