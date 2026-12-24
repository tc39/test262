// Copyright (C) 2026 Riya Amemiya. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-temporal.plainmonthday.prototype.toplaindate
description: >
  When the argument supplies era, eraYear, and year, and the arithmetic year
  of era and eraYear differs from year, a RangeError is thrown instead of
  silently using year.
info: |
  Temporal.PlainMonthDay.prototype.toPlainDate ( item )

  5. Let fields be ISODateToFields(calendar, plainMonthDay.[[ISODate]],
     month-day).
  6. Let inputFields be ? PrepareCalendarFields(calendar, item, « year », « »,
     « »).
  7. Let mergedFields be CalendarMergeFields(calendar, fields, inputFields).
  8. Let isoDate be ? CalendarDateFromFields(calendar, mergedFields,
     constrain).

  CalendarExtraFields ( calendar, fields )

  1. If fields contains an element equal to year and
     CalendarSupportsEra(calendar) is true, then
    a. Return « era, era-year ».

  CalendarDateFromFields ( calendar, fields, overflow )

  1. Perform ? CalendarResolveFields(calendar, fields, date).

  NonISOResolveFields ( calendar, fields, type )

  14. If CalendarSupportsEra(calendar) is true and fields.[[EraYear]] is not
     unset, then
    c. Let arithmeticYear be CalendarDateArithmeticYearForEraYear(calendar,
       canonicalEra, fields.[[EraYear]]).
    d. If fields.[[Year]] is not unset, and fields.[[Year]] ≠ arithmeticYear,
       throw a RangeError exception.
features: [Temporal, Intl.Era-monthcode]
---*/

assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ era: "ce", eraYear: 2020, year: 2021 }), "gregory ce 2020 with year 2021");
assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ era: "bce", eraYear: 1, year: 1 }), "gregory bce 1 with year 1");
assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "japanese", monthCode: "M03", day: 1 }).toPlainDate({ era: "reiwa", eraYear: 2, year: 2021 }), "japanese reiwa 2 with year 2021");
assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "hebrew", monthCode: "M05L", day: 30 }).toPlainDate({ era: "am", eraYear: 5785, year: 5784 }), "hebrew am 5785 with year 5784");
assert.throws(RangeError, () => Temporal.PlainMonthDay.from({ calendar: "roc", monthCode: "M03", day: 1 }).toPlainDate({ era: "broc", eraYear: 1, year: 1 }), "roc broc 1 with year 1");

assert.sameValue(
  Temporal.PlainMonthDay.from({ calendar: "gregory", monthCode: "M03", day: 1 }).toPlainDate({ era: "ce", eraYear: 2020, year: 2020 }).toString(),
  "2020-03-01[u-ca=gregory]",
  "consistent era, eraYear, and year are accepted"
);
assert.sameValue(
  Temporal.PlainMonthDay.from({ calendar: "japanese", monthCode: "M03", day: 1 }).toPlainDate({ era: "heisei", eraYear: 32, year: 2020 }).toString(),
  "2020-03-01[u-ca=japanese]",
  "an era year past the end of its era is consistent with the same arithmetic year"
);
