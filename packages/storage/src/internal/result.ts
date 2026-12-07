// Copyright (c) 2015, 2026, Oracle and/or its affiliates.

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

/**
 * Class representing the result of a list operation.
 *
 * @example
 * ```ts
 * const result = await list(fileRef);
 * console.log(result.items);
 * ```
 */
export class ListResult {
  /** Array of items (files/references) in the list. */
  items: any[];
  /** Token for the next page of results, or null if no more pages. */
  nextPageToken: string | null;
  /** Array of prefixes (directories) in the list. */
  prefixes: any[];

/**
 * Constructs a ListResult instance with the supplied configuration.
 *
 * @param data - The document or request data to write.
 * @returns The result produced by `constructor`, including any requested data or handle.

 * @example
 * ```ts
 * import { getStorage, ref } from "@fusabase/fusabase-collections/storage";
 * const productImage = ref(getStorage(app), "product-images/chair-42.jpg");
 * void productImage;
 * ```
 */
  constructor(data: { items: any[]; prefixes: any[]; nextPageToken: string | null }) {
    this.items = data.items;
    this.prefixes = data.prefixes;
    this.nextPageToken = data.nextPageToken ?? null;
  }
}
