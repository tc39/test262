// Copyright (C) 2026 markrobn. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-functiondeclarationinstantiation
description: A parameter named eval shadows the global eval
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

  eval is not a valid BindingIdentifier in strict mode code.
flags: [noStrict]
features: [destructuring-binding]
---*/

var globalEval = eval;

(function(eval) {
  assert.sameValue(eval, 1, 'eval');
})(1);

(function({ eval }) {
  assert.sameValue(eval, 2, 'destructured eval');
})({ eval: 2 });

assert.sameValue(eval, globalEval, 'eval outside of the functions');
