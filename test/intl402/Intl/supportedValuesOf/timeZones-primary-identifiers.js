// Copyright (C) 2026 Aditya Chandrajit Deore. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

/*---
esid: sec-intl.supportedvaluesof
description: >
  The returned "timeZone" values are primary time zone identifiers, not
  non-primary Link names.
info: |
  Intl.supportedValuesOf ( key )

  ...
  6. Else if key is "timeZone", then
    a. Let list be ! AvailablePrimaryTimeZoneIdentifiers( ).
  ...

  AvailablePrimaryTimeZoneIdentifiers ( )

  1. Let records be AvailableNamedTimeZoneIdentifiers( ).
  2. Let result be a new empty List.
  3. For each Time Zone Identifier Record record of records, do
    a. If record.[[Identifier]] is record.[[PrimaryIdentifier]], then
      i. Append record.[[Identifier]] to result.
  4. Sort result in order as if an Array of the same values had been sorted
     using %Array.prototype.sort% using undefined as comparefn.
  5. Return result.
features: [Intl-enumeration, canonical-tz]
---*/

// Each pair is a primary identifier (a Zone, or a Link name listed in the
// TZ column of zone.tab) and the non-primary Link name for the same zone.
// Only the primary identifier may be returned.
const primaryAndNonPrimary = [
  ["Africa/Asmara", "Africa/Asmera"],
  ["America/Nuuk", "America/Godthab"],
  ["Asia/Ho_Chi_Minh", "Asia/Saigon"],
  ["Asia/Kathmandu", "Asia/Katmandu"],
  ["Asia/Kolkata", "Asia/Calcutta"],
  ["Asia/Yangon", "Asia/Rangoon"],
  ["Atlantic/Faroe", "Atlantic/Faeroe"],
  ["Europe/Kyiv", "Europe/Kiev"],
];

const timeZones = Intl.supportedValuesOf("timeZone");

for (const [primary, nonPrimary] of primaryAndNonPrimary) {
  assert(timeZones.includes(primary),
         `${primary} is a primary time zone identifier and must be included`);
  assert(!timeZones.includes(nonPrimary),
         `${nonPrimary} is a non-primary Link name and must not be included`);
}
