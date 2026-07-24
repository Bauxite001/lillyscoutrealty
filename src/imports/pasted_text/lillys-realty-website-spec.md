Design and build a fully responsive real estate website for "Lillys Scout Realty Ltd," a property investment company based in Abuja, Nigeria, led by Chika Lillian Roberts. The company sells LAND and HOUSES (not land only). Rentals will be added later as a third category — build the data structure, filters, and navigation to support a "Rentals" category being added later without a redesign.

BRAND IDENTITY


Colors: Deep Forest Green #0F3D2E (primary — nav, headers, buttons, footer), Gold/Tan #C8A25C (secondary — accents, highlights, CTAs, dividers), Off-white #F8F7F4 (background), White #FFFFFF, Charcoal #1E1E1E (body text)
Logo: building/skyline icon in green with a house accent in gold, circular badge style
Tagline: "Your Trusted Guide to Safe and Genuine Property Investments"
Typography: elegant serif for headings (e.g. Playfair Display style), clean sans-serif for body text (e.g. Inter)
Tone: professional, premium, trustworthy, warm — not flashy or overly salesy
Use professional, high-quality placeholder images throughout: modern houses, aerial land/estate shots, Abuja cityscape imagery, people in business attire for team/testimonial sections, site inspection photos. Listing card images use a consistent 4:3 or 16:9 ratio.


NAVIGATION — EVERY ITEM IS ITS OWN SEPARATE PAGE/ROUTE

Primary top nav: Home | About Us | Properties (dropdown: Land, Houses, Rentals – Coming Soon) | Pricing & Packages | Contact Us
Footer nav (smaller links, separate section): Resources | Comparison | Glossary | Privacy Policy | Terms
Comparison and Glossary must be two distinct, separate pages — never combined into one.


PAGE 1 — HOME (route: /)


Full-width hero with rotating property images, headline "Your Trusted Guide to Safe and Genuine Property Investments," subheadline "We do the scouting for you — so every property decision becomes a secure step toward a future you'll always be glad you invested in," search bar (Type: Land/House, Location, Price Range), CTA buttons "Book an Inspection" (opens the interactive modal, see spec below) and "View Properties"
"Why Choose Us" section: Verified Titles, Secure Transactions, Guided Site Inspections, Flexible Payment Plans
"How It Works" 4-step section: Browse or Tell Us What You Need → Book a Guided Inspection → Choose Your Payment Plan → Complete Documentation
Featured Listings carousel (mix of land + houses, each links to its own Property Detail page)
Testimonials section
"Locations We Cover" section (Abuja districts: Apo, Lokogoma, Karsana, etc.)
Newsletter signup: "Get New Listings Before Everyone Else"
Footer: contact info, social icons, footer nav (Resources, Comparison, Glossary), fixed WhatsApp chat bubble on every page


PAGE 2 — ABOUT US (route: /about)


Founder story section with photo placeholder for Chika Lillian Roberts, using this copy: "Lillys Scout Realty Ltd was built on a simple belief: property investment shouldn't be a gamble. Too many people have lost money to fake titles, disappearing agents, and land disputes that could have been avoided with the right guidance. Led by Chika Lillian Roberts, we built this company to be that guide. We scout every location ourselves. We verify every title before it's listed. And we walk every client through the process personally — from the first inspection to the final documentation — so you invest with confidence, not fear."
Mission: "To make property investment safe, transparent, and accessible for every Nigerian, wherever they are in the world."
Vision: "To become the most trusted name in property scouting and investment across Nigeria."
Values: Integrity, Transparency, Security (with one-line descriptions each)
Milestones/timeline section (placeholder stats: properties sold, satisfied clients, locations scouted, years of service)
CTA banner: "Ready to see it for yourself? Book an inspection and let us show you why our clients trust us with their biggest investment." Button: "Book an Inspection"


PAGE 3 — PROPERTIES (route: /properties)


Header: "Find Your Next Investment" / "Verified land and homes across Abuja's most promising locations — filtered your way."
Filterable grid: Type (All/Land/Houses/Rentals – Coming Soon), Location, Price Range, Size, Status (Available/Reserved/Sold Out); filters collapse into a slide-out drawer on mobile
Each card: image, title, location, price, size, status badge, "View Details" and "Add to Compare" buttons
Pagination
Empty state copy: "No properties match your filters right now. Try adjusting your search, or message us directly — we may have something not yet listed."


PAGE 3B — PROPERTY DETAIL (route: /properties/[id], dynamic template)


Image gallery/carousel with lightbox
Title, location, price, size, specs (title type, survey status, road access for land; amenities for houses)
Discount banner where applicable: "Save up to 30% with outright payment"
Payment plan breakdown table where applicable
Section headers: Property Overview, Specifications, Payment Plan, Location, Similar Properties
Sticky sidebar buttons: "Reserve This Property" (opens Paystack payment modal), "Book an Inspection" (opens the interactive booking modal), "Chat on WhatsApp" (opens WhatsApp deep link)
Related listings section at bottom
Payment success message: "Payment Successful. Our team will contact you within 24 hours to complete your documentation." Button: "Continue on WhatsApp"


PAGE 4 — PRICING & PACKAGES (route: /pricing)


Header: "Investment Options for Every Goal" / "Whether you're securing land for the future or a home to move into today, there's a package built for you."
Discount banner: "NOTE: Get up to 30% discount on outright payment."
Land pricing table:

170sqm → ₦10,000,000
250sqm → ₦15,000,000
450sqm → ₦26,000,000
600sqm → ₦35,000,000
800sqm → ₦50,000,000
1200sqm → ₦70,000,000
10,000sqm → ₦350,000,000



Estate plot pricing table (separate, e.g. Innovation City / Apo style): 250sqm ₦30,000,000, 350sqm ₦42,000,000, 500sqm ₦60,000,000, 1000sqm ₦120,000,000
House pricing cards by category (bungalow, terrace, duplex) with starting prices (placeholder values, editable from admin)
Payment Plans Explained: "Outright Payment — Pay in full and save up to 30% off the listed price. Installment Plan — Spread your payment over an agreed timeline with no hidden charges."
CTA: "Not sure which package fits you? Let's talk it through." Buttons: "Book an Inspection" | "Chat on WhatsApp"


PAGE 5 — RESOURCES (route: /resources, plus individual article pages at /resources/[slug])


Header: "Guides to Help You Invest Smarter" / "Everything you need to know before you buy — from documentation to market timing."
Category filters: All | Buying Guides | Investment Tips | Market Updates | Legal & Documentation
Article cards (image, title, excerpt, "Read More" → own page):

"5 Money Mistakes to Avoid as a Property Investor" — "Waiting for prices to drop, ignoring hidden costs, buying without due diligence — here's what's quietly costing investors money, and how to avoid it."
"C of O vs. Deed of Assignment: What's the Difference?" — "Two documents, two very different levels of protection. Here's what every buyer needs to understand before signing anything."
"Why Land in Emerging Estates Appreciates Faster" — "The story of an estate can change fast — cashew trees today, tarred roads and rising value tomorrow. Here's how to spot the signs early."
"A First-Time Buyer's Guide to Site Inspections" — "What to look for, what to ask, and what should never be skipped before you commit to a property."
"Outright Payment vs. Installments: Which Saves You More?" — "A breakdown of when paying in full makes sense — and when a payment plan is the smarter move."



Full body copy for article 1 ("5 Money Mistakes"): "Every property investor eventually learns these lessons — the question is whether they learn them before or after losing money. 1. Waiting for prices to drop. In growing locations, prices rarely fall — they climb. 2. Ignoring hidden costs. Survey fees, documentation charges, and development levies add up — always ask for the full cost breakdown. 3. Buying without due diligence. A good price means nothing if the title isn't clean. 4. Buying based on hype. Social media buzz isn't a substitute for a site inspection. 5. Skipping professional guidance. A verified agent or scout costs far less than a land dispute. Invest smart. Avoid the costly mistakes — build wealth that lasts."
Newsletter signup at bottom


PAGE 6 — COMPARISON (route: /comparison) — separate page, distinct from Glossary


Header: "Compare Properties Side by Side" / "Choose two or three listings or packages and see exactly how they stack up — price, size, location, and more — before you decide."
Dropdown selectors to pick up to 3 listings or pricing packages
Side-by-side comparison table: Price, Location, Plot/House Size, Title Type, Payment Plan, Discount Available, Status
Properties can be sent here via an "Add to Compare" button from the Properties page
Empty state: "Add properties from the Properties page or select them here to start comparing."


PAGE 7 — GLOSSARY (route: /glossary) — separate page, distinct from Comparison


Header: "Real Estate Terms, Explained Simply" / "Property documentation can be confusing. Here's a plain-language guide to the terms you'll come across."
Search bar: "Search a term..."
Alphabetized accordion list including:

Allocation Letter — A document issued by a government agency confirming that land has been allocated to an individual or organization.
C of O (Certificate of Occupancy) — Official government document confirming a person's legal right to occupy and use land for a specified period.
Deed of Assignment — Legal document that formally transfers ownership of property from seller to buyer.
Excision — The legal process of removing a portion of land from a larger gazetted/acquired area for private allocation.
Gazette — Official government publication listing land that has been acquired, excised, or allocated.
Governor's Consent — Formal approval required from a state governor before a property title can be legally transferred.
Omo Onile — Individuals or groups claiming traditional land ownership rights, often requiring separate negotiation.
Power of Attorney — Legal document granting one person authority to act on behalf of another in property transactions.
Registered Title — A property title officially recorded with the land registry, offering stronger legal protection.
Right of Occupancy — The legal right to use and occupy land, typically granted by a state government under the Land Use Act.
Survey Plan — Registered document, prepared by a licensed surveyor, showing exact land boundaries and coordinates.
Title Search — Due-diligence process to verify the legal status and ownership history of a property before purchase.





PAGE 8 — CONTACT US (route: /contact)


Header: "Let's Find Your Next Investment" / "Have a question about a listing, or ready to book an inspection? Reach us directly — we respond fast."
Form fields: Full Name, Email Address, Phone Number, Property of Interest (dropdown), Message. Button: "Send Message"
Direct contact block: Call/WhatsApp +234 706 731 8141, Email lillyintegratedservices35@gmail.com, Office Hours Monday–Saturday 9:00 AM–6:00 PM
Embedded map placeholder for office location
CTA buttons: "Book an Inspection" | "Chat on WhatsApp"



INTERACTIVE BOOK INSPECTION MODAL (used site-wide — this is the "how people book" flow)

Every "Book an Inspection" button anywhere on the site (Home, About, Property Detail, Pricing, Contact) opens this same popup modal component — it must NOT redirect to a new page.


Modal header: "Book a Site Inspection" / "Fill in your details and we'll confirm a time that works for you."
Fields: Full Name, Phone Number, Email Address, Property of Interest (dropdown, auto-filled if opened from a Property Detail page), Preferred Inspection Date (date picker), Preferred Time (dropdown), Notes (optional)
Two action buttons:

"Confirm Booking" — submits the form into the admin Bookings Manager and shows a success message: "Your inspection request has been received. Our team will reach out within 24 hours to confirm your visit."
"Continue on WhatsApp Instead" — redirects to a pre-filled wa.me/2347067318141 message: "Hi Lillys Scout Realty, I'd like to book a site inspection."



Modal is dismissible via X button, click-outside, or ESC key
Desktop: centered modal. Mobile: full-screen bottom sheet
Smooth open/close animation


CHATBOT / WHATSAPP WIDGET (site-wide, separate from the booking modal but linked to it)


Floating chat bubble, fixed bottom-right on every page, styled in brand green with gold accent, subtle pulse/notification animation
Opens a quick-reply widget with these options:

"I want to buy land" → redirects to WhatsApp with message: "Hi Lillys Scout Realty, I'm interested in buying land. Please send me available listings and pricing."
"I want a house" → redirects to WhatsApp with message: "Hi Lillys Scout Realty, I'm interested in buying a house. Please send me available listings and pricing."
"Book an inspection" → opens the Book Inspection Modal described above (does NOT go to WhatsApp directly, but the modal itself offers a WhatsApp fallback)
"Speak to an agent" → redirects to WhatsApp with message: "Hi Lillys Scout Realty, I'd like to speak with an agent about your available properties."



WhatsApp number used everywhere: +2347067318141


PAYSTACK PAYMENT INTEGRATION


"Reserve This Property" / "Buy Now" button on Property Detail pages opens a Paystack payment modal
Collects: full name, email, phone, amount (auto-filled from listing price or a reduced reservation/deposit amount), payment plan selection if applicable (Deposit Amount, Installment Duration)
On success: confirmation modal — "Payment Successful. Our team will contact you within 24 hours to complete your documentation." with a "Continue on WhatsApp" button



ADMIN DASHBOARD (route: /admin, fully separate login-protected module with its own layout — sidebar nav, not part of the public site)

Login screen: "Admin Login" / "Sign in to manage Lillys Scout Realty listings and inquiries." Fields: Email, Password, "Remember me" checkbox. Button: "Sign In." Link: "Forgot Password?" Error state: "Incorrect email or password. Please try again."

Sidebar navigation: Dashboard | Listings | Inquiries | Bookings | Transactions | Settings | Log Out

Dashboard overview: "Welcome back, [Admin Name]" — summary cards for Total Listings, New Inquiries (this month), Inspections Booked (pending), Total Revenue (this month); sections for Recent Inquiries, Recent Bookings, Recent Transactions, Listings Performance; quick action button "+ Add New Listing"

Listings Manager (/admin/listings): Search + filter by Type/Status; table columns: Image, Title, Type, Location, Price, Size, Status, Date Added, Actions (Edit/Delete/View on Site). "+ Add New Listing" opens a form with: Property Title, Type (Land/House/Rental–Coming Soon), Location, Price, Discount %, Plot/House Size, Title Type (for land), Amenities/Features checklist (for houses), Description, multi-image upload, Status (Available/Reserved/Sold Out), Payment Plan toggle (with Deposit Amount and Installment Duration fields if on). Buttons: "Save as Draft" / "Publish Listing." Success message: "Listing published successfully. It's now live on your website." Delete confirmation: "Delete this listing? This will permanently remove '[Property Title]' from your website. This action cannot be undone."

Inquiries Manager (/admin/inquiries): All messages from the Contact form and chatbot; table columns: Name, Contact Info, Property of Interest, Message, Source, Status (New/Contacted/Closed), Date Received, Actions. Detail view has an internal notes field and "Reply via WhatsApp" / "Mark as Closed" buttons. Empty state: "No inquiries yet. New messages from your website will appear here."

Bookings Manager (/admin/bookings): All Book Inspection modal submissions; table columns: Name, Phone, Property of Interest, Preferred Date, Preferred Time, Status (Upcoming/Completed/Cancelled), Actions (Confirm/Reschedule/Cancel/Mark as Completed). Empty state: "No inspection bookings yet. Requests submitted through the website will show up here."

Transactions (/admin/transactions): All Paystack payments; summary cards for Total Revenue, Successful, Pending, Failed; table columns: Transaction ID, Buyer Name, Property, Amount, Payment Type (Full/Deposit), Status, Date, Actions (View Receipt).

Settings (/admin/settings): Company Info (Name, Tagline, About Text, Logo Upload), Contact Details (Phone, WhatsApp Number, Email, Office Address, Office Hours), Social Links (Facebook, Instagram, TikTok, Threads), Admin Accounts table with "+ Add New Admin." Button: "Save Changes." Success message: "Settings updated successfully."

System-wide messages: Loading state "Loading...", session timeout "Your session has expired. Please log in again.", unsaved changes warning, generic error "Something went wrong. Please try again or contact support.", access denied "You don't have permission to view this page."


RESPONSIVENESS

Fully responsive across mobile, tablet, and desktop. Mobile: hamburger nav menu, filter drawer for listings, Book Inspection modal becomes a full-screen bottom sheet, WhatsApp bubble stays fixed bottom-right. Touch-friendly button sizes and readable typography at every breakpoint.

Build this as one clean, cohesive, premium real estate platform reflecting trust, security, and professional service — with every navigation item leading to its own dedicated page, a working WhatsApp chatbot, an interactive Book Inspection popup usable from anywhere on the site, Paystack payments, and a complete admin dashboard for managing listings, inquiries, bookings, and transactions.