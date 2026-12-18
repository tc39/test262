/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

/*---
flags: [async]
includes: [asyncHelpers.js]
description: |
  Don't mishandle deletion of a property from the internal iterator created for a for-in loop, when a gc occurs just after it
info: bugzilla.mozilla.org/show_bug.cgi?id=1462939
esid: pending
features: [host-gc-required]
---*/

async function testOneDeletion()
{
  var o = {
    p: 1,
    r: 3,
    s: 4,
  };

  for (var i in o)
  {
    await $262.gc();
    delete o.s;
  }
}

async function testTwoDeletions()
{
  var o = {
    p: 1,
    r: 3,
    s: 4,
    t: 5,
  };

  for (var i in o)
  {
    await $262.gc();
    delete o.t;
    delete o.s;
  }
}

async function testThreeDeletions()
{
  var o = {
    p: 1,
    r: 3,
    s: 4,
    t: 5,
    x: 7,
  };

  for (var i in o)
  {
    await $262.gc();
    delete o.x;
    delete o.t;
    delete o.s;
  }
}

asyncTest(async function() {
  await testOneDeletion();
  await testTwoDeletions();
  await testThreeDeletions();
});
