// Copyright (C) 2026 Peter Lafreniere. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-temporal.plaindatetime.prototype.tozoneddatetime
description: Syntactically-valid but nonexistent IANA identifiers always throw RangeError
features: [Temporal]
---*/

// "T0959-1918" is matched by both TimeZoneIANAName and AnnotatedTime.
// It shouldn't be parsed as an AnnotatedTime.
const timeZoneString = "T0959-1918";

const date = Temporal.PlainDateTime.from("2020-01-01");

assert.throws(
  RangeError,
  () => date.toZonedDateTime(timeZoneString),
  `'${timeZoneString}' is a nonexistent IANA identifier`,
);
