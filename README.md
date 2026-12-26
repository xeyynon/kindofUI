<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/banner-dark.png">
  <img alt="kindofui, the interactive UI/UX reference library" src="docs/banner-light.png" width="100%">
</picture>

**Do not just look at screenshots of interfaces. Touch them.**

256 live, clickable, copyable examples of how interfaces are designed, on one page, each with a ready prompt for your AI assistant.

[**Open the live site**](https://kindofui.vercel.app) &nbsp;·&nbsp; [All 256 patterns](#all-256-patterns) &nbsp;·&nbsp; [Why it exists](#why-this-exists) &nbsp;·&nbsp; [What is inside](#what-is-inside) &nbsp;·&nbsp; [Use it from an AI agent](#use-it-from-an-ai-agent) &nbsp;·&nbsp; [Run it](#run-it) &nbsp;·&nbsp; [Add an entry](#add-an-entry)

</div>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/hero-dark.png">
  <img alt="The kindofui home page: search, section filters and the style comparison tool" src="docs/hero-light.png" width="100%">
</picture>

<br>

## All 256 patterns

Each link opens one page: the live demo, when to use it, when it hurts, the source, a ready prompt and the code.

<!-- pattern-list:start (made by scripts/pattern-pages.cjs, do not edit by hand) -->
<details>
<summary><b>Components and UX patterns</b> (79)</summary>

| Pattern | Good for |
|---|---|
| [Microinteractions](https://kindofui.vercel.app/patterns/micro) | Confirmation of actions, and a little delight |
| [Skeleton loading](https://kindofui.vercel.app/patterns/skeleton) | Content that loads within a few seconds |
| [Last known value (stale-while-revalidate)](https://kindofui.vercel.app/patterns/lastknown) | Dashboards, inboxes and lists that refresh data people already see |
| [Delayed spinner (no flash of loading)](https://kindofui.vercel.app/patterns/delayspin) | Buttons, refreshes and requests that are usually fast |
| [Reserve space (no layout shift)](https://kindofui.vercel.app/patterns/reserve) | Feeds, product pages, anything with images, ads or banners |
| [Error summary on submit](https://kindofui.vercel.app/patterns/errsummary) | Long forms, checkout, government and business forms |
| [Label placement](https://kindofui.vercel.app/patterns/labels) | Every form, and labels above fields on phones, where they work best |
| [Password field done right](https://kindofui.vercel.app/patterns/password) | Sign up, password change, any new credential |
| [Double-submit protection](https://kindofui.vercel.app/patterns/doublesubmit) | Payments, orders, messages that people send, new records |
| [Search as you type, done right](https://kindofui.vercel.app/patterns/debounce) | Search boxes, autocomplete and live filters |
| [Inline message vs toast](https://kindofui.vercel.app/patterns/inlinestatus) | Save results, form errors, anything people must act on |
| [Infinite scroll vs pagination](https://kindofui.vercel.app/patterns/infinite) | Casual feeds that people browse |
| [Progressive disclosure](https://kindofui.vercel.app/patterns/disclosure) | Advanced settings and long forms |
| [Empty states & onboarding](https://kindofui.vercel.app/patterns/empty) | First-time screens and zero-results states |
| [Gesture-based UI](https://kindofui.vercel.app/patterns/swipe) | Fast yes/no choices and list actions on touch |
| [Conversational UI](https://kindofui.vercel.app/patterns/chat) | Support, open questions, AI assistants |
| [Modals & toasts](https://kindofui.vercel.app/patterns/modal) | Confirmation of destructive actions |
| [Dark patterns](https://kindofui.vercel.app/patterns/darkpat) | Design reviews, where the team finds and removes them |
| [Inline form validation](https://kindofui.vercel.app/patterns/validation) | Sign-up, checkout, any important form |
| [Faceted search & filters](https://kindofui.vercel.app/patterns/facets) | Large catalogs and search results |
| [Autocomplete](https://kindofui.vercel.app/patterns/autocomplete) | Cities, addresses, products, people |
| [Sortable data table](https://kindofui.vercel.app/patterns/datatable) | Many records to compare across columns |
| [Drag and drop reorder](https://kindofui.vercel.app/patterns/dragdrop) | Lists to reorder, kanban, file upload |
| [Optimistic UI](https://kindofui.vercel.app/patterns/optimistic) | Likes, messages, small edits that rarely fail |
| [Notification center](https://kindofui.vercel.app/patterns/notifications) | Updates people need to act on |
| [Tooltips & popovers](https://kindofui.vercel.app/patterns/tooltip) | Labels for icon buttons and short hints |
| [Pull to refresh](https://kindofui.vercel.app/patterns/pulltorefresh) | Feeds and inboxes on mobile |
| [Lazy loading (blur-up)](https://kindofui.vercel.app/patterns/lazyload) | Long image galleries and feeds |
| [Error states](https://kindofui.vercel.app/patterns/errors) | Messages that say what went wrong and how to fix it |
| [Loaders & progress](https://kindofui.vercel.app/patterns/loaders) | A sign that work is in progress |
| [Login & OTP verification](https://kindofui.vercel.app/patterns/auth) | Sign-in and two-step verification |
| [Settings page](https://kindofui.vercel.app/patterns/settings) | Preferences people change rarely |
| [Ratings & reviews](https://kindofui.vercel.app/patterns/ratings) | Product reviews and quick feedback |
| [Live collaboration](https://kindofui.vercel.app/patterns/collab) | Docs, design tools, whiteboards |
| [Button](https://kindofui.vercel.app/patterns/button) | One clear action: save, send, pay, delete |
| [Split button](https://kindofui.vercel.app/patterns/splitbtn) | One main action with a few less common versions of it |
| [Toolbar](https://kindofui.vercel.app/patterns/toolbar) | Three or more controls that change the same thing |
| [Link](https://kindofui.vercel.app/patterns/link) | Any move to another page, a file or a part of the page |
| [Text input](https://kindofui.vercel.app/patterns/textinput) | One short answer: a name, an address, a code |
| [Textarea](https://kindofui.vercel.app/patterns/textarea) | Messages, reasons and notes of a few sentences |
| [Number stepper](https://kindofui.vercel.app/patterns/numstep) | Small amounts, such as cart items, guests or copies |
| [Checkbox](https://kindofui.vercel.app/patterns/checkbox) | Lists where people can choose none, one or many items, and one yes or no in a form |
| [Radio buttons](https://kindofui.vercel.app/patterns/radio) | One choice from a short list, with all the choices in view |
| [Switch](https://kindofui.vercel.app/patterns/switch) | Settings that act at once: light, sound, alerts |
| [Select](https://kindofui.vercel.app/patterns/select) | Settings with a list of medium length and little space |
| [Range slider](https://kindofui.vercel.app/patterns/rangeslider) | Rough choices with instant results: price, volume, brightness |
| [Date picker](https://kindofui.vercel.app/patterns/datepicker) | Appointments, bookings and other days close to today |
| [Wheel picker](https://kindofui.vercel.app/patterns/wheelpick) | Lists in a known order, by touch: hours, minutes, dates |
| [File upload](https://kindofui.vercel.app/patterns/fileupload) | Documents and photos that the task cannot do without |
| [Form layout](https://kindofui.vercel.app/patterns/formlayout) | Any form with more than two or three questions |
| [Tag and chip](https://kindofui.vercel.app/patterns/tagchip) | Short filters, topics and labels |
| [Tag input](https://kindofui.vercel.app/patterns/taginput) | Many short values: skills, recipients, labels |
| [Badge](https://kindofui.vercel.app/patterns/badge) | A status or a count next to the thing that it is about |
| [Avatar](https://kindofui.vercel.app/patterns/avatar) | Comments, teams and shared documents, where people look for a person |
| [List and divider](https://kindofui.vercel.app/patterns/list) | Items of one kind that people scan from top to bottom |
| [Image](https://kindofui.vercel.app/patterns/image) | Pictures that show something that words cannot |
| [Tree view](https://kindofui.vercel.app/patterns/treeview) | Files, folders and other levels inside levels, for people who use them often |
| [Product tour](https://kindofui.vercel.app/patterns/tour) | One or two new things that the screen cannot explain by itself |
| [Backdrop (scrim)](https://kindofui.vercel.app/patterns/scrim) | Dialogs and sheets that need an answer first |
| [Selection toolbar](https://kindofui.vercel.app/patterns/bubblemenu) | Editors where people format or comment on short parts of text |
| [Text cursor (caret)](https://kindofui.vercel.app/patterns/caret) | Text fields, code editors, a clear sign of where people type |
| [List builder](https://kindofui.vercel.app/patterns/listbuilder) | Columns of a report, members of a team, and other choices whose order matters |
| [Bottom sheet](https://kindofui.vercel.app/patterns/bottomsheet) | Extra details or a short choice on a phone, while people still see the page |
| [Action sheet](https://kindofui.vercel.app/patterns/actionsheet) | Two or three choices about the thing that people just started on a phone |
| [Banner](https://kindofui.vercel.app/patterns/banner) | One urgent message for the whole site, such as a closed day or a delay |
| [Pull quote](https://kindofui.vercel.app/patterns/pullquote) | Long articles, interviews and reports with few pictures |
| [Window splitter](https://kindofui.vercel.app/patterns/splitter) | Mail, code and file programs that people use for hours on a large screen |
| [Splash screen](https://kindofui.vercel.app/patterns/splash) | Apps that need a second or two before they can show anything |
| [Anchor selector](https://kindofui.vercel.app/patterns/anchorpick) | Logos, watermarks, images and labels that stick to one side |
| [Context menu](https://kindofui.vercel.app/patterns/contextmenu) | File lists, tables and drawings that people work in for hours |
| [Hover card](https://kindofui.vercel.app/patterns/hovercard) | Names, places and links that people see many times in a text |
| [Time picker](https://kindofui.vercel.app/patterns/timepicker) | Appointments and meetings that start each half hour |
| [Calendar view](https://kindofui.vercel.app/patterns/calendar) | Bookings, classes, shifts and other plans that people look at by day |
| [Image gallery](https://kindofui.vercel.app/patterns/gallery) | Products, places and works that people want to see in detail |
| [Comments thread](https://kindofui.vercel.app/patterns/comments) | Articles, documents and pages where readers ask and others answer |
| [Inline edit](https://kindofui.vercel.app/patterns/inlineedit) | Names, notes and single values that people change now and then |
| [Cookie banner](https://kindofui.vercel.app/patterns/cookies) | Sites that count visits or show ads with cookies |
| [Media player](https://kindofui.vercel.app/patterns/mediaplayer) | Interviews, lessons and music that people start themselves |
| [Time limit warning](https://kindofui.vercel.app/patterns/timelimit) | Reserved seats, bank sessions and other limits that must exist |

</details>

<details>
<summary><b>Visual styles</b> (42)</summary>

| Pattern | Good for |
|---|---|
| [Bento grid](https://kindofui.vercel.app/patterns/bento) | Feature overviews, portfolios, product pages |
| [Glassmorphism](https://kindofui.vercel.app/patterns/glass) | Overlays and controls over rich photos or gradients |
| [Neumorphism](https://kindofui.vercel.app/patterns/neu) | Concepts, small widgets, a few toggles |
| [Minimalism](https://kindofui.vercel.app/patterns/minimal) | Content-first products, tools to write and read |
| [Material Design](https://kindofui.vercel.app/patterns/material) | Android apps, admin tools, teams that want a ready system |
| [Flat design](https://kindofui.vercel.app/patterns/flat) | Icons, dashboards, simple informative UIs |
| [Skeuomorphism](https://kindofui.vercel.app/patterns/skeuo) | Music tools, games, kids apps, familiar metaphors |
| [Neo-brutalism](https://kindofui.vercel.app/patterns/neobrutal) | Indie SaaS, creator tools, playful brands |
| [Brutalism](https://kindofui.vercel.app/patterns/brutal) | Art, portfolios, statements, raw data sites |
| [Dark UI](https://kindofui.vercel.app/patterns/darkui) | Media, coding tools, and people who prefer a dark screen |
| [Aurora / mesh gradient](https://kindofui.vercel.app/patterns/aurora) | Landing page heroes and launch moments |
| [Claymorphism](https://kindofui.vercel.app/patterns/clay) | Kids, education, onboarding, friendly consumer apps |
| [Retro / Y2K / pixel](https://kindofui.vercel.app/patterns/retro) | Games, music, nostalgia campaigns |
| [Editorial / typography-led](https://kindofui.vercel.app/patterns/editorial) | Blogs, magazines, case studies, brand stories |
| [Illustration-led](https://kindofui.vercel.app/patterns/illus) | Onboarding, empty states, explanations of abstract products |
| [Swiss / International style](https://kindofui.vercel.app/patterns/swiss) | Posters, museums, agencies, information-heavy sites |
| [Memphis](https://kindofui.vercel.app/patterns/memphis) | Events, festivals, youth campaigns |
| [Cyberpunk / synthwave neon](https://kindofui.vercel.app/patterns/neon) | Games, music, night-life, launches |
| [Liquid Glass](https://kindofui.vercel.app/patterns/liquidglass) | Floating toolbars and controls over rich content |
| [Vaporwave](https://kindofui.vercel.app/patterns/vaporwave) | Music, art projects, nostalgia campaigns |
| [Pixel art](https://kindofui.vercel.app/patterns/pixel) | Games, gamified apps, playful landing pages |
| [Retro-futurism](https://kindofui.vercel.app/patterns/retrofuture) | Travel, events, brand campaigns with a story |
| [3D / hyperrealism](https://kindofui.vercel.app/patterns/threed) | Product showcases, cards, hero moments |
| [HUD / sci-fi interface](https://kindofui.vercel.app/patterns/hud) | Games, monitoring, sci-fi themed dashboards |
| [Spatial UI](https://kindofui.vercel.app/patterns/spatial) | AR/VR apps and immersive experiences |
| [Kinetic typography](https://kindofui.vercel.app/patterns/kinetic) | Hero headlines, intros, music and event sites |
| [Organic / biophilic](https://kindofui.vercel.app/patterns/organic) | Wellness, food, plants, sustainability brands |
| [Gen Z maximalism / anti-design](https://kindofui.vercel.app/patterns/genz) | Fashion drops, youth brands, social campaigns |
| [ASCII / dithering](https://kindofui.vercel.app/patterns/ascii) | Developer tools, terminals, retro tech brands |
| [Bauhaus](https://kindofui.vercel.app/patterns/bauhaus) | Posters, art and design brands, education |
| [Art Deco](https://kindofui.vercel.app/patterns/artdeco) | Hotels, restaurants, luxury, events, invitations |
| [Monochrome](https://kindofui.vercel.app/patterns/monochrome) | Fashion, photography, premium minimal products |
| [Duotone](https://kindofui.vercel.app/patterns/duotone) | Hero images, campaigns, year-in-review stories |
| [Grain / noise texture](https://kindofui.vercel.app/patterns/grain) | Warmth on gradients and flat colors |
| [Holographic / iridescent](https://kindofui.vercel.app/patterns/holographic) | Membership cards, rewards, premium highlights |
| [E-ink / paper](https://kindofui.vercel.app/patterns/eink) | Reading apps, focus modes, low-power devices |
| [Apple HIG (iOS style)](https://kindofui.vercel.app/patterns/ios) | Native iPhone and iPad apps |
| [Fluent (Windows style)](https://kindofui.vercel.app/patterns/fluent) | Windows apps and Microsoft-ecosystem tools |
| [Aqua](https://kindofui.vercel.app/patterns/aqua) | Pages about old computers, games and music apps that look back to 2001 |
| [Windows Aero](https://kindofui.vercel.app/patterns/aero) | Retro desktops and campaigns that look back to 2007 |
| [Frutiger Aero](https://kindofui.vercel.app/patterns/frutiger) | Campaigns, music and apps that look back to 2005 to 2013, and friendly themes about nature |
| [Vernacular web](https://kindofui.vercel.app/patterns/vernacular) | Personal pages, art, zines and jokes about the early web |

</details>

<details>
<summary><b>Layouts</b> (19)</summary>

| Pattern | Good for |
|---|---|
| [Card layout](https://kindofui.vercel.app/patterns/cards) | Items that people browse, each with a picture and a few facts |
| [Masonry grid](https://kindofui.vercel.app/patterns/masonry) | Image-led pages to browse: photos, recipes, inspiration |
| [Dashboard](https://kindofui.vercel.app/patterns/dashboard) | Numbers that people monitor and act on |
| [Split screen](https://kindofui.vercel.app/patterns/split) | Login, sign-up, before/after, two-option choices |
| [Hero + sections](https://kindofui.vercel.app/patterns/hero) | Marketing and landing pages |
| [Scrollytelling](https://kindofui.vercel.app/patterns/scrolly) | Data stories, product launches, explainers |
| [Asymmetric / broken grid](https://kindofui.vercel.app/patterns/asym) | Fashion, agencies, portfolios, editorial |
| [F-pattern & Z-pattern](https://kindofui.vercel.app/patterns/fz) | Placement of headlines, key info and calls to action |
| [Holy grail layout](https://kindofui.vercel.app/patterns/holygrail) | Docs, news, admin panels, wikis |
| [12-column grid](https://kindofui.vercel.app/patterns/grid12) | Almost any responsive page layout |
| [List-detail (master-detail)](https://kindofui.vercel.app/patterns/listdetail) | Email, chat, files, settings on wide screens |
| [Kanban board](https://kindofui.vercel.app/patterns/kanban) | Tasks that move through stages |
| [Carousel / slider](https://kindofui.vercel.app/patterns/carousel) | A few equally important visual items |
| [Horizontal scroll rows (shelves)](https://kindofui.vercel.app/patterns/shelf) | Many items to browse by category: media, shops |
| [Timeline](https://kindofui.vercel.app/patterns/timeline) | The history of an order or a case, changelogs, events in date order |
| [Pricing table](https://kindofui.vercel.app/patterns/pricing) | A quick comparison of 2 to 5 plans |
| [Parallax scrolling](https://kindofui.vercel.app/patterns/parallax) | Stories and brand moments |
| [Full-screen sections (scroll snap)](https://kindofui.vercel.app/patterns/fullscreen) | Short product pages, presentations, app intros |
| [One-page site](https://kindofui.vercel.app/patterns/onepage) | Events, small shops, portfolios and one product |

</details>

<details>
<summary><b>Navigation</b> (20)</summary>

| Pattern | Good for |
|---|---|
| [Top navbar (sticky header)](https://kindofui.vercel.app/patterns/stickynav) | Most websites and long pages |
| [Mega menu](https://kindofui.vercel.app/patterns/mega) | Large sites with many categories |
| [Hamburger menu](https://kindofui.vercel.app/patterns/hamburger) | Secondary links on small screens |
| [Bottom tab bar](https://kindofui.vercel.app/patterns/tabbar) | 3 to 5 top-level sections on mobile |
| [Sidebar / drawer](https://kindofui.vercel.app/patterns/sidebar) | Apps with many sections or channels |
| [Command palette](https://kindofui.vercel.app/patterns/cmdk) | Power users and apps with many actions |
| [Breadcrumbs](https://kindofui.vercel.app/patterns/crumbs) | Deep hierarchies: shops, docs, file systems |
| [Stepper / wizard](https://kindofui.vercel.app/patterns/stepper) | Long tasks split into steps: checkout, sign-up |
| [Tabs & segmented control](https://kindofui.vercel.app/patterns/tabs) | Different views of the same item |
| [Dropdown menu](https://kindofui.vercel.app/patterns/dropdown) | Account menus and short action lists |
| [Fat footer](https://kindofui.vercel.app/patterns/fatfooter) | Large sites: sitemap, help, legal, newsletter |
| [Navigation rail](https://kindofui.vercel.app/patterns/navrail) | Tablets and desktop apps with 3 to 7 destinations |
| [Dock](https://kindofui.vercel.app/patterns/dock) | Quick launch of favorite apps or tools |
| [Floating action button (speed dial)](https://kindofui.vercel.app/patterns/fab) | One primary action on a mobile screen |
| [Table of contents (scroll spy)](https://kindofui.vercel.app/patterns/toc) | Long docs and articles |
| [Accordion](https://kindofui.vercel.app/patterns/accordion) | FAQs and optional details |
| [Back-to-top button](https://kindofui.vercel.app/patterns/backtotop) | Very long pages and feeds |
| [Back button closes overlays](https://kindofui.vercel.app/patterns/backbutton) | Photo viewers, filters, multi-step flows, single-page apps |
| [Search-first navigation](https://kindofui.vercel.app/patterns/searchfirst) | Large catalogs: recipes, products, help centers |
| [Column view](https://kindofui.vercel.app/patterns/columnview) | Deep folders in which people go back and forth between levels |

</details>

<details>
<summary><b>AI patterns</b> (29)</summary>

| Pattern | Good for |
|---|---|
| [Prompt box](https://kindofui.vercel.app/patterns/promptbox) | Any AI chat or generation feature |
| [Edit an earlier message](https://kindofui.vercel.app/patterns/editbranch) | Long chats, when a small change to an early question helps more than a new message |
| [Chat history and search](https://kindofui.vercel.app/patterns/chathistory) | Assistants that people use every week for different tasks |
| [Model picker](https://kindofui.vercel.app/patterns/modelpicker) | Tools where speed, detail or privacy change the best choice |
| [Attachments and context](https://kindofui.vercel.app/patterns/aicontext) | Answers that depend on files, notes or a long chat |
| [Connect an app to the AI](https://kindofui.vercel.app/patterns/aiaccess) | Assistants that read or change things in a calendar, a mailbox or a file store |
| [What the assistant remembers](https://kindofui.vercel.app/patterns/aimemory) | Assistants that help one person for weeks, so that people do not repeat the same facts |
| [Custom instructions](https://kindofui.vercel.app/patterns/airules) | People who use one assistant often and always want the same tone, length or units |
| [Streaming response](https://kindofui.vercel.app/patterns/streaming) | Long AI answers, so people can start to read at once |
| [Thinking and steps shown](https://kindofui.vercel.app/patterns/aisteps) | Answers that take more than a few seconds, or that people must check |
| [Tool call with input and result](https://kindofui.vercel.app/patterns/toolcall) | Assistants that look things up in other systems, when people must be able to check the facts |
| [Regenerate and refine](https://kindofui.vercel.app/patterns/regenerate) | Drafts, titles, pictures and other results that have more than one good version |
| [Change one part of a picture](https://kindofui.vercel.app/patterns/aiimage) | Posters, product pictures and other pictures that are almost right |
| [Document beside the chat](https://kindofui.vercel.app/patterns/sidedoc) | Letters, reports, code and other results that people change several times |
| [Compare two answers](https://kindofui.vercel.app/patterns/compareanswers) | Texts and pictures with no single right answer, where taste decides |
| [Suggested prompts](https://kindofui.vercel.app/patterns/suggestions) | Empty AI screens and first-time users |
| [Inline citations](https://kindofui.vercel.app/patterns/citations) | AI answers, research, fact-based content |
| [How sure the AI is](https://kindofui.vercel.app/patterns/aisure) | Values that the AI reads or guesses, such as receipts, forms, names and dates |
| [Feedback on an answer](https://kindofui.vercel.app/patterns/aifeedback) | Answers that a team reads and improves later |
| [Share a chat with a link](https://kindofui.vercel.app/patterns/aishare) | Chats that help a coworker, a friend or a class |
| [Suggested changes in the text](https://kindofui.vercel.app/patterns/suggestedit) | Texts that a person signs, such as letters, contracts and articles |
| [Agent plan and progress](https://kindofui.vercel.app/patterns/agentplan) | Work with several steps in other apps, such as calendars and orders |
| [Background task that reports back](https://kindofui.vercel.app/patterns/aibackground) | Research and other work that takes minutes, when people have more to do |
| [Scheduled task for the AI](https://kindofui.vercel.app/patterns/aischedule) | Reports and checks that repeat, such as a list for each Monday |
| [Activity log with undo](https://kindofui.vercel.app/patterns/agentundo) | Assistants that work alone, when people check the work later |
| [Approve before the AI acts](https://kindofui.vercel.app/patterns/approve) | Emails, payments, deletions and anything that other people see |
| [Limits and AI errors](https://kindofui.vercel.app/patterns/ailimits) | Tools with a message limit, and AI services that can fail |
| [Hand over to a person](https://kindofui.vercel.app/patterns/handover) | Support chats about money, health or complaints, and questions that the assistant fails to answer twice |
| [Voice & multimodal input](https://kindofui.vercel.app/patterns/voice) | Accessibility, and moments when hands are busy, such as when people drive or cook |

</details>

<details>
<summary><b>Honest data</b> (8)</summary>

| Pattern | Good for |
|---|---|
| [Missing value, not zero](https://kindofui.vercel.app/patterns/missingvalue) | Sensor lists, health records and reports with gaps |
| [Results count for a cut list](https://kindofui.vercel.app/patterns/cutlist) | Order lists, search results and reports that load only a part |
| [Table total](https://kindofui.vercel.app/patterns/tabletotal) | Sales reports, invoices and lists with a filter |
| [None, unknown or not applicable](https://kindofui.vercel.app/patterns/emptyreason) | Health records, guest lists and tables that people fill in over time |
| [Percentage with its base](https://kindofui.vercel.app/patterns/smallbase) | Survey results, reviews and tests with few people |
| [Estimated value](https://kindofui.vercel.app/patterns/estimate) | Meter readings, forecasts and arrival times |
| [Stale data mark](https://kindofui.vercel.app/patterns/staledata) | Stock levels, sensor lists and prices that come from another system |
| [Bar chart from zero](https://kindofui.vercel.app/patterns/zerobase) | Bar and column charts that compare amounts |

</details>

<details>
<summary><b>Charts</b> (20)</summary>

| Pattern | Good for |
|---|---|
| [Bar chart](https://kindofui.vercel.app/patterns/barchart) | Amounts of a few things, such as products, teams or months |
| [Line chart](https://kindofui.vercel.app/patterns/linechart) | Values that change over time, for one to four things |
| [Stacked bar chart](https://kindofui.vercel.app/patterns/stackedbar) | Totals and their parts, for two or more groups |
| [Pie chart](https://kindofui.vercel.app/patterns/piechart) | The parts of one whole, when one part is clearly the largest |
| [Scatter plot](https://kindofui.vercel.app/patterns/scatter) | Two values of many things, such as size and price |
| [Histogram](https://kindofui.vercel.app/patterns/histogram) | Times, ages, prices and other values with a wide range |
| [Sparkline](https://kindofui.vercel.app/patterns/sparkline) | Many numbers in one view, when the direction matters more than each value |
| [Bullet chart](https://kindofui.vercel.app/patterns/bulletchart) | Sales, budgets and other values with a target, many in one view |
| [Heat map](https://kindofui.vercel.app/patterns/heatmap) | Busy hours, load of machines and other values with two sides, such as day and hour |
| [Small multiples](https://kindofui.vercel.app/patterns/smallmultiples) | Five to twelve series that share one time and one unit |
| [Box plot](https://kindofui.vercel.app/patterns/boxplot) | Waiting times, test scores and prices in several groups |
| [Funnel chart](https://kindofui.vercel.app/patterns/funnel) | Sign-ups, checkouts and forms with fixed steps |
| [Waterfall chart](https://kindofui.vercel.app/patterns/waterfall) | Budgets, profit and changes in stock or staff |
| [Treemap](https://kindofui.vercel.app/patterns/treemap) | Storage, budgets and other totals with parts inside parts |
| [Gantt chart](https://kindofui.vercel.app/patterns/gantt) | Projects with a fixed end date and tasks that wait for each other |
| [Candlestick chart](https://kindofui.vercel.app/patterns/candlestick) | Prices of shares and currencies, for people who know this chart |
| [Slope chart](https://kindofui.vercel.app/patterns/slopechart) | Before and after for up to about ten items |
| [Forecast with a range](https://kindofui.vercel.app/patterns/forecast) | Sales plans, budgets and stock orders |
| [Two measures, one time line](https://kindofui.vercel.app/patterns/twoaxes) | Reports that put two different measures next to each other |
| [Chart with a table view](https://kindofui.vercel.app/patterns/charttable) | Public reports and dashboards with a mixed group of readers |

</details>

<details>
<summary><b>UX laws</b> (18)</summary>

| Pattern | Good for |
|---|---|
| [Fitts's law](https://kindofui.vercel.app/patterns/fitts) | Size and position of primary buttons and touch targets |
| [Hick's law](https://kindofui.vercel.app/patterns/hick) | Menus, settings, choice-heavy screens |
| [Choice overload](https://kindofui.vercel.app/patterns/choiceoverload) | Large catalogs with filters, defaults and short lists |
| [Jakob's law](https://kindofui.vercel.app/patterns/jakob) | Navigation, carts, search, forms |
| [Miller's law (chunking)](https://kindofui.vercel.app/patterns/miller) | Phone and card numbers, codes, long lists |
| [Cognitive load](https://kindofui.vercel.app/patterns/cogload) | Checkout, forms and any screen with one clear task |
| [Serial position effect](https://kindofui.vercel.app/patterns/serialpos) | Order of menu items, lists and steps |
| [Gestalt principles](https://kindofui.vercel.app/patterns/gestalt) | Groups made with space, color and shared boxes |
| [Von Restorff effect](https://kindofui.vercel.app/patterns/vonrestorff) | A highlight on the one thing that matters most |
| [Tesler's law](https://kindofui.vercel.app/patterns/tesler) | Complexity moved into defaults and automation |
| [Postel's law](https://kindofui.vercel.app/patterns/postel) | Phone, date, card and code fields |
| [Doherty threshold](https://kindofui.vercel.app/patterns/doherty) | Responses in under 400 ms, or feedback at once |
| [Goal-gradient effect](https://kindofui.vercel.app/patterns/goalgradient) | Reward cards, profile setup, multi-step tasks with a real reward |
| [Zeigarnik effect](https://kindofui.vercel.app/patterns/zeigarnik) | Drafts, saved carts and clear ways back to an open task |
| [Peak-end rule](https://kindofui.vercel.app/patterns/peakend) | The last screen of a task, and the worst step on the way to it |
| [Parkinson's law](https://kindofui.vercel.app/patterns/parkinson) | Short, clear limits on small tasks, with an easy way to get more time |
| [Aesthetic-usability effect](https://kindofui.vercel.app/patterns/aesthetic) | More trust and patience through polish |
| [Nielsen's 10 heuristics](https://kindofui.vercel.app/patterns/nielsen) | Quick heuristic reviews of any interface |

</details>

<details>
<summary><b>Accessibility and motion</b> (9)</summary>

| Pattern | Good for |
|---|---|
| [Accessibility-first (WCAG)](https://kindofui.vercel.app/patterns/a11y) | Every product, from the first sketch |
| [WCAG POUR principles](https://kindofui.vercel.app/patterns/pour) | Structure for accessibility reviews |
| [Color-blind safe design](https://kindofui.vercel.app/patterns/colorblind) | Charts, status colors, maps |
| [Visible focus states](https://kindofui.vercel.app/patterns/focus) | Every interactive element |
| [Focus after actions](https://kindofui.vercel.app/patterns/focusafter) | Deletes, dialogs, inline edits and single-page apps |
| [Semantic HTML & ARIA](https://kindofui.vercel.app/patterns/aria) | Custom controls and icon-only buttons |
| [Reduced motion](https://kindofui.vercel.app/patterns/reducedmotion) | Respect for the system reduce-motion setting |
| [Easing curves](https://kindofui.vercel.app/patterns/easing) | Natural motion: ease-out to enter, ease-in to leave |
| [Page transitions](https://kindofui.vercel.app/patterns/transitions) | Motion that shows where content came from and went |

</details>

<details>
<summary><b>Process and methods</b> (12)</summary>

| Pattern | Good for |
|---|---|
| [Mobile-first & responsive](https://kindofui.vercel.app/patterns/responsive) | Every website and web app |
| [Design systems](https://kindofui.vercel.app/patterns/designsystem) | Teams and products with many screens |
| [Atomic design](https://kindofui.vercel.app/patterns/atomic) | How to build and name component libraries |
| [Human-centered design process](https://kindofui.vercel.app/patterns/hcd) | New products and big redesigns |
| [HCI: Human-Computer Interaction](https://kindofui.vercel.app/patterns/hci) | Reasons why users get stuck, and fixes based on evidence |
| [User persona](https://kindofui.vercel.app/patterns/persona) | A team that stays focused on real needs |
| [Customer journey map](https://kindofui.vercel.app/patterns/journey) | Pain points across the whole experience |
| [Card sorting](https://kindofui.vercel.app/patterns/cardsort) | Menus and categories planned with users |
| [Information architecture (sitemap)](https://kindofui.vercel.app/patterns/ia) | Site structure planned before visual design |
| [Wireframe vs mockup vs prototype](https://kindofui.vercel.app/patterns/fidelity) | The right detail for each stage |
| [A/B testing](https://kindofui.vercel.app/patterns/abtest) | A choice between two options, with real data |
| [Design tokens](https://kindofui.vercel.app/patterns/tokens) | Themes, dark mode and multi-brand systems |

</details>
<!-- pattern-list:end -->

<br>

## Why this exists

You want to know what glassmorphism is. Or how a command palette should behave. Or why a bigger button is faster to hit.

What you usually get is a **picture** of it, or an article about it, or one style per page behind a menu, or a paid kit. Pictures can't be pressed. You never feel the toggle slide, the skeleton shimmer, the drag snap into place, or see how a "bad" version fails next to a good one. And nothing puts styles, layouts, navigation, components, AI patterns, UX laws, accessibility and design methods **in the same place**, so you can't learn how they connect.

kindofui is the page that did not exist yet:

- **Everything in one scroll.** No menus to dig through. Search it, filter it, or just keep going. Each pattern also has its own page, so you can share one.
- **Every entry is alive.** Hover it, click it, drag it, type into it. Where a lesson is a *comparison* (a UX law, a bad form versus a good one), both sides are on screen and both work.
- **Every entry is the same shape**, so you always know where to look, and you can compare ten styles in the time it takes to read one article.
- **Nothing is locked.** Each demo has a **Code and prompt** button: plain HTML, CSS and the little JavaScript it needs, ready to paste into your own project, plus a prompt you can hand to Claude or any AI assistant.

It is for people who design or build interfaces and learn by seeing and trying: students, developers who ended up doing UI, designers who want the "why" behind a pattern.

<br>

## What is inside

<picture>
  <img alt="A mosaic of twelve live demos: glassmorphism, neo-brutalism, aurora, pixel, bento, retro-future, vaporwave, Gen Z maximalism, liquid glass, holographic, dark UI and Memphis" src="docs/mosaic.jpg" width="100%">
</picture>

<sub>Twelve of the 38 visual styles. Every tile on the site is live.</sub>

| Collection | Entries | A taste of it |
|---|---:|---|
| **Visual styles** | 42 | Bento, glassmorphism, neumorphism, neo-brutalism, aurora, vaporwave, liquid glass, 3D tilt, e-ink, Apple and Windows design languages |
| **Layouts** | 19 | Masonry, dashboard, holy grail, 12-column grid, kanban you can drag, carousel, scrollytelling, parallax, scroll-snap sections |
| **Navigation** | 20 | Command palette, mega menu, magnifying dock, speed-dial button, scroll-spy contents, bottom tab bar, a Back button that closes overlays |
| **Components & UX patterns** | 79 | Skeleton loaders, last known value, delayed spinner, error summary, double-submit protection, password field, drag-to-reorder, OTP input, pull to refresh, optimistic updates, faceted search |
| **AI patterns** | 29 | Prompt box, streaming answer with a stop button, suggestions, citations, voice input |
| **Honest data** | 8 | Missing value, results count for a cut list, table total, percentage with its base, stale data mark, a bar chart from zero |
| **Charts** | 20 | Bar, line, pie and scatter charts, box plot, funnel, treemap, Gantt, a forecast with a range, a chart that is also a table |
| **UX laws** | 18 | Fitts's law as a timing game, Hick's law, the Doherty threshold, felt as a 1.5 s response next to one under 400 ms |
| **Accessibility & motion** | 9 | A colour-blindness simulator, focus rings, focus after actions, ARIA, reduced motion, easing curves |
| **Process & methods** | 12 | Personas, journey maps, card sorting, A/B test statistics, design tokens you can switch live |

Plus **Compare**: the same screen in two styles, side by side. Pick from 21 everyday screens in three groups (Marketing, Web app, Mobile app: pricing, landing, checkout, inbox, data table, chat, onboarding, feed and more) in any of 12 visual styles.

- **Mix styles** takes the colors, shape, depth and type from different styles, and warns about mixes that are known to fail, like blur on a plain background.
- A **State** switch shows each screen at hover, focus, disabled, error and loading.
- A contrast readout gives the real WCAG ratio for the chosen colors, and says "check by eye" for see-through or gradient colors instead of guessing.
- **Copy tokens** gives you a `:root` block, **Copy prompt** writes a prompt to build that screen in that style or mix, and **DESIGN.md** downloads the style as a [DESIGN.md](https://github.com/google-labs-code/design.md) file for AI tools.

<picture>
  <img alt="The compare tool showing the same pricing card in glassmorphism and neo-brutalism" src="docs/compare.png" width="100%">
</picture>

And five **Tools** that turn the library into decisions:

- **Style finder.** Four questions about your project, then the styles and patterns that fit.
- **Which should I use?** 26 decision guides that settle a "this or that" in a few questions: modal, drawer, popover, tooltip or toast; spinner, skeleton or last known value; when a form should show errors; switch, checkbox or radio; date fields or a calendar picker; and more. Each answer gives the reason and links to the card.
- **Brief builder.** Turns your Saved cards and a few lines about your project into one brief for an AI assistant, with or without the code. Copy it or download it as Markdown.
- **UX audit.** 33 checks to run on your own product, 7 of them done by hand because automated tools miss them, answered Yes, No or N/A, with a score. Copy the result as a to-do list or as a review prompt for an AI. A short critique template sits below the checks.
- **Check my page.** Paste the HTML and CSS of a page, or send it with the bookmark, and get two lists. Access shows the faults that axe-core finds, each with its place in your code and a fix. The AI-look check shows the design habits that make a page read as AI-made, each linked to the card that explains it. One prompt fixes both. Your code stays in the browser.

Getting around:

- **Search** puts the best match first, knows other names (snackbar finds toasts) and forgives small typos.
- **Save** any card. Saved cards sit in the header, kept in your browser with no account.
- **Copy link** on any card. Search, section, Compare and Tools settings stay in the address bar, so any view can be shared.
- **Keyboard shortcuts:** `j` and `k` move between cards, `s` saves, `l` copies a link, `o` opens Code and prompt, `/` searches, `?` lists them all. They can be switched off, and they never fire while you type.
- **What's new:** the build number in the header opens a list of what changed in every build.

<br>

## The anatomy of an entry

Every one of the 256 follows the same five-part shape:

<table>
<tr>
<td width="55%" valign="top">
<img alt="A card annotated with five numbered parts" src="docs/card-anatomy.png" width="100%">
</td>
<td valign="top">

1. **A live demo.** Not a screenshot. Click it, scroll it, drag it.
2. **A plain-English description.** One or two sentences, no jargon wall.
3. **Good for / Watch out.** When to use it and when it will hurt you.
4. **Seen in or Based on.** Real products that use it, named in text only, or the source it rests on: the original research for UX laws, or NN/g, Baymard, GOV.UK, W3C, the FTC, NIST or web.dev, with a note when that evidence is mixed.
5. **Code and prompt.** Copyable HTML and CSS, the JavaScript when the demo has any, and a ready prompt.

</td>
</tr>
</table>

Every card also has **Save** and **Copy link**.

<br>

## Copy the code and the prompt

The **Code and prompt** panel is generated from the page itself, so it can't drift from what you are looking at. The snippet is self-contained: the CSS is scoped to the demo, the JavaScript is wrapped so it can't clash with your page, and the three drag-and-drop demos fetch their one small library themselves.

The prompt is built only from the card's own words: its name, description, Good for, Watch out and Seen in or Based on. Designs get a build prompt with fixed quality rules (keyboard use, AA contrast, reduced motion, 320px wide). UX laws get a review prompt, accessibility and motion cards a fix-and-test prompt, and process cards a prompt that walks you through the method. Copy prompt includes the card's code.

<picture>
  <img alt="The View code panel open on a card, showing HTML, CSS and JavaScript with a Copy button" src="docs/view-code.png" width="62%">
</picture>

<br>

## Use it from an AI agent

An agent doesn't need to scrape the page. The site publishes plain files made for it:

| File | What is in it |
|---|---|
| [`/llms.txt`](https://kindofui.vercel.app/llms.txt) | The index: every pattern with a one-line summary and a link to its page |
| [`/patterns.json`](https://kindofui.vercel.app/patterns.json) | The whole library as data: every pattern with its facts, prompt and code, plus the decision guides, the UX audit and the Compare screens |
| `/p/<id>.md` | One Markdown page per pattern, for example [`/p/delayspin.md`](https://kindofui.vercel.app/p/delayspin.md): description, Good for, Watch out, Seen in or Based on, the prompt, and the HTML, CSS and JavaScript |
| [`/p/decisions.md`](https://kindofui.vercel.app/p/decisions.md) | The 26 "Which should I use?" guides as question trees, with the pages behind the answers |
| [`/p/ux-audit.md`](https://kindofui.vercel.app/p/ux-audit.md) | The 33 audit checks as a checklist, most linked to a pattern |
| [`/skills/kindofui/SKILL.md`](https://kindofui.vercel.app/skills/kindofui/SKILL.md) | An Agent Skill that tells an agent when and how to use these files ([zip for claude.ai](https://kindofui.vercel.app/kindofui-skill.zip)) |
| [`/skills/kindofui/scripts/kindofui.cjs`](https://kindofui.vercel.app/skills/kindofui/scripts/kindofui.cjs) | One file for the terminal: find a pattern, get its code, read the key rules of a control, check the keys and the Tab order of your own page |

Paste something like this into Claude Code or any agent that can read the web:

```text
Read https://kindofui.vercel.app/llms.txt and build my checkout using the error summary and double-submit patterns.
```

### Connect an agent with one address

The site has an MCP server. You download nothing and you do not sign in. Its eight tools only read: find, list, get, component code, key rules, compare two patterns, decision guides and the review checklist. The key rules are for your own code: the agent names a control, such as tabs, and gets each key and what it must do. We do not store the words that your agent sends.

```text
https://kindofui.vercel.app/mcp
```

For Claude Code:

```text
claude mcp add --transport http kindofui https://kindofui.vercel.app/mcp
```

The online server cannot press the keys of your page. For that, use the file below.

### Check the keys of your own page

`kindofui.cjs` opens your page in Chrome or Edge, presses the keys of its controls, and compares the result with the W3C guide. It needs Node 20 or newer and no packages. It sends nothing about your page. It opens only files and addresses on your computer. It uses Edge only when it finds no Chrome or Chromium, because Edge connects to Microsoft by itself when it starts. The skill has the same file.

```text
node skills/kindofui/scripts/kindofui.cjs check page.html
```

To read the rules before you build, name the control:

```text
node skills/kindofui/scripts/kindofui.cjs keys "date picker"
```

Without `--kind`, it also walks the whole page with Tab, in the state in which the page opens. It lists controls that Tab does not reach, an order that jumps, controls with no visible focus, and parts that Tab cannot leave. A doubtful place is marked "please look" and does not change the exit code. The walk presses only Tab, Shift+Tab and Escape. For the walk alone:

```text
node skills/kindofui/scripts/kindofui.cjs check page.html --kind page
```

The same file is a local MCP server, for agents that use one. Give the agent this command, with the full path of the file:

```text
node skills/kindofui/scripts/kindofui.cjs mcp
```

The check covers keys and the focus only. It does not cover screen readers, touch, contrast, other browsers, frames, or what opens after a click.

The files are generated from the page, so they say exactly what the site says. After changing the page, run `node scripts/agent-files.cjs` to write them again. `node scripts/agent-files.cjs --check` fails if any of them has drifted from the page. After it, run `node scripts/online-mcp.cjs` to write `api/mcp.mjs`, the MCP server that the host runs. The script needs Playwright with Chromium. Then run `node scripts/pattern-pages.cjs`: it writes the page for each pattern, the list in this README, `sitemap.xml` and `robots.txt` with plain Node.

<br>

## Built to be fast and kind

<picture>
  <img alt="Three phone screens: the home page, a bento card and the before-and-after HCI card" src="docs/phones.jpg" width="100%">
</picture>

- **One file.** The library is served as a single HTML file with inline CSS and JavaScript, plus one small generated page per pattern. No framework and no bundler: the source lives in `src/` in small parts (one file per card), and `node scripts/build.cjs` joins them into that one file with plain Node. Outside the page there are only web fonts and Vercel Web Analytics for page view counts (one script tag, no package).
- **Smooth because it is quiet.** Cards that are off screen cost nothing: they are not laid out, painted or animated until you scroll near them. Measured in Chromium when the library had 134 cards (not re-measured at 145): **0.1% CPU while idle**, **steady 60 fps scrolling** across all of them, and on a phone with its CPU throttled to 4× slower it loads in about a second at 0.3% idle CPU. (An earlier build idled at 58% on desktop and 99% on that throttled phone, which is why this matters.)
- **Calm motion.** The hero word moves once, softly, then stops. It gives way the moment you scroll, type or click, and it never moves at all if your system asks for reduced motion. Reduced motion stops every animation on the page.
- **Works on a 320px phone.** Demos size to their card, not the screen. On a phone, Compare shows one side at a time with a switch, and Tools open from a short list. Dark and light themes, remembered between visits.
- **Accessible where it matters.** Keyboard-friendly (`Ctrl`/`⌘` + `K` jumps to search, every scrolling panel can be focused), visible focus that never hides under the sticky bar, screen-reader labels. The header, toolbar and footer have zero axe-core violations (axe-core 4.10.0, WCAG 2.2 AA rules, light and dark, 1280 and 390 px, build 1015, 2026-12-14). Some demos *deliberately* show bad examples, so those are not counted.

<br>

## Run it

It is one static file. Either open `ui-style-atlas.html` in a browser, or serve the folder:

```bash
python -m http.server 8791
# then open http://127.0.0.1:8791/ui-style-atlas.html
```

<br>

## Add an entry

New here? Start with [CONTRIBUTING.md](CONTRIBUTING.md). It also has forms to suggest a pattern or fix a fact, with no code.

Every entry is an `<article>` with the same shape. Drop it into a section, then add its two notes to the map in the script.

```html
<article class="demo" id="unique-id">
  <div class="stage s-xxx"> ...demo markup... </div>
  <div class="meta">
    <h3>Name</h3>
    <p>One or two plain sentences.</p>
    <p class="seen"><b>Seen in:</b> products named in text only</p>
  </div>
</article>
```

Then add `'unique-id': ['Good for ...', 'Watch out ...']` to the notes map, and run `node scripts/agent-files.cjs`, `node scripts/online-mcp.cjs` and `node scripts/pattern-pages.cjs`, so the agent files and the pattern pages include it.

The rules that keep it working:

- Every stage has a unique `s-xxx` class and **every CSS rule for that demo is scoped under it.** The Code and prompt panel finds CSS by that class, including rules inside `@media` and `@container`, and the `@keyframes` they use.
- A demo's JavaScript appears in the panel when it refers to the stage's `s-xxx` class or one of its element ids. Put each demo's code under its own `//` comment, or as its own top-level block starting in column 0.
- Stages are a fixed 290px tall and must fit at phone width. Use container queries so a demo reacts to its card, not the screen.
- Use **Based on:** instead of **Seen in:** when you can't verify a real product, and name the source.
- Example content is invented (names, cities, prices, `example.com`). No real logos, photos or copied text.
- Demos should look like real shipped product UI: restrained colour, SVG icons, terse copy.
- Forms never really submit, and there is no `alert` or `confirm`.

<br>

## Licence

[MIT No Attribution (MIT-0)](LICENSE). You can copy, change and sell the code. You do not have to give credit.

The page loads its fonts from Google Fonts. They are not in this repository and have their own licences. Product names on the page belong to their owners.

## Known issues

- Not yet verified in Apple's Safari: `backdrop-filter` on the glass demos. It is declared with the `-webkit-` prefix, and browsers without support get a firmer surface through an `@supports` fallback. The only WebKit available for testing, Playwright on Windows, has no `backdrop-filter`, so the real blur could not be checked there. Everything else renders the same in that WebKit as in Chrome.
- Pull to refresh and swipe cards are tested with real touch input in a mobile-configured Chromium, not on a physical device. A downward drag that starts on the pull-to-refresh card is used for the pull, so it does not scroll the page.

<br>

<div align="center">



</div>
