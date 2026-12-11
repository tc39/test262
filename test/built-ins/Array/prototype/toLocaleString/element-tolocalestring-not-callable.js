// Copyright (C) 2026 Muhammad Haris. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-array.prototype.tolocalestring
description: >
    Throws a TypeError if the "toLocaleString" property of an element is not callable.
info: |
    Array.prototype.toLocaleString ( [ _reserved1_ [ , _reserved2_ ] ] )

    [...]
    3. Return ? JoinIndexedProperties(_array_, _length_, LocalizedListSeparator(),
       *"toLocaleString"*).

    JoinIndexedProperties ( _obj_, _length_, _separator_ [ , _methodName_ [ , _methodArgs_ ] ] )

    [...]
    Let _elementString_ be ? ToString(? Invoke(_element_, _methodName_, _methodArgs_)).
features: [Symbol]
---*/

var nonCallables = [
  [undefined, "undefined"],
  [null, "null"],
  [true, "boolean"],
  [1, "number"],
  ["", "string"],
  [Symbol(), "symbol"],
  [{}, "ordinary object"],
  [[], "array"]
];

nonCallables.forEach(function(testCase) {
  var element = {
    toLocaleString: testCase[0]
  };

  assert.throws(TypeError, function() {
    [element].toLocaleString();
  }, testCase[1]);
});

assert.throws(TypeError, function() {
  [Object.create(null)].toLocaleString();
}, "absent property");
