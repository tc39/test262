// Copyright (C) 2026 Igalia, S.L. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-parameter-lists-static-semantics-early-errors
description: >
  It is a Syntax Error if the BoundNames of FormalParameters contains
  any duplicate elements and IsSimpleParameterList is false. A rest
  parameter makes the list non-simple.
info: |
  FormalParameters :
    FunctionRestParameter
    FormalParameterList ,opt
    FormalParameterList , FunctionRestParameter

    It is a Syntax Error if the BoundNames of FormalParameters contains
    any duplicate elements and either IsSimpleParameterList of
    FormalParameters is false or IsStrict(FormalParameters) is true.

  FormalParameters : FormalParameterList , FunctionRestParameter

    (steps from: https://tc39.es/ecma262/pr/4069/#sec-static-semantics-boundnames)
    1. Let names1 be the BoundNames of FormalParameterList.
    2. Let names2 be the BoundNames of FunctionRestParameter.
    3. Return the list-concatenation of names1 and names2.
negative:
  phase: parse
  type: SyntaxError
---*/

$DONOTEVALUATE();

function f(a, ...a) {}
