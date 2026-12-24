// Copyright (C) 2026 Riya Amemiya. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-temporal.plainmonthday.prototype.toplaindate
description: >
  era and eraYear are validated even when year alone is enough to determine the
  date.
info: |
  Temporal.PlainMonthDay.prototype.toPlainDate ( item )

  6. Let inputFields be ? PrepareCalendarFields(calendar, item, « year », « »,
     « »).
  7. Let mergedFields be CalendarMergeFields(calendar, fields, inputFields).
  8. Let isoDate be ? CalendarDateFromFields(calendar, mergedFields,
     constrain).

  NonISOResolveFields ( calendar, fields, type )

  11. If CalendarSupportsEra(calendar) is true, then
    a. If fields.[[Era]] is not unset and fields.[[EraYear]] is unset, throw a
       TypeError exception.
    b. If fields.[[EraYear]] is not unset and fields.[[Era]] is unset, throw a
       TypeError exception.
  14. If CalendarSupportsEra(calendar) is true and fields.[[EraYear]] is not
      unset, then
    a. Let canonicalEra be CanonicalizeEraInCalendar(calendar, fields.[[Era]]).
    b. If canonicalEra is undefined, throw a RangeError exception.
features: [Temporal, Intl.Era-monthcode]
---*/

assert.throws(TypeError, () => Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, era: "ce" }), "gregory era without eraYear");
assert.throws(TypeError, () => Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, eraYear: 2020 }), "gregory eraYear without era");
assert.throws(TypeError, () => Temporal.PlainMonthDay.from({ calendar: "japanese", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, era: "reiwa" }), "japanese era without eraYear");
assert.throws(TypeError, () => Temporal.PlainMonthDay.from({ calendar: "hebrew", monthCode: "M03", day: 1 }).toPlainDate({ year: 5784, era: "am" }), "hebrew era without eraYear");
assert.throws(TypeError, () => Temporal.PlainMonthDay.from({ calendar: "roc", monthCode: "M03", day: 1 }).toPlainDate({ year: 109, eraYear: 109 }), "roc eraYear without era");
assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, era: "xx", eraYear: 2020 }), "gregory unknown era");
assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "japanese", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, era: "xx", eraYear: 2 }), "japanese unknown era");

assert.sameValue(
  Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, era: undefined, eraYear: undefined }).toString(),
  "2020-03-01[u-ca=gregory]",
  "undefined era and eraYear are treated as absent"
);
assert.sameValue(
  Temporal.PlainMonthDay.from({ calendar: "chinese", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020, era: "ce" }).toString(),
  Temporal.PlainMonthDay.from({ calendar: "chinese", monthCode: "M03", day: 1 }).toPlainDate({ year: 2020 }).toString(),
  "era is ignored in a calendar without eras"
);
