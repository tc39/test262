/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

/*---
includes: [asyncHelpers.js]
flags: [noStrict, async]
description: |
  Handle infinite recursion
info: bugzilla.mozilla.org/show_bug.cgi?id=622167
esid: pending
features: [host-gc-required]
---*/

function eval() { eval(); }

function DoWhile_3()
{
  eval();
}

try
{
  DoWhile_3();
}
catch(e) { }

var gcPromise;
var r;
function* f()
{
  r = arguments;
  test();
  yield 170;
}

function test()
{
  function foopy()
  {
    try
    {
      for (var i of f());
    }
    catch (e)
    {
      // Invoke GC after the synchronous generator recursion has unwound.
      gcPromise = Promise.resolve().then(async function() {
        await $262.gc();
      });
    }
  }
  foopy();
}
asyncTest(async function() {
  test();
  await gcPromise;
});
