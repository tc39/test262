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
negative:
  phase: parse
  type: SyntaxError
---*/

$DONOTEVALUATE();

(async function* f(a, ...a) {});
