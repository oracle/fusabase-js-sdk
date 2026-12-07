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

import { Auth } from '../types/auth.js';
import { ActionCodeSettings } from '../types/action-code.js';
import { authErrorHandler,argCheck,typeStrings, AuthError, ErrorCodeMessage } from '../errors.js';

/**
 * Sends a password reset email to the given email address.
 *
 * @param auth - The Auth instance.
 * @param email - The email to which the reset link should be sent.
 * @param actionCodeSettings - Optional action code settings.
 * @returns A promise that resolves when the email has been sent.
 * @example
 * ```ts
 * import { initializeApp } from "@fusabase/fusabase-collections/app";
 * import { getAuth } from "@fusabase/fusabase-collections/auth";
 *
 * const app = initializeApp(config);
 * const auth = getAuth(app)
 * await sendPasswordResetEmail(auth, "person@example.com");
 * ```
 */
export function sendPasswordResetEmail(
  auth: Auth,
  email: string,
  actionCodeSettings?: ActionCodeSettings
): Promise<void> {
  if (!(auth instanceof Auth)) {
        let error = new AuthError(ErrorCodeMessage.INVALID_ARGS,"Invalid authentication instance");
        error.status = 400;
        throw authErrorHandler(error);
    }
    return auth.sendPasswordResetEmail(email, actionCodeSettings);
}


/**
 * Verifies a password reset code sent via email.
 *
 * @param auth - The Auth instance.
 * @param code - The password reset code.
 * @returns A promise resolving with the email address associated with the code.
 * @example
 * ```ts
 * import { initializeApp } from "@fusabase/fusabase-collections/app";
 * import { getAuth } from "@fusabase/fusabase-collections/auth";
 *
 * const app = initializeApp(config);
 * const auth = getAuth(app)
 * const email = await verifyPasswordResetCode(auth, code);
 * ```
 */
export function verifyPasswordResetCode(
  auth: Auth,
  code: string
): Promise<string> {
  if (!(auth instanceof Auth)) {
        let error = new AuthError(ErrorCodeMessage.INVALID_ARGS,"Invalid authentication instance");
        error.status = 400;
        throw authErrorHandler(error);
    }
    return auth.verifyPasswordResetCode(code);
}


/**
 * Completes the password reset process by verifying the reset code and
 * updating the user's password.
 *
 * Example:
 * ```ts
 * import { confirmPasswordReset, getAuth } from '@fusabase/fusabase-collections/auth';
 *
 * const auth = getAuth();
 * await confirmPasswordReset(auth, actionCode, newPassword);
 * ```
 *
 * @param auth - The Auth instance.
 * @param code - The out-of-band code from the password reset email link.
 * @param newPassword - The user's new password.
 *
 * @returns A promise that resolves when the password has been reset.
 *          Rejects with an error if the code is invalid or expired.
 * @example
 * ```ts
 * import { initializeApp } from "@fusabase/fusabase-collections/app";
 * import { getAuth } from "@fusabase/fusabase-collections/auth";
 *
 * const app = initializeApp(config);
 * const auth = getAuth(app)
 * await confirmPasswordReset(auth, code, newPassword);
 * ```
 */
export function confirmPasswordReset(
  auth: Auth,
  code: string,
  newPassword: string
): Promise<void> {
  if (!(auth instanceof Auth)) {
        let error = new AuthError(ErrorCodeMessage.INVALID_ARGS,"Invalid authentication instance");
        error.status = 400;
        throw authErrorHandler(error);
    }
    return auth.confirmPasswordReset(code, newPassword);
}
