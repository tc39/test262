// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-tagged-templates-runtime-semantics-evaluation
description: >
  When `super.m` is used as a template tag, the getter for `m` receives the
  this value as its receiver, not the home object's prototype
info: |
  MemberExpression : MemberExpression TemplateLiteral

  1. Let tagRef be ? Evaluation of MemberExpression.
  2. Let tagFunc be ? GetValue(tagRef).
  [...]

  GetValue ( refRecord )

  [...]
  3. If IsPropertyReference(refRecord) is true, then
     [...]
     d. Return ? baseObj.[[Get]](refRecord.[[ReferencedName]],
        GetThisValue(refRecord)).
features: [class]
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
    super.m`x`;
  }
}

var b = new B();
b.method();

assert.sameValue(getterThis, b, "the getter receives the this value, not A.prototype");
