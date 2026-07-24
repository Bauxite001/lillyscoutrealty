You are working inside an **existing Figma Make project** for **Lillys Scout Realty Ltd**, a property investment company selling land and houses in Abuja, Nigeria.

**IMPORTANT:**

* Do **NOT** redesign, replace, or modify the existing public website except where explicitly stated below.
* Extend the existing project by adding a **fully functional, login-protected Admin Dashboard module**.
* The admin panel must exist inside the same project but be completely separate from the public website.
* The admin must have its own layout, authentication, sidebar navigation, and routes.
* The public website must continue to function exactly as it currently does.

---

# ADD ADMIN LINK TO EXISTING WEBSITE

Modify the existing website header/navigation by adding a new navigation item:

**Admin**

Requirements:

* Place it as the final navigation item before any CTA button.
* Match the existing navigation styling.
* Clicking it opens:

/admin/login

No other changes should be made to the public website navigation.

---

# ADMIN ROUTES

Create these routes:

/admin/login
/admin
/admin/listings
/admin/inquiries
/admin/bookings
/admin/transactions
/admin/settings

These routes must use a completely separate admin layout and must NOT use the public website's:

* Header
* Footer
* Navigation
* Hero
* Page layout

---

# BRAND STYLING

Use the same brand identity as the public website.

Primary:
Deep Forest Green
#0F3D2E

Accent:
Gold/Tan
#C8A25C

Background:
Off-white
#F8F7F4

Cards:
White
#FFFFFF

Text:
Charcoal
#1E1E1E

The admin should feel professional, modern, clean, minimal, and data-focused.

Use:

* rounded cards
* clean tables
* subtle shadows
* simple forms
* consistent spacing
* desktop-first layout

---

# GLOBAL ADMIN LAYOUT

Create a dedicated admin layout.

Left Sidebar

Navigation items:

Dashboard

Listings

Inquiries

Bookings

Transactions

Settings

Log Out

Top Header

Display the page title on the left.

On the top-right include a persistent button with a Door or Arrow-Out icon.

Label:

Exit to Website

Tooltip:

Back to Website

This button must remain visible on every admin page.

Clicking it returns users to:

/

---

# LOGIN PAGE

Route

/admin/login

Header

Admin Login

Subtext

Sign in to manage Lillys Scout Realty listings and inquiries.

Fields

Email Address

Password

Checkbox

Remember me

Primary Button

Sign In

Secondary Link

Forgot Password?

Validation Error

Incorrect email or password. Please try again.

Successful login redirects to

/admin

---

# FORGOT PASSWORD

Header

Reset Your Password

Subtext

Enter your admin email and we'll send you a reset link.

Field

Email Address

Button

Send Reset Link

Confirmation

If an account exists with that email, a reset link is on its way.

---

# DASHBOARD

Route

/admin

Header

Welcome back, [Admin Name]

Subtext

Here's what's happening across your listings today.

Summary Cards

Total Listings

[X] properties live

New Inquiries

[X] this month

Inspection Bookings

[X] pending

Total Revenue

₦[X] this month

Quick Actions

* Add New Listing

View All Inquiries

Dashboard Sections

Recent Inquiries

Recent Bookings

Recent Transactions

Listings Performance

Use a clean line or bar chart.

Empty State

Nothing to show yet.

Once you add listings and start receiving inquiries, your activity will appear here.

---

# LISTINGS

Route

/admin/listings

Header

Manage Listings

Subtext

Add, edit, or update the status of your properties.

Search

Search listings by title or location...

Filters

Type

All

Land

House

Status

All

Available

Reserved

Sold Out

Primary Button

* Add New Listing

Listings Table

Image

Title

Type

Location

Price

Size

Status

Date Added

Actions

Actions

Edit

Delete

View on Site

Status Dropdown

Available

Reserved

Sold Out

Empty State

You haven't added any listings yet.

Click "Add New Listing" to get started.

Delete Modal

Header

Delete this listing?

Body

This will permanently remove "[Property Title]" from your website.

This action cannot be undone.

Buttons

Cancel

Yes, Delete

---

# ADD / EDIT LISTING FORM

Fields

Property Title

Type

Land

House

Rental (Coming Soon)

Location

Price (₦)

Discount %

Plot or House Size

Title Type

Examples:

C of O

Deed of Assignment

Registered Title

Custom Title

Amenities Checklist

Furnished

Parking

Security

Water Supply

Power Backup

Description

Multi-image Upload

Support drag and drop.

Status

Available

Reserved

Sold Out

Payment Plan Toggle

Yes / No

When enabled reveal

Deposit Amount

Installment Duration

Buttons

Save as Draft

Publish Listing

Success Messages

Listing published successfully. It's now live on your website.

Changes saved successfully.

---

# INQUIRIES

Route

/admin/inquiries

Header

Inquiries

Subtext

Messages from your contact form, chatbot, and website visitors.

Search

Search by name or email...

Filter

All

New

Contacted

Closed

Table

Name

Contact Info

Property of Interest

Message

Source

(Contact Form / Chatbot)

Status

Date Received

Actions

Status Colors

New

Gold

Contacted

Blue

Closed

Grey

Actions

View

Mark as Contacted

Add Note

Detail View

Full message

Contact information

Property of interest

Date received

Internal Notes textarea

Buttons

Reply via WhatsApp

Mark as Closed

Empty State

No inquiries yet.

New messages from your website will appear here.

---

# BOOKINGS

Route

/admin/bookings

Header

Inspection Bookings

Subtext

Manage all scheduled site inspections.

Filters

Status

Upcoming

Completed

Cancelled

Date Range

Bookings Table

Name

Phone

Property of Interest

Preferred Date

Preferred Time

Status

Actions

Actions

Confirm

Reschedule

Cancel

Mark as Completed

Empty State

No inspection bookings yet.

Requests submitted through the website will show up here.

Every booking submitted through the public website's "Book an Inspection" popup must automatically appear here in real time.

---

# TRANSACTIONS

Route

/admin/transactions

Header

Transactions

Subtext

All payments processed through Paystack.

Summary Cards

Total Revenue

Successful Payments

Pending

Failed

Transactions Table

Transaction ID

Buyer Name

Property

Amount

Payment Type

Full

Deposit

Status

Date

Actions

Status Colors

Successful

Green

Pending

Gold

Failed

Red

Action

View Receipt

Empty State

No transactions yet.

Payments made through the website will appear here automatically.

---

# SETTINGS

Route

/admin/settings

Header

Settings

Subtext

Update your company details and site information.

Section

Company Information

Company Name

Tagline

About Text

Logo Upload

Section

Contact Details

Phone Number

WhatsApp Number

Email Address

Office Address

Office Hours

Section

Social Links

Facebook

Instagram

TikTok

Threads

Section

Admin Accounts

Table Columns

Name

Email

Role

Actions

Edit

Remove

Button

* Add New Admin

Bottom Button

Save Changes

Success Message

Settings updated successfully.

---

# SYSTEM MESSAGES

Loading

Loading...

Session Timeout

Your session has expired.

Please log in again.

Unsaved Changes

You have unsaved changes.

Are you sure you want to leave this page?

Generic Error

Something went wrong.

Please try again or contact support.

Access Denied

You don't have permission to view this page.

---

# RESPONSIVENESS

Desktop-first.

Support tablet layouts.

On smaller screens:

* Collapse the sidebar into an icons-only sidebar.
* Keep the Exit to Website button permanently visible.
* Allow tables to scroll horizontally.
* Stack forms responsively.
* Maintain excellent spacing and readability.

---

# FUNCTIONAL REQUIREMENTS

Implement authentication for the admin area.

Protect every `/admin/*` route except `/admin/login`.

Redirect unauthenticated users to the login page.

Implement CRUD functionality for listings.

Support image uploads with drag-and-drop.

Persist listing status.

Display inquiries submitted from the website.

Display inspection bookings submitted from the public "Book an Inspection" modal automatically.

Display Paystack transactions automatically.

Allow admin account management.

Allow company information editing.

Allow contact information editing.

Allow social media link management.

Include loading states, empty states, confirmation dialogs, success notifications, and validation messages throughout the admin experience.

Maintain accessibility best practices, clean component architecture, reusable UI components, and consistent styling.

The final result should feel like a modern professional real estate CMS integrated into the existing Lillys Scout Realty website while keeping the public-facing website and the admin dashboard completely independent except for the shared branding and the new **Admin** navigation link.
