// Copyright (C) 2026 Aditya Chandrajit Deore. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.
/*---
esid: sec-async-module-execution-fulfilled
description: >
  An async parent still executes after its async dependency fulfills, even
  when a different branch of the graph already rejected
info: |
  Module graph:

                   ┌──────────────────┐
                   │       foo        │
                   └──────────────────┘
                      │           │
                      ▼           ▼
              ┌──────────────┐  ┌──────────────┐
              │      a       │  │  b (throws)  │
              └──────────────┘  └──────────────┘
                      │
                      ▼
              ┌──────────────┐
              │  c (awaits)  │
              └──────────────┘

  Evaluating foo leaves a blocked on c, then b throws, so the dynamic
  import of foo rejects with b's error before a has run. Once c fulfills,
  a has no pending async dependencies and no evaluation error of its own,
  so a still executes even though foo already rejected.
flags: [module, async]
features: [top-level-await, dynamic-import, promise-with-resolvers]
includes: [compareArray.js]
---*/

import { aRan, bError, cGate, logs } from "./async-parent-after-rejection-in-different-branch_setup_FIXTURE.js";

import("./async-parent-after-rejection-in-different-branch_foo_FIXTURE.js").then(() => {
  throw new Test262Error("dynamic import should reject with b's error");
}, (err) => {
  assert.sameValue(err, bError);

  // a is still blocked on c, so it must not have run yet.
  assert.compareArray(logs, []);
  logs.push("rejected");

  cGate.resolve();
  return aRan.promise;
}).then(() => {
  assert.compareArray(logs, ["rejected", "a"]);
}).then($DONE, $DONE);
