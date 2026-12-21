// Copyright (C) 2026 MooGoong Lee. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-super-keyword-runtime-semantics-evaluation
description: >
  When `super.m()` is called in an object literal method, the getter for
  `m` receives the this value as its receiver, not the home object's
  prototype
info: |
  SuperProperty : super . IdentifierName

  1. Let envRecord be GetThisEnvironment().
  2. Let actualThis be ? envRecord.GetThisBinding().
  3. Let propertyKey be the StringValue of IdentifierName.
  4. Let strict be IsStrict(this SuperProperty).
  5. Return MakeSuperPropertyReference(actualThis, propertyKey, strict).

  MakeSuperPropertyReference ( actualThis, propertyKey, strict )

  [...]
  4. Let baseValue be GetSuperBase(envRecord).
  5. Return the Reference Record { [[Base]]: baseValue, [[ReferencedName]]:
     propertyKey, [[Strict]]: strict, [[ThisValue]]: actualThis }.

  GetValue ( refRecord )

  [...]
  3. If IsPropertyReference(refRecord) is true, then
     [...]
     d. Return ? baseObj.[[Get]](refRecord.[[ReferencedName]],
        GetThisValue(refRecord)).
---*/

var getterThis;

var proto = {
  get m() {
    getterThis = this;
    return function() {};
  }
};

var obj = {
  __proto__: proto,
  method() {
    super.m();
  }
};

obj.method();

assert.sameValue(getterThis, obj, "the getter receives the this value, not proto");
