// Copyright (C) 2026 markrobn. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-functiondeclarationinstantiation
description: >
  Parameters named NaN, Infinity, undefined and globalThis shadow the global
  properties
info: |
  FunctionDeclarationInstantiation ( func, argumentsList )

  [...]
  5. Let paramNames be the BoundNames of formals.
  [...]
  21. For each String paramName of paramNames, do
    a. Let alreadyDeclared be ! envRecord.HasBinding(paramName).
    [...]
    c. If alreadyDeclared is false, then
      i. Perform ! envRecord.CreateMutableBinding(paramName, false).
  [...]
features: [globalThis, destructuring-binding]
---*/

(function(NaN, Infinity, undefined, globalThis) {
  assert.sameValue(NaN, 1, 'NaN');
  assert.sameValue(Infinity, 2, 'Infinity');
  assert.sameValue(undefined, 3, 'undefined');
  assert.sameValue(globalThis, 4, 'globalThis');
})(1, 2, 3, 4);

(function({ NaN, Infinity, undefined, globalThis }) {
  assert.sameValue(NaN, 1, 'destructured NaN');
  assert.sameValue(Infinity, 2, 'destructured Infinity');
  assert.sameValue(undefined, 3, 'destructured undefined');
  assert.sameValue(globalThis, 4, 'destructured globalThis');
})({ NaN: 1, Infinity: 2, undefined: 3, globalThis: 4 });

assert.sameValue(NaN, NaN, 'NaN outside of the functions');
assert.sameValue(Infinity, 1 / 0, 'Infinity outside of the functions');
assert.sameValue(undefined, void 0, 'undefined outside of the functions');
assert.sameValue(typeof globalThis, 'object', 'globalThis outside of the functions');
