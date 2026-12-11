// Copyright (C) 2026 Muhammad Haris. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-array.prototype.tolocalestring
description: >
    A null result from the "toLocaleString" method of an element is converted to the String "null".
info: |
    Array.prototype.toLocaleString ( [ _reserved1_ [ , _reserved2_ ] ] )

    [...]
    3. Return ? JoinIndexedProperties(_array_, _length_, LocalizedListSeparator(),
       *"toLocaleString"*).

    JoinIndexedProperties ( _obj_, _length_, _separator_ [ , _methodName_ [ , _methodArgs_ ] ] )

    [...]
    Let _elementString_ be ? ToString(? Invoke(_element_, _methodName_, _methodArgs_)).
---*/

var element = {
  toLocaleString: function() {
    return null;
  }
};

assert.sameValue([element].toLocaleString(), "null");
