// Copyright (C) 2026 markrobn. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-globaldeclarationinstantiation
description: >
  Global lexical declarations of NaN, Infinity and undefined throw a
  SyntaxError before the script is evaluated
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

  Value Properties of the Global Object

  The "Infinity", "NaN" and "undefined" properties have the attributes
  { [[Writable]]: false, [[Enumerable]]: false, [[Configurable]]: false }.
---*/

var evaluated = false;

assert.throws(SyntaxError, function() {
  $262.evalScript('evaluated = true; let NaN = 1;');
}, 'let NaN');
assert.throws(SyntaxError, function() {
  $262.evalScript('evaluated = true; const NaN = 1;');
}, 'const NaN');
assert.throws(SyntaxError, function() {
  $262.evalScript('evaluated = true; let Infinity = 1;');
}, 'let Infinity');
assert.throws(SyntaxError, function() {
  $262.evalScript('evaluated = true; const Infinity = 1;');
}, 'const Infinity');
assert.throws(SyntaxError, function() {
  $262.evalScript('evaluated = true; let undefined = 1;');
}, 'let undefined');
assert.throws(SyntaxError, function() {
  $262.evalScript('evaluated = true; const undefined = 1;');
}, 'const undefined');

assert.sameValue(evaluated, false, 'no script was evaluated');
assert.sameValue(NaN, NaN, 'NaN');
assert.sameValue(Infinity, 1 / 0, 'Infinity');
assert.sameValue(undefined, void 0, 'undefined');
