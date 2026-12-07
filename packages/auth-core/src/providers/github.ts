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

import { UserCredential } from '../internal/credential.js';
import { AuthError, ErrorCode, ErrorCodeMessage } from '../errors.js';
import { AuthProvider } from './provider.js';
import { OAuthCredential } from '../internal/phone.js';
import { authErrorHandler,argCheck,typeStrings } from '../errors.js';

/**
 * The GithubAuthProvider class allows you to generate credentials for Github sign-in.
 * It provides methods for obtaining credentials, adding scopes, and setting custom parameters.
 *
 * @example
 * ```ts
 * // Example usage to generate OAuthCredential using Github access token
 * const githubCredential = GithubAuthProvider.credential(undefined, 'GITHUB_ACCESS_TOKEN');
 * ```
 */
/** GitHub authentication provider. @example `const provider = new GithubAuthProvider();` */
export class GithubAuthProvider extends AuthProvider {
  private _providerType = "";

/** Describes the public `GITHUB_SIGN_IN_METHOD` value. */
  static GITHUB_SIGN_IN_METHOD: string = "github";
/** Describes the public `PROVIDER_ID` value. */
  static PROVIDER_ID: string = 'github';

/**
 * Creates this public authentication object.
 *
 * @returns The value produced by this operation.
 * @throws Throws an authentication or service error when the operation cannot complete.
 * @example
 * ```ts
 * import { GithubAuthProvider } from "@fusabase/fusabase-collections/auth";
 *
 * const provider = new GithubAuthProvider();
 * ```
 */
  constructor() {
    super(GithubAuthProvider.PROVIDER_ID);
  }

  /**
  * @property 
  */
  get providerName() {
    return GithubAuthProvider.GITHUB_SIGN_IN_METHOD;
  }

  /**
  * @property 
  */
  get providerType() {
    return this._providerType;
  }

  /**
  * @property 
  */
  set providerType(type) {
    argCheck(type, "Invalid type", true, [typeStrings.STRING]);
    this._providerType = type;
  }

/**
 * Configures or runs the credential operation.
 *
 * @param idToken - Optional identity token supplied by the provider.
 * @param accessToken - Optional OAuth access token supplied by the provider.
 * @returns The result produced by `credential`, including any requested data or handle.
 * @throws Throws an authentication or service error when the operation cannot complete.
 * @example
 * ```ts
 * import { GithubAuthProvider } from "@fusabase/fusabase-collections/auth";
 *
 * const credential = GithubAuthProvider.credential(undefined, "access-token");
 * ```
 */
  static credential(idToken?: string, accessToken?: string) {
    if (!accessToken && !idToken) {
      let err = new AuthError(ErrorCodeMessage.INVALID_ARGS,"No Token provided");
      err.status = ErrorCode.INVALID_USER_TOK;
      throw authErrorHandler(err);
    }
    argCheck(idToken, "Invalid id token", false, [typeStrings.STRING]);
    argCheck(accessToken, "Invalid access token", false, [typeStrings.STRING]);
    let oauthCreds = new OAuthCredential(GithubAuthProvider.PROVIDER_ID,
      GithubAuthProvider.GITHUB_SIGN_IN_METHOD);
    oauthCreds.accessToken = accessToken;
    oauthCreds.idToken = idToken;
    return oauthCreds;
  }

/**
 * Configures or runs the credential from result operation.
 *
 * @param userCredential - The credential result returned by a completed sign-in flow.
 * @returns The result produced by `credentialFromResult`, including any requested data or handle.
 * @throws Throws an authentication or service error when the operation cannot complete.
 * @example
 * ```ts
 * import { initializeApp } from "@fusabase/fusabase-collections/app";
 * import { getAuth, GithubAuthProvider, signInWithPopup } from "@fusabase/fusabase-collections/auth";
 *
 * const auth = getAuth(initializeApp(config));
 * const result = await signInWithPopup(auth, new GithubAuthProvider());
 * const credential = GithubAuthProvider.credentialFromResult(result);
 * ```
 */
  static credentialFromResult(userCredential: UserCredential): OAuthCredential | null {
    if (!(userCredential instanceof UserCredential)) {
      let error = new AuthError(ErrorCodeMessage.INVALID_ARGS,`Invalid credentials`);
      error.status = 400;
      throw authErrorHandler(error);
    }
    return userCredential.credential;
  }

/**
 * Configures or runs the credential from error operation.
 *
 * @param error - The authentication or service error to inspect.
 * @returns The result produced by `credentialFromError`, including any requested data or handle.
 * @throws Throws an authentication or service error when the operation cannot complete.
 * @example
 * ```ts
 * import { initializeApp } from "@fusabase/fusabase-collections/app";
 * import { getAuth, GithubAuthProvider, signInWithPopup } from "@fusabase/fusabase-collections/auth";
 *
 * const auth = getAuth(initializeApp(config));
 * try {
 *   await signInWithPopup(auth, new GithubAuthProvider());
 * } catch (error) {
 *   const credential = GithubAuthProvider.credentialFromError(error);
 * }
 * ```
 */
  static credentialFromError(error: AuthError): OAuthCredential | null {
    return null;
  }

/**
 * Configures or runs the add scope operation.
 *
 * @param scope - An OAuth scope to request.
 * @returns The result produced by `addScope`, including any requested data or handle.
 * @throws Throws an authentication or service error when the operation cannot complete.
 * @example
 * ```ts
 * import { GithubAuthProvider } from "@fusabase/fusabase-collections/auth";
 *
 * const provider = new GithubAuthProvider();
 * provider.addScope("repo");
 * ```
 */
  addScope(scope: string): this {
        throw new AuthError(ErrorCodeMessage.NOT_IMPLEMENT,'Not implemented');
    }

/**
 * Configures or runs the set custom parameters operation.
 *
 * @param params - Provider-specific OAuth parameters.
 * @returns The result produced by `setCustomParameters`, including any requested data or handle.
 * @throws Throws an authentication or service error when the operation cannot complete.
 * @example
 * ```ts
 * import { GithubAuthProvider } from "@fusabase/fusabase-collections/auth";
 *
 * const provider = new GithubAuthProvider();
 * provider.setCustomParameters({ allow_signup: "false" });
 * ```
 */
    setCustomParameters(params: Record<string, unknown>): this {
        throw new AuthError(ErrorCodeMessage.NOT_IMPLEMENT,'Not implemented');
    }
}
