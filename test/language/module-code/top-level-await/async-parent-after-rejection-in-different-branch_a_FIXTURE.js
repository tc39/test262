// Copyright (C) 2026 Aditya Chandrajit Deore. All rights reserved.
// This code is governed by the BSD license found in the LICENSE file.

import "./async-parent-after-rejection-in-different-branch_c_FIXTURE.js";
import { aRan, logs } from "./async-parent-after-rejection-in-different-branch_setup_FIXTURE.js";

logs.push("a");
aRan.resolve();
