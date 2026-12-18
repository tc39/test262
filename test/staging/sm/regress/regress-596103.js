/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

/*---
flags: [async]
includes: [asyncHelpers.js]
description: |
  pending
esid: pending
features: [host-gc-required]
---*/

asyncTest(async function() {
  for (var u = 0; u < 3; ++u) {
      var y = [];
      Object.create(y);
      await $262.gc();
      y.t = 3;
      await $262.gc();
  }
});
