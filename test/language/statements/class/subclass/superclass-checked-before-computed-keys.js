// Copyright (C) 2026 Adam Ma. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-runtime-semantics-classdefinitionevaluation
description: >
  The superclass is checked, and its "prototype" property is read, before the
  computed keys of the class elements are evaluated
info: |
  ClassTail : ClassHeritage_opt { ClassBody_opt }

  ...
  8. Else,
    ...
    e. Let superclass be ? GetValue(? superclassRef).
    f. If superclass is null, then
      ...
    g. Else if IsConstructor(superclass) is false, then
      i. Throw a TypeError exception.
    h. Else,
      i. Let protoParent be ? Get(superclass, "prototype").
      ii. If protoParent is not an Object and protoParent is not null, throw a
          TypeError exception.
  ...
  26. For each ClassElement classElement of classElements, do
    a. If IsStatic of classElement is false, then
      i. Let element be Completion(ClassElementEvaluation of classElement with
         argument proto).
  ...
features: [class, computed-property-names, Proxy]
includes: [compareArray.js]
---*/

var log = [];
function key(name) {
  log.push("key " + name);
  return name;
}

assert.throws(TypeError, function() {
  class C extends 5 {
    [key("method")]() {}
  }
}, "Superclass is not a constructor");
assert.compareArray(log, [], "No computed key is evaluated for a non-constructor");

var prototypeIsNumber = new Proxy(function() {}, {
  get: function(target, name) {
    if (name === "prototype") {
      log.push("get prototype");
      return 5;
    }
    return target[name];
  }
});
assert.throws(TypeError, function() {
  class C extends prototypeIsNumber {
    [key("method")]() {}
  }
}, "The prototype of the superclass is not an object");
assert.compareArray(log, ["get prototype"], "No computed key is evaluated for a bad prototype");

log = [];
var logged = new Proxy(function() {}, {
  get: function(target, name) {
    if (name === "prototype") {
      log.push("get prototype");
    }
    return target[name];
  }
});
class D extends logged {
  [key("method")]() {}
  static [key("staticMethod")]() {}
}
assert.compareArray(log, ["get prototype", "key method", "key staticMethod"], "Order");
