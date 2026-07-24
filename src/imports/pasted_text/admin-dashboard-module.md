Build a complete, separate Admin Dashboard module for "Lillys Scout Realty Ltd," a property investment company selling land and houses in Abuja, Nigeria. This dashboard is login-protected, lives at its own route (/admin), and is completely separate from the public-facing website — it has its own layout with a sidebar, not the public site's header/footer.

BRAND STYLING
Use the same brand colors as the main site: Deep Forest Green #0F3D2E (primary), Gold/Tan #C8A25C (accent), Off-white #F8F7F4 (background), White #FFFFFF, Charcoal #1E1E1E (text). Keep the admin UI simpler and more functional than the public site — clean data tables, clear forms, minimal decoration.

EXIT TO WEBSITE ICON
Include a persistent "Exit to Website" icon/button (a door or arrow-out icon) fixed in the top-right corner of the admin layout, always visible across every admin page. Clicking it takes the admin user back to the main public homepage (route: /). On hover, show a tooltip: "Back to Website."

LOGIN SCREEN (route: /admin/login)
- Header: "Admin Login"
- Subtext: "Sign in to manage Lillys Scout Realty listings and inquiries."
- Fields: Email Address, Password
- Checkbox: "Remember me"
- Button: "Sign In"
- Link: "Forgot Password?"
- Error message: "Incorrect email or password. Please try again."
- Forgot password flow: Header "Reset Your Password," subtext "Enter your admin email and we'll send you a reset link," button "Send Reset Link," confirmation "If an account exists with that email, a reset link is on its way."

SIDEBAR NAVIGATION
Dashboard | Listings | Inquiries | Bookings | Transactions | Settings | Log Out
(Exit to Website icon sits separately in the top-right header bar, not in this sidebar list)

DASHBOARD OVERVIEW (route: /admin)
- Header: "Welcome back, [Admin Name]"
- Subtext: "Here's what's happening across your listings today."
- Summary cards: "Total Listings" ([X] properties live), "New Inquiries" ([X] this month), "Inspections Booked" ([X] pending), "Total Revenue" (₦[X] this month)
- Sections: "Recent Inquiries," "Recent Bookings," "Recent Transactions," "Listings Performance" (simple chart)
- Quick action buttons: "+ Add New Listing," "View All Inquiries"
- Empty state (new account): "Nothing to show yet. Once you add listings and start receiving inquiries, your activity will appear here."

LISTINGS MANAGER (route: /admin/listings)
- Header: "Manage Listings" / "Add, edit, or update the status of your properties."
- Search bar: "Search listings by title or location..."
- Filters: Type (All/Land/House), Status (All/Available/Reserved/Sold Out)
- Button: "+ Add New Listing"
- Table columns: Image, Title, Type, Location, Price, Size, Status, Date Added, Actions
- Row actions: "Edit," "Delete," "View on Site"
- Status dropdown options: Available, Reserved, Sold Out
- Empty state: "You haven't added any listings yet. Click 'Add New Listing' to get started."
- Delete confirmation modal: Header "Delete this listing?" Body "This will permanently remove '[Property Title]' from your website. This action cannot be undone." Buttons "Cancel" / "Yes, Delete"
- Add/Edit Listing form fields: Property Title, Type (Land/House/Rental–Coming Soon), Location, Price (₦), Discount % (optional), Plot/House Size, Title Type (for land: C of O, Deed of Assignment, Registered Title, etc.), Amenities/Features checklist (for houses: Furnished, Parking, Security, Water Supply, Power Backup), Description, multi-image upload (drag and drop), Status, Payment Plan toggle (Yes/No, revealing Deposit Amount + Installment Duration fields if Yes)
- Buttons: "Save as Draft" / "Publish Listing"
- Success messages: "Listing published successfully. It's now live on your website." / "Changes saved successfully."

INQUIRIES MANAGER (route: /admin/inquiries)
- Header: "Inquiries" / "Messages from your contact form, chatbot, and website visitors."
- Search: "Search by name or email..."
- Filter: Status (All/New/Contacted/Closed)
- Table columns: Name, Contact Info, Property of Interest, Message, Source (Contact Form/Chatbot), Status, Date Received, Actions
- Status tags: New (gold), Contacted (blue), Closed (grey)
- Row actions: "View," "Mark as Contacted," "Add Note"
- Detail view: full message, contact details, property of interest, date received, "Internal Notes" text area, buttons "Reply via WhatsApp" / "Mark as Closed"
- Empty state: "No inquiries yet. New messages from your website will appear here."

BOOKINGS MANAGER (route: /admin/bookings)
- Header: "Inspection Bookings" / "Manage all scheduled site inspections."
- Filters: Status (All/Upcoming/Completed/Cancelled), Date range
- Table columns: Name, Phone, Property of Interest, Preferred Date, Preferred Time, Status, Actions
- Status options: Upcoming, Completed, Cancelled
- Row actions: "Confirm," "Reschedule," "Cancel," "Mark as Completed"
- Empty state: "No inspection bookings yet. Requests submitted through the website will show up here."
- Note: these bookings originate from the "Book an Inspection" popup modal on the public website — every submission automatically appears here in real time.

TRANSACTIONS (route: /admin/transactions)
- Header: "Transactions" / "All payments processed through Paystack."
- Summary cards: "Total Revenue" (₦[X]), "Successful Payments" ([X]), "Pending" ([X]), "Failed" ([X])
- Table columns: Transaction ID, Buyer Name, Property, Amount, Payment Type (Full/Deposit), Status, Date, Actions
- Status tags: Successful (green), Pending (gold), Failed (red)
- Row action: "View Receipt"
- Empty state: "No transactions yet. Payments made through the website will appear here automatically."

SETTINGS (route: /admin/settings)
- Header: "Settings" / "Update your company details and site information."
- Section: Company Info — Company Name, Tagline, About Text, Logo Upload
- Section: Contact Details — Phone Number, WhatsApp Number, Email Address, Office Address, Office Hours
- Section: Social Links — Facebook, Instagram, TikTok, Threads
- Section: Admin Accounts — table (Name, Email, Role, Actions: Edit/Remove), button "+ Add New Admin"
- Button: "Save Changes"
- Success message: "Settings updated successfully."

SYSTEM MESSAGES
Loading state: "Loading..." | Session timeout: "Your session has expired. Please log in again." | Unsaved changes warning: "You have unsaved changes. Are you sure you want to leave this page?" | Generic error: "Something went wrong. Please try again or contact support." | Access denied: "You don't have permission to view this page."

RESPONSIVENESS
Admin dashboard should be usable on tablet and desktop at minimum (mobile-friendly is a bonus but desktop-first is the priority for this internal tool). Sidebar collapses to icons-only on smaller screens, with the Exit to Website icon always remaining visible and accessible.