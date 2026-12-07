// Copyright (c) 2015, 2026, Oracle and/or its affiliates.

//-----------------------------------------------------------------------------
//
// This software is dual-licensed to you under the Universal Permissive License
// (UPL) 1.0 as shown at https://oss.oracle.com/licenses/upl and Apache License
// 2.0. You may choose either license.
//
// If you elect to accept the software under the Apache License, Version 2.0,
// the following applies:
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    https://oss.oracle.com/licenses/upl
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
//-----------------------------------------------------------------------------

import { Component, _registerComponent } from "./runtime/app/index.js";
import { Auth, type Dependencies } from "./runtime/auth-core/types/auth.js";

/** Registers the private Auth Core component used by the relational client. */
export function registerRelationalAuth(): void {
  _registerComponent(
    new Component<Auth>(
      "auth",
      (container, { options }) => {
        const app = container.getProvider("app").getImmediate();
        return new Auth(app, options as Dependencies | undefined);
      },
      "PRIVATE",
      auth => auth._delete()
    ).setInstantiationMode("EXPLICIT")
  );
}
