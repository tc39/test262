// Copyright (C) 2026 markrobn. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-block-runtime-semantics-evaluation
description: Lexical declarations in a block can shadow eval
info: |
  Block : { StatementList }

  1. Let oldEnv be the running execution context's LexicalEnvironment.
  2. Let blockEnv be NewDeclarativeEnvironment(oldEnv).
  3. Perform BlockDeclarationInstantiation(StatementList, blockEnv).
  4. Set the running execution context's LexicalEnvironment to blockEnv.
  [...]

  eval is not a valid BindingIdentifier in strict mode code.
flags: [noStrict]
---*/

var globalEval = eval;

{
  let eval = 1;

  assert.sameValue(eval, 1, 'let eval');
}

{
  const eval = 2;

  assert.sameValue(eval, 2, 'const eval');
}

assert.sameValue(eval, globalEval, 'eval outside of the blocks');
