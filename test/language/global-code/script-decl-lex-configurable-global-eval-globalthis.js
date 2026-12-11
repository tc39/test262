// Copyright (C) 2026 markrobn. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-globaldeclarationinstantiation
description: >
  Global lexical declarations of globalThis and eval shadow the configurable
  global properties
info: |
  GlobalDeclarationInstantiation ( script, envRecord )

  1. Let lexicalNames be the LexicallyDeclaredNames of script.
  [...]
  3. For each element name of lexicalNames, do
    [...]
    b. Let hasRestrictedGlobal be ? HasRestrictedGlobalProperty(envRecord, name).
    [...]
    d. If hasRestrictedGlobal is true, throw a SyntaxError exception.

  HasRestrictedGlobalProperty ( envRecord, name )

  [...]
  3. Let existingProperty be ? globalObj.[[GetOwnProperty]](name).
  4. If existingProperty is undefined, return false.
  5. If existingProperty.[[Configurable]] is true, return false.
  6. Return true.

  globalThis

  This property has the attributes { [[Writable]]: true,
  [[Enumerable]]: false, [[Configurable]]: true }.
features: [globalThis]
---*/

var global = this;
var globalEval = eval;

$262.evalScript('let globalThis = 1;');
$262.evalScript('const eval = 2;');

assert.sameValue(globalThis, 1, 'globalThis binding');
assert.sameValue(eval, 2, 'eval binding');
assert.sameValue(global.globalThis, global, 'globalThis property');
assert.sameValue(global.eval, globalEval, 'eval property');
