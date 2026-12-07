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

import { EmailAuthCredential, UserCredential } from '../internal/credential.js';
import { AuthError, ErrorCode, ErrorCodeMessage } from '../errors.js';
import { AuthProvider } from './provider.js';
import { OAuthCredential } from '../internal/phone.js';
import { authErrorHandler,argCheck,typeStrings } from '../errors.js';

/**
 * The GoogleAuthProvider class allows you to generate credentials for Google sign-in.
 * It provides methods for obtaining credentials, adding scopes, and setting custom parameters.
 *
 * @example
 * ```ts
 * // Example usage to generate OAuthCredential using Google ID token and access token
 * const googleCredential = GoogleAuthProvider.credential('GOOGLE_ID_TOKEN', 'GOOGLE_ACCESS_TOKEN');
 * ```
 */
/** Google authentication provider. @example `const provider = new GoogleAuthProvider();` */
export class GoogleAuthProvider extends AuthProvider {
  private _providerType = "";
  private scopes: string[];
  private customParameters: Record<string, unknown>;

  /** Provider ID for Google sign-in */
    static PROVIDER_ID: string = 'google';

    /** Sign-in method for Google authentication */
    static GOOGLE_SIGN_IN_METHOD: string = 'google';

/**
 * Constructs a GoogleAuthProvider instance with the supplied configuration.
 *
 * @returns The result produced by `constructor`, including any requested data or handle.
 */
  constructor() {
    super(GoogleAuthProvider.PROVIDER_ID);
    this.scopes = [];
    this.customParameters = {};
  }

  /**
  * @property
  */
  get providerName() {
    return GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD;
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
     * Creates an OAuthCredential using the provided Google idToken and accessToken.
     * This method is used to authenticate users via Google OAuth.
     *
     * @param idToken The ID token obtained from the Google sign-in.
     * @param accessToken The access token obtained from the Google sign-in.
     * @returns An OAuthCredential object that can be used for sign-in or linking a provider.
     *
     * @example
     * ```ts
     * const googleCredential = GoogleAuthProvider.credential('GOOGLE_ID_TOKEN', 'GOOGLE_ACCESS_TOKEN');
     * console.log(googleCredential);
     * ```
     */
  static credential(idToken?: string, accessToken?: string): OAuthCredential {
    if (!accessToken && !idToken) {
      let err = new AuthError(ErrorCodeMessage.INVALID_ARGS,"No Token provided");
      throw authErrorHandler(err);
    }
    argCheck(idToken, "Invalid id token", false, [typeStrings.STRING]);
    argCheck(accessToken, "Invalid access token", false, [typeStrings.STRING]);

    let oauthCreds = new OAuthCredential(GoogleAuthProvider.PROVIDER_ID,
      GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD);
    oauthCreds.accessToken = accessToken;
    oauthCreds.idToken = idToken;
    return oauthCreds;
  }

  /**
     * Extracts an OAuthCredential from the user credential object.
     * This method allows you to extract the credentials that were used during the sign-in or link operation.
     *
     * @param userCredential The UserCredential object returned after a successful sign-in or link operation.
     * @returns An OAuthCredential or null if not available.
     *
     * @example
     * ```ts
     * const userCredential: UserCredential = await signInWithGoogle('GOOGLE_ID_TOKEN', 'GOOGLE_ACCESS_TOKEN');
     * const googleCredential = GoogleAuthProvider.credentialFromResult(userCredential);
     * console.log(googleCredential);
     * ```
     */
    static credentialFromResult(userCredential: UserCredential): OAuthCredential | null {
    if (!(userCredential instanceof UserCredential)) {
      let error = new AuthError(ErrorCodeMessage.INVALID_ARGS,`Invalid credentials`);
      throw authErrorHandler(error);
    }
    return userCredential.credential;
  }

  /**
     * Extracts an OAuthCredential from an AuthError.
     * This method helps to extract credentials from an AuthError if available.
     *
     * @param error The error object that occurred during the sign-in or link process.
     * @returns An OAuthCredential or null if not available from the error.
     *
     * @example
     * ```ts
 * import { initializeApp } from "@fusabase/fusabase-collections/app";
 * import { getAuth } from "@fusabase/fusabase-collections/auth";
 *
 * const app = initializeApp(config);
 * const auth = getAuth(app)
     * try {
     *   // Attempt some auth operation that might throw an error
     * } catch (error) {
     *   const googleCredential = GoogleAuthProvider.credentialFromError(error);
     *   console.log(googleCredential);
     * }
     * ```
     */
    static credentialFromError(error: AuthError): OAuthCredential | null {
        if (!(error instanceof AuthError)) {
          return null;
        }
        return null;
    }

  /**
     * Adds additional scope to the Google OAuth provider.
     * Scopes allow you to request additional user data from Google, such as profile or email.
     *
     * @param scope The scope to add to the Google OAuth request.
     * @returns The current instance of GoogleAuthProvider for method chaining.
     *
     * @example
     * ```ts
     * const provider = new GoogleAuthProvider();
     * provider.addScope('email').addScope('profile');
     * ```
     */
    addScope(scope: string): this {
      if (!this.scopes) {
        this.scopes = [];
      }
      this.scopes.push(scope);
      return this;
    }

    /**
     * Sets custom parameters for the Google OAuth provider.
     * Custom parameters allow you to control the behavior of the Google OAuth flow.
     *
     * @param params A record of key-value pairs for the custom parameters.
     * @returns The current instance of GoogleAuthProvider for method chaining.
     *
     * @example
     * ```ts
     * const provider = new GoogleAuthProvider();
     * provider.setCustomParameters({ prompt: 'select_account' });
     * ```
     */
    setCustomParameters(params: Record<string, unknown>): this {
      this.customParameters = params;
      return this;
    }
}
