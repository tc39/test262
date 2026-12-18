// Copyright (C) 2026 markrobn. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-block-runtime-semantics-evaluation
description: >
  Lexical declarations in a block can shadow NaN, Infinity, undefined and
  globalThis
info: |
  Block : { StatementList }

  1. Let oldEnv be the running execution context's LexicalEnvironment.
  2. Let blockEnv be NewDeclarativeEnvironment(oldEnv).
  3. Perform BlockDeclarationInstantiation(StatementList, blockEnv).
  4. Set the running execution context's LexicalEnvironment to blockEnv.
  [...]

  Unlike global code, block code has no restriction on lexical declarations
  that have the same name as a non-configurable global property.
features: [globalThis]
---*/

{
  let NaN = 1;
  let Infinity = 2;
  let undefined = 3;
  let globalThis = 4;

  assert.sameValue(NaN, 1, 'let NaN');
  assert.sameValue(Infinity, 2, 'let Infinity');
  assert.sameValue(undefined, 3, 'let undefined');
  assert.sameValue(globalThis, 4, 'let globalThis');
}

{
  const NaN = 1;
  const Infinity = 2;
  const undefined = 3;
  const globalThis = 4;

  assert.sameValue(NaN, 1, 'const NaN');
  assert.sameValue(Infinity, 2, 'const Infinity');
  assert.sameValue(undefined, 3, 'const undefined');
  assert.sameValue(globalThis, 4, 'const globalThis');
}

assert.sameValue(NaN, NaN, 'NaN outside of the blocks');
assert.sameValue(Infinity, 1 / 0, 'Infinity outside of the blocks');
assert.sameValue(undefined, void 0, 'undefined outside of the blocks');
assert.sameValue(typeof globalThis, 'object', 'globalThis outside of the blocks');
