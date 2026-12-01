/*
 * Any copyright is dedicated to the Public Domain.
 * http://creativecommons.org/licenses/publicdomain/
 */

/*---
flags: [async]
includes: [asyncHelpers.js, detachArrayBuffer.js]
description: |
  new DataView(...) shouldn't misbehave horribly if index-argument conversion detaches the ArrayBuffer to be viewed
info: bugzilla.mozilla.org/show_bug.cgi?id=991981
esid: pending
features: [host-gc-required]
---*/

async function testByteOffset()
{
  var gcPromise;
  var ab = new ArrayBuffer(0x1000);

  var start =
    {
      valueOf: function()
      {
        $DETACHBUFFER(ab);
        // Coercion must return synchronously; await GC after the operation.
        gcPromise = (async function() {
          await $262.gc();
        })();
        return 0x800;
      }
    };

  assert.throws(TypeError, function() {
    new DataView(ab, start);
  }, "byteOffset weirdness should have thrown");
  await gcPromise;
  assert.sameValue(ab.byteLength, 0, "detaching should work for byteOffset weirdness");
}

async function testByteLength()
{
  var gcPromise;
  var ab = new ArrayBuffer(0x1000);

  var len =
    {
      valueOf: function()
      {
        $DETACHBUFFER(ab);
        // Coercion must return synchronously; await GC after the operation.
        gcPromise = (async function() {
          await $262.gc();
        })();
        return 0x800;
      }
    };

  assert.throws(TypeError, function() {
    new DataView(ab, 0x800, len);
  }, "byteLength weirdness should have thrown");
  await gcPromise;
  assert.sameValue(ab.byteLength, 0, "detaching should work for byteLength weirdness");
}

asyncTest(async function() {
  await testByteOffset();
  await testByteLength();
});
