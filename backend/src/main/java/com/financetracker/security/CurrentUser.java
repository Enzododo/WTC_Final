package com.financetracker.security;

/**
 * TODO (auth step): this is a placeholder. Once auth is wired back in, uid()
 * should read the authenticated principal from SecurityContextHolder instead
 * of returning a hardcoded value, e.g.:
 *
 *   Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
 *   return principal.toString();
 *
 * Until then every transaction is attributed to this single placeholder user
 * so the rest of the app (entities, repositories, services, controllers) can
 * be built and tested without an auth provider in the loop.
 */
public final class CurrentUser {

    private static final String PLACEHOLDER_UID = "local-dev-user";

    private CurrentUser() {
    }

    public static String uid() {
        return PLACEHOLDER_UID;
    }
}
