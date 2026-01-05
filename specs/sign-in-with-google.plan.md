# Sign In with Google Test Plan

## Application Overview

This test plan covers the Google OAuth authentication flow for the AUTOMATIK application. The primary user journey involves visiting the sign-in page, clicking the "Sign in with Google" button, completing the Google OAuth flow, and being redirected to the organization-type setup page. The test suite focuses on this complete authentication flow, including button visibility, interaction, OAuth flow initiation, and successful redirect to the next step in the authentication process.

## Test Scenarios

### 1. Happy Path - Complete Google Sign In Flow

**Seed:** `tests/seed.spec.ts`

#### 1.1. 1. User navigates to sign-in page

**File:** `tests/sign-in-google/01-page-loads.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Wait for page to fully load
  3. Verify the page displays correctly with all elements loaded

**Expected Results:**
  - Sign-in page loads successfully
  - Page title displays 'AUTOMATIK'
  - Logo is rendered
  - Main heading 'Sign in to get started' is visible
  - Google sign-in button is displayed below the email/password form

#### 1.2. 2. User sees the Google sign-in button

**File:** `tests/sign-in-google/02-button-visibility.spec.ts`

**Steps:**
  1. Verify the Google sign-in button is visible
  2. Verify the button displays Google logo icon
  3. Verify the button text reads 'Sign in with Google'
  4. Verify button styling and layout matches design system

**Expected Results:**
  - Google sign-in button is visible in the form section
  - Button displays Google logo icon
  - Button text clearly reads 'Sign in with Google'
  - Button is properly styled with border and padding
  - Button is horizontally centered within the form

#### 1.3. 3. User clicks the Google sign-in button

**File:** `tests/sign-in-google/03-button-click.spec.ts`

**Steps:**
  1. Click on the Google sign-in button
  2. Monitor network requests
  3. Capture the API request to '/auth/signin/oauth'
  4. Wait for API response

**Expected Results:**
  - POST request is sent to '/auth/signin/oauth' endpoint
  - Request is sent to the correct API domain
  - Request includes proper headers
  - API returns 200 status with oAuthUrl in response

#### 1.4. 4. Backend initiates OAuth flow with Google

**File:** `tests/sign-in-google/04-oauth-api-response.spec.ts`

**Steps:**
  1. Verify POST request to '/auth/signin/oauth' is made
  2. Wait for API response
  3. Verify response contains oAuthUrl property
  4. Verify oAuthUrl points to Google OAuth consent screen

**Expected Results:**
  - API response contains oAuthUrl property with valid Google OAuth URL
  - Response includes all required parameters for Google authentication
  - Response is received within acceptable time (< 5 seconds)

#### 1.5. 5. User is redirected to Google OAuth consent screen

**File:** `tests/sign-in-google/05-redirect-google.spec.ts`

**Steps:**
  1. After successful API response, verify redirect is initiated
  2. Check window.location.href is updated with oAuthUrl
  3. Verify user is taken to Google's OAuth page

**Expected Results:**
  - User is redirected to Google's OAuth consent screen
  - Redirect URL contains Google OAuth parameters
  - Page changes to Google login/consent page
  - User is no longer on AUTOMATIK sign-in page

#### 1.6. 6. After successful OAuth, user is redirected to organization-type

**File:** `tests/sign-in-google/06-redirect-organization-type.spec.ts`

**Steps:**
  1. Complete Google OAuth authentication
  2. Verify redirect to '/organization-type' route
  3. Verify organization type selection page loads
  4. Verify user is authenticated for next steps

**Expected Results:**
  - After successful Google authentication, user is redirected to organization-type page
  - URL shows '/organization-type'
  - Organization type selection form is displayed
  - User session contains valid authentication tokens

### 2. Google Sign In Button - UI and Interaction

**Seed:** `tests/seed.spec.ts`

#### 2.1. Google sign-in button styling is correct

**File:** `tests/sign-in-google/button-styling.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Inspect the Google sign-in button element
  3. Verify button border styling
  4. Verify button has proper padding and rounded corners
  5. Verify button is properly aligned
  6. Hover over button and verify cursor changes to pointer

**Expected Results:**
  - Button has consistent border styling matching the design system
  - Button padding and border-radius match form elements
  - Button is properly aligned with other form elements
  - Cursor changes to pointer when hovering over the button

#### 2.2. Google sign-in button is responsive on mobile

**File:** `tests/sign-in-google/mobile-responsiveness.spec.ts`

**Steps:**
  1. Set viewport to mobile size (375x667)
  2. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  3. Verify Google sign-in button is visible and fully displayed
  4. Verify button dimensions are appropriate for mobile
  5. Verify button is clickable on mobile

**Expected Results:**
  - Button is rendered correctly on mobile viewport (375x667)
  - Button size is appropriate for touch interaction
  - Button does not overflow or get cut off
  - Button remains clickable on mobile screens

#### 2.3. Google sign-in button is responsive on tablet

**File:** `tests/sign-in-google/tablet-responsiveness.spec.ts`

**Steps:**
  1. Set viewport to tablet size (768x1024)
  2. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  3. Verify Google sign-in button is visible and properly formatted
  4. Verify button spacing matches design on tablet

**Expected Results:**
  - Button is rendered correctly on tablet viewport (768x1024)
  - Button maintains proper proportions and spacing
  - Button is fully functional on tablet devices

#### 2.4. Google sign-in button is responsive on desktop

**File:** `tests/sign-in-google/desktop-responsiveness.spec.ts`

**Steps:**
  1. Set viewport to desktop size (1920x1080)
  2. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  3. Verify Google sign-in button is visible and properly formatted

**Expected Results:**
  - Button is rendered correctly on desktop (1920x1080)
  - Button spacing and alignment match design system
  - Button is fully clickable on desktop

### 3. Form State and Independence

**Seed:** `tests/seed.spec.ts`

#### 3.1. Google sign-in button does not interfere with email/password form

**File:** `tests/sign-in-google/form-isolation.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Enter email and password in form fields
  3. Verify form values are retained
  4. Click Google sign-in button
  5. Verify OAuth is initiated, not form submission

**Expected Results:**
  - Email and password fields accept input normally
  - Google sign-in button initiates OAuth flow, not form submission
  - Form values are not cleared by Google button click
  - Two authentication methods are independent

#### 3.2. Google sign-in works regardless of form validation

**File:** `tests/sign-in-google/form-validation-independence.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Leave email and password fields empty (invalid form)
  3. Click Google sign-in button
  4. Verify OAuth flow is initiated

**Expected Results:**
  - Google sign-in button is clickable even when form is invalid
  - Form validation errors do not block OAuth flow
  - OAuth flow is triggered independently of form validation

### 4. Error Handling and Recovery

**Seed:** `tests/seed.spec.ts`

#### 4.1. Handle API errors gracefully

**File:** `tests/sign-in-google/api-error-handling.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Mock API to return error response
  3. Click on the Google sign-in button
  4. Observe error handling and user feedback

**Expected Results:**
  - If API returns error, application handles it gracefully
  - Error message is displayed to user
  - User remains on sign-in page to retry

#### 4.2. Handle network failures gracefully

**File:** `tests/sign-in-google/network-error-handling.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Simulate network connection failure
  3. Click on the Google sign-in button
  4. Observe error handling behavior

**Expected Results:**
  - Network error is caught and handled
  - Error message is displayed to user
  - User can retry the Google sign-in action

#### 4.3. Handle invalid OAuth response

**File:** `tests/sign-in-google/invalid-response-handling.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Mock API to return response without oAuthUrl
  3. Click on the Google sign-in button
  4. Observe error handling

**Expected Results:**
  - Application handles missing oAuthUrl in response
  - Error is handled without crashing
  - User is notified of the issue
  - User can attempt to sign in again

#### 4.4. Button is functional after failed attempt

**File:** `tests/sign-in-google/retry-functionality.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Click Google sign-in and trigger a failure
  3. Wait for error handling to complete
  4. Click Google sign-in button again
  5. Verify new API call is initiated

**Expected Results:**
  - Button remains functional after failed attempt
  - Second click initiates a new API call
  - No state issues or memory leaks from previous attempt

### 5. Page Navigation and Related Links

**Seed:** `tests/seed.spec.ts`

#### 5.1. Related navigation links are accessible

**File:** `tests/sign-in-google/related-links.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Verify 'Sign up' link is visible and functional
  3. Verify 'Forgot Password' link is visible
  4. Verify 'Terms of Service' link is visible
  5. Verify 'Privacy Policy' link is visible

**Expected Results:**
  - 'Sign up' link is visible and clickable
  - 'Forgot Password' link is visible and clickable
  - 'Terms of Service' link is visible
  - 'Privacy Policy' link is visible
  - All links have correct href attributes

#### 5.2. Right-side carousel displays correctly

**File:** `tests/sign-in-google/carousel-visibility.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in on desktop
  2. Verify carousel is visible on the right side
  3. Verify carousel contains feature cards
  4. Verify carousel navigation is functional

**Expected Results:**
  - Carousel is visible on right side (desktop view)
  - Feature cards display with correct content
  - Carousel navigation is functional
  - All carousel elements are properly styled

### 6. Security Validation

**Seed:** `tests/seed.spec.ts`

#### 6.1. API call uses secure HTTPS protocol

**File:** `tests/sign-in-google/security-https.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Monitor network requests
  3. Click Google sign-in button
  4. Verify request uses HTTPS protocol

**Expected Results:**
  - API call uses HTTPS protocol (not HTTP)
  - Request is sent over secure connection
  - All authentication traffic is encrypted

#### 6.2. Form credentials are not sent with OAuth request

**File:** `tests/sign-in-google/security-no-form-data.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Enter email and password
  3. Monitor network request payload
  4. Click Google sign-in button
  5. Verify form data is not included in OAuth request

**Expected Results:**
  - Email and password fields are not included in OAuth request
  - OAuth request is independent of form data
  - No credentials leak to third parties

#### 6.3. OAuth URL is not exposed in page source or logs

**File:** `tests/sign-in-google/security-data-exposure.spec.ts`

**Steps:**
  1. Navigate to https://dev.app.tryautomatik.com/auth/sign-in
  2. Click Google sign-in button
  3. Wait for API response
  4. Check page HTML source for OAuth URL
  5. Check browser console for sensitive data

**Expected Results:**
  - OAuth URL is not exposed in page source
  - OAuth URL is not logged to browser console
  - Sensitive data handling is secure
