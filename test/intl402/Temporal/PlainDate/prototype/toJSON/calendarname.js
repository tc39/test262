// Copyright (C) 2026 Peter Lafreniere. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-temporal.plaindate.prototype.tojson
description: If [[Calendar]] is not "iso8601", [[Calendar]] should be printed.
features: [Temporal]
---*/

const tests = [
  [[], "2000-05-02", "built-in ISO"],
  [["gregory"], "2000-05-02[u-ca=gregory]", "built-in Gregorian"],
];

for (const [args, expected, description] of tests) {
  const date = new Temporal.PlainDate(2000, 5, 2, ...args);
  const result = date.toJSON();
  assert.sameValue(result, expected, `${description} calendar`);
}
