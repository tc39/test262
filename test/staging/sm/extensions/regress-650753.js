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
  var x = {}, h = new WeakMap;
  h.set(x, null);
  await $262.gc();
});
