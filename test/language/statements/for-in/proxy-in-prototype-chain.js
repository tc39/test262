// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-enumerate-object-properties
description: >
  for-in enumerates the properties of the objects after a Proxy in the
  prototype chain, using the prototype that the Proxy reports
info: |
  EnumerateObjectProperties ( O )

  ...
  Enumerating the properties of the target object includes enumerating
  properties of its prototype, and the prototype of the prototype, and so on,
  recursively; but a property of a prototype is not processed if it has the
  same name as a property that has already been processed by the iterator's
  next method. ... The enumerable property names of prototype objects must be
  obtained by invoking EnumerateObjectProperties passing the prototype object
  as the argument.
features: [Proxy]
includes: [compareArray.js]
---*/

function keys(object) {
  var result = [];
  for (var key in object) {
    result.push(key);
  }
  return result.sort();
}

var behindProxy = { fromTargetPrototype: 1 };
var proxy = new Proxy(Object.create(behindProxy, {
  fromTarget: { value: 1, enumerable: true }
}), {});
var child = Object.create(proxy, {
  own: { value: 1, enumerable: true }
});
assert.compareArray(
  keys(child),
  ["fromTarget", "fromTargetPrototype", "own"],
  "Prototype of the Proxy target"
);

var fromTrap = { fromTrap: 1 };
var proxyWithTrap = new Proxy({ fromTarget: 1 }, {
  getPrototypeOf: function() {
    return fromTrap;
  }
});
assert.compareArray(
  keys(Object.create(proxyWithTrap)),
  ["fromTarget", "fromTrap"],
  "Prototype from the getPrototypeOf trap"
);
