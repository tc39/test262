// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-optional-chains
description: >
  When `super.m?.()` is evaluated, the getter for `m` receives the this value
  as its receiver, not the home object's prototype
info: |
  OptionalExpression : MemberExpression OptionalChain

  1. Let baseRef be ? Evaluation of MemberExpression.
  2. Let baseValue be ? GetValue(baseRef).
  [...]

  GetValue ( refRecord )

  [...]
  3. If IsPropertyReference(refRecord) is true, then
     [...]
     d. Return ? baseObj.[[Get]](refRecord.[[ReferencedName]],
        GetThisValue(refRecord)).
features: [optional-chaining, class]
---*/

var getterThis;

class A {
  get m() {
    getterThis = this;
    return function() {};
  }
}

class B extends A {
  method() {
    super.m?.();
  }
}

var b = new B();
b.method();

assert.sameValue(getterThis, b, "the getter receives the this value, not A.prototype");
