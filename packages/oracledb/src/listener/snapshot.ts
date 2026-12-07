// Copyright (c) 2015, 2025, Oracle and/or its affiliates.

//-----------------------------------------------------------------------------
//
// This software is dual-licensed to you under the Universal Permissive License
// (UPL) 1.0 as shown at https://oss.oracle.com/licenses/upl and Apache License
// 2.0 as shown at http://www.apache.org/licenses/LICENSE-2.0. You may choose
// either license.
//
// If you elect to accept the software under the Apache License, Version 2.0,
// the following applies:
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//    https://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
//-----------------------------------------------------------------------------
//
import { oracledbErrorHandler } from "../util/utils.js";

/**
 * Describes metadata associated with a document or query snapshot.
 *
 * @example
 * ```ts
 * onSnapshot(tasksQuery, snapshot => console.log(snapshot.metadata));
 * ```
 */
export class SnapshotMetadata {
/** Describes the public `fromCache` value. */
  public readonly fromCache: boolean;
/** Describes the public `hasPendingWrites` value. */
  public readonly hasPendingWrites: boolean;

/**
 * Constructs a SnapshotMetadata instance with the supplied configuration.
 *
 * @param frCache - The frCache accepted by this operation.
 * @param pendingWrites - The pendingWrites accepted by this operation.
 * @returns The result produced by `constructor`, including any requested data or handle.

 * @example
 * ```ts
 * import { doc } from "@fusabase/fusabase-collections/oracledb";
 * const taskRef = doc(oracledb, "tasks", "task-42");
 * void taskRef;
 * ```
 */
  constructor(frCache: boolean, pendingWrites: boolean) {
    this.fromCache = frCache;
    this.hasPendingWrites = pendingWrites;
  }

/**
 * Configures or runs the is equal operation.
 *
 * @param other - The value to compare with this value.
 * @returns The result produced by `isEqual`, including any requested data or handle.

 * @example
 * ```ts
 * import { doc } from "@fusabase/fusabase-collections/oracledb";
 * const taskRef = doc(oracledb, "tasks", "task-42");
 * void taskRef;
 * ```
 */
  isEqual(other: SnapshotMetadata): boolean {
    if (!(other instanceof SnapshotMetadata)) {
      const error = new Error("The other instance to be compared should be an instance of SnapshotMetadata") as Error & { status?: number };
      error.status = 400;
      throw oracledbErrorHandler(error);
    }
    return (
      this.fromCache === other.fromCache &&
      this.hasPendingWrites === other.hasPendingWrites
    );
  }
}
