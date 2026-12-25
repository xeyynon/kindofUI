/* ---------- Names of interface parts that have no demo here. One line per name: name | other names | closest card | what it is | everyday phrases (search only) | where the name was found.
   After "+" the everyday phrases go on with single words from three more descriptions of each part (its look, its movement, its purpose). Only words that eight entries or fewer have are kept.
   Every name and other name was found in a public standard, a platform guide, a government design system or an encyclopedia. The letters are in SOURCES (scripts/names.cjs).
   For some states and parts the source has only the short word, such as "handle"; then the name of the component, or the word "state", was added.
   For some HTML elements the source has only the tag, such as "dt"; then the name says in plain words what the source says about that tag, and the tag is an other name.
   A line under "# States" whose card starts with "=" is a state that the demo of that card shows. A line under "# Parts of a component" is a part of its card.
   These are not patterns: they do not count as cards and they are not in patterns.json. scripts/names.cjs reads this file for p/names.md and names/. ---------- */
const NAME_LIST = `
# Buttons and actions
Button|push button, command button|button|A control that starts an action when people press it, such as Save or Send.|thing you press to do something; clickable box with a word on it|wmagc
Icon button|icon-only button|button|A button that shows only an icon, such as a heart or a bin.|button with a picture and no words; small round button with a symbol; + pictogram lone|gb
Toggle button||button|A button that stays on after one press and goes off after the next press.|button that stays pressed in; bold button that stays lit; + sunk active mute favourite|wmcp
Button group||splitbtn|A row of related buttons that people see as one set.|button bar; several buttons joined together; row of buttons stuck side by side; + segments week|gs
Cycle button||button|A button that moves to the next value in a short list each time people press it.|press again to change to the next option; button that goes round the options; + mode playback|p
Submit button||button|The button that sends a form.|button at the end of a form; send my answers button|m
Copy button||button|A button that puts a text or a code on the clipboard.|click to copy the code; two small squares icon that copies text; + coupon snippet briefly copied shoppers grab voucher|u
Close button||scrim|A button that closes a window, a panel or a message.|x in the corner; cross to dismiss a box; + disappears|n
Share icon||dropdown|A button that sends the page or the item to another person or app.|send this to a friend button; box with an arrow going up; share page; + whatsapp|p
Like button||button|A button that shows that people like a post, often with a count.|heart or thumbs up under a post; tap to show you enjoyed it; + fans love|p
Call to action|CTA, primary button|button|The button or the link that a page most wants people to use.|big main button on a landing page; get started button at the top|npba
Command link|compound button|button|A large button with a main label and a line that explains it.|big button with a title and a small description; choice button in an old installer; + clickable smaller route wizard|c
Action link||link|A link that stands out because it starts the main task of the page.|link with an arrow in a circle; bold link that starts something; + begins|u
Undo|undo and redo|modal|A command that takes back the last change.|go back one step after a mistake; reverse what I just did; + editor rescue erased accident|ap
Exit this page|quick exit, hide this page|micro|A button that leaves a sensitive page fast and opens a harmless one.|leave the site quickly if someone walks in; safety button on an abuse help page; + swaps weather protect partner|un
Add another||button|A button that adds one more copy of the same fields to a form.|add a second person to the form; plus button that repeats the fields; + identical parent children|u
Sort||datatable|A control that changes the order of a list, such as newest first or lowest price.|order the products by price; choose newest or oldest first; + cheapest rearrange bestsellers rated|s
Destructive button|danger button|approve|A button for an action that removes something or cannot be undone, often in red.|red delete button; button that wipes everything|ab
# Forms and input
Checkbox|tick box|checkbox|A small square that people tick to choose an option. They can tick more than one.|square you tick; box with a check mark; agree to the terms square|wgcus
Radio button|radio, radio group|radio|A round control in a group. People can choose only one option.|circles where you pick one; round dot choice in a form; choose only one answer|gcsup
Switch|toggle, toggle switch|switch|A control that turns one setting on or off at once.|slide it to turn something on; on and off slider in phone settings; green when it is on|wgacp
Select menu|select, drop-down list, pop-up button|select|A field that shows one value and opens a list to choose another.|pick your country from a list; box with a small down arrow in a form; choose one from a closed list|dmwus
Multi-select|multiselect dropdown|checkbox|A field that lets people choose more than one value from a list.|dropdown where you can pick several; choose many options in one box; + removable students subjects|ub
Listbox||select|A list of options that stays open, from which people choose one or more.|box that shows many choices at once; scrolling box of options to pick from|wcp
List builder||dragdrop|Two lists side by side, with buttons that move items from one list to the other.|move items from the left list to the right list; available and chosen columns with arrows; + twin assign staff everyone|p
Text field|text input, text box|textinput|A box in which people type one line of text.|box to type in; empty line for your name; where I write my answer|agemu
Text area||textarea|A larger box in which people type more than one line of text.|big box for a long message; comment box with many lines|munds
Rich text editor|WYSIWYG, rich edit box|bubblemenu|A text box with controls for bold text, lists, links and other formatting.|write with bold and italic buttons above; editor like a word processor in a web page; + b u heavy slanted blog html|pc
Search field|search box, search bar, search input, search|textinput|A text box in which people type words to find something.|box with a magnifying glass; type here to find things; + lens suggestions shoppers|awcpgb
Voice search||voice|A search that people start with spoken words.|speak instead of type to find something; microphone in the search box; + mic lookup busy|p
Reverse image search||searchfirst|A search that starts from a picture instead of words.|find where a photo comes from; search with a picture; + camera lookup upload snap shoppers similar shoes|p
Date picker|calendar date picker|datepicker|A control that opens a small calendar in which people choose a date.|pick a day from a little calendar; choose your travel date; calendar that pops up in a form|gcsun
Date range picker||datepicker|A control in which people choose a start date and an end date.|choose check in and check out; pick two dates in one calendar; + arrival departure guests hotel nights|s
Date input|memorable date|datepicker|Separate boxes for the day, the month and the year of a date that people know.|type your birthday in three boxes; day month year fields; + dd mm yyyy calendar birth passport expiry|munds
Time picker||wheelpick|A control in which people choose an hour and a minute.|choose the hour for an alarm; clock to set a time; + dial spinning pm reserve seven|gcs
Color picker|color input|rangeslider|A control in which people choose a color from a field, a slider or a code.|square full of colours to click on; choose any shade; rainbow box in a drawing app; + hue theme hex rgb|cpm
Color well||rangeslider|A small box that shows the current color and opens a color picker.|little square that shows the chosen colour; click the colour box to change it; + swatch formatting paint|a
File upload|file input, file uploader|fileupload|A control that lets people choose files from a device and send them.|attach a document; choose a file from my computer; drop your files here|unems
Image well||fileupload|A box that shows an image and lets people replace it.|drag a new photo onto the old one; frame where I can paste a picture; + sunken present swaps|a
Input mask||textinput|A field that adds spaces, dashes or slashes while people type a number in a fixed format.|dashes appear while I type my phone number; card number splits into groups of four by itself; + brackets laid punctuation inserts wrongly|sp
Input prefix and suffix|input group|textinput|A fixed sign before or after the text in a field, such as a currency or a unit.|dollar sign inside the box; kg at the end of the field; + stuck euros|sh
Hint text|helper text, supporting text|textinput|A short text near a field that helps people give the right answer.|small grey help under a form field; example of what to type; + faded even students id|ubg
Placeholder text||textinput|Light text in an empty field that goes away when people type.|grey words in the box before you type; example inside an empty field; + faint sample vanishes|mw
Character count||textarea|A text that shows how many characters people can still type.|140 letters left; number under the box that counts down while I type; + tally 20 160 beneath tweets sms enough|us
Fieldset||formlayout|A group of related fields in a form, with one title for the group.|frame around a group of form questions; section of a form with a heading; + wrapping legend delivery|mud
Label||labels|The text that names a field or a control.|name next to a form box; words that say what the field is for; + wants|mwacu
Required field|required, required state|formlayout|A field that people must fill in before they can send the form.|red star next to a field; must answer this one; + asterisk force|wmbg
Form||formlayout|A group of fields that people fill in and send.|page with boxes to fill in; fill in your details and send; + types owner collect signups|mwcsn
Error message|error text|validation|A text that says what went wrong and how to correct it.|red text under the box; it tells me my email is wrong; + crimson password|udpb
Digit entry view|digit entry|textinput|A full screen that asks for a short code, such as a PIN.|enter your four digit pin; number pad for a secret code; + numerals passcode tv parental|a
Virtual keyboard|on-screen keyboard|promptbox|A keyboard that shows on the screen of a phone or a tablet.|keyboard that slides up on my phone; type on the glass; + lower physical attached|ap
CAPTCHA||auth|A test that checks that the visitor is a person and not a program.|click all the traffic lights; prove you are not a robot; wobbly letters to copy; + puzzle blurry spam signups|w
Signature||promptbox|A field in which people sign with a finger, a pen or a mouse.|draw my name on the screen; sign here box; + x ink trail client approve contract online|dmp
Inking control||promptbox|An area in which people write or draw with a pen or a finger.|draw with a stylus; handwriting area with pen tools; + sketch surface eraser ruler strokes thicker pressure students handwritten tablet|c
Autofill||autocomplete|A browser function that fills a form with saved details, such as a name and an address.|browser puts in my address for me; saved card details appear in the form; + known info completes street checkout quicker shoppers|p
Autosave||inlinestatus|A function that saves the work of people while they do it.|saves by itself without a button; all changes saved message; + faded drafts kept essay laptop dies|sp
Likert scale||radio|A row of answers from strongly disagree to strongly agree.|agree or disagree question with five choices; survey row from bad to good; + opinions written measure satisfaction questionnaire|p
Quiz||suggestions|A set of questions with answers that the page checks.|multiple choice test on a website; answer questions and get a score; + students learned lesson|e
Mutually exclusive option||radio|An option, such as None of these, that clears all the other options.|none of the above clears the rest; tick this and the others go off; + lone unticks patients allergies|u
Address input||formlayout|A field that finds a full address from a few words or a postcode.|address lookup; type postcode and pick my house; finds my street while I type; + suggestion city zip correct delivery locations|u
Form field|field, input field|formlayout|A label, a control and its help text that belong together.|one question with its box and hint|cgba
Swatch picker|color swatch|radio|A small set of color squares from which people choose one.|pick a color from little squares; choose the color of the shoes|c
Email field|email input|textinput|A text field for an email address, for which phones show a keyboard with the @ sign.||m
Phone number field|tel|textinput|A text field for a phone number, for which phones show large number keys.|telephone input|m
Web address field|URL input|textinput|A text field for the address of a web page.|URL field|m
Date and time field|datetime-local|datepicker|One field for a day and a time on that day.||m
Month field|month input|datepicker|A field for a month and a year, without a day.||m
Week field|week input|datepicker|A field for one week of a year.||m
Reset button||button|A button that sets all the fields of a form back to their first values.||m
Image button||button|A picture that sends a form when people press it.||m
Output||numstep|The place where a page shows the result of a calculation or an action.|calculation result|m
Location button|geolocation|button|A button with which people share where they are with the page.||m
Toggle group|toggle button group|tabs|A set of buttons that stay pressed, of which people turn on one or more.|bold, italic and underline buttons together|gh
Questionnaire||stepper|Several questions that people answer one after the other.||h
# Menus and commands
Menu bar||dropdown|A row of menus at the top of an app or a screen, such as File, Edit and View.|file edit view row at the top; menus across the top of a program; + desktop|wacp
Context menu|shortcut menu, right-click menu|dropdown|A menu for one item that opens on a right-click or a long press.|menu when I right click; hold a photo and options appear; + secondary brings rename|acp
Kebab menu|kebab button, overflow menu|dropdown|A button with three dots, one above the other, that opens a menu with more commands.|three dots button at the end of a row; more options dots; + ellipsis tuck|pb
Edit menu||bubblemenu|A menu with commands for selected text, such as Cut, Copy and Paste.|cut copy paste bubble; options when I select words on a phone; + clipboard duplicate replace|ap
Submenu||mega|A menu that opens from an item in another menu.|menu that opens out of a menu; arrow at the side opens more choices; + hanging parent flies nest|w
Pie menu|radial menu|fab|A round menu with the options around the pointer.|options in a circle around my mouse; wheel of choices in a game; + wedges sliced pizza flick toward weapons emotes quickly joystick|p
Toolbar||toolbar|A row or a column of buttons for the most used commands.|strip of icons at the top of an editor; buttons for tools in a line|wagp
Command bar||toolbar|A bar with the main commands of a page and a button for more commands.|bar with add edit delete and three dots; row of commands above a list; + upload ellipsis admin|c
Bottom app bar|docked toolbar|toolbar|A bar at the bottom of a phone screen with the actions for this screen.|row of icons at the bottom that do things, not go places|g
Ribbon||toolbar|A wide toolbar with tabs. Each tab holds groups of commands.|big toolbar with tabs in an office program; icons grouped under home and insert; + labelled clusters swaps organize hundreds excel|p
Palette window|utility window|toolbar|A small window with tools that stays on top of the main window.|floating box of brushes and tools; small tool window in a drawing program; + swatches artwork anywhere|p
Inspector window||settings|A panel that shows the properties of the selected item, and lets people change them.|side panel that changes the size and colour of what I select; details of the selected object; + height whatever adjust exact|p
Home Screen quick actions||contextmenu|A short menu that opens when people hold an app icon.|hold the app icon to see shortcuts; menu from an icon on the phone home page; + launcher selfie launching|a
App Shortcut||cmdk|A key function of an app that people can start from search, by voice or from a button.|start one task without opening the app; ask the phone to run part of an app; + siri spotlight phrase straight reorder coffee|a
Dock menu||dock|A menu that opens from an app icon in the dock.|right click the icon at the bottom of a mac; list of open windows from the dock icon; + rising macbook quit recent|a
Share sheet|activity view|bottomsheet|A panel with the apps and the actions to which people can send an item.|panel with apps to send a photo to; choose who to share with on a phone; + tray contact faces whatsapp airdrop|a
Keyboard shortcut||cmdk|A set of keys that starts a command without the mouse.|ctrl and a letter to save; press keys to do it faster; + combo written faintly quicker|wp
Keyboard mnemonic|access key|cmdk|A letter in a label that people press on the keyboard to use that control.|underlined letter in a menu; press alt and the letter; + beneath desktop|p
# Messages and windows
Alert|in-page alert, inline notification|inlinestatus|A short, important message that shows on the page and does not stop the work.|coloured box with a warning on the page; message that says something went wrong; + payment|wasudb
Alert dialog|alert dialog box, message dialog|modal|A window that stops the work and asks for an answer to an important message.|box that makes me press ok; warning that blocks the screen until I answer; + centerd dimmed else respond force serious|wp
Confirmation dialog||modal|A window that asks people to confirm an action before it happens.|are you sure you want to delete; yes or no box before removing something; + cancel erased agree prevent cancelling mistake|p
File dialog|open and save dialog|modal|A window in which people choose a file to open, or a place to save one.|window with my folders when I press open; save as window; + filename stored|p
Speech bubble|speech balloon, message bubble, chat bubble, bubble|chat|A rounded shape with a tail that shows what a person says.|message shape in a chat; talking cloud from a comic; + oval tip aimed mouth testimonial cartoon speaking|wph
Action sheet||modal|A panel with choices about the action that people just started, often at the bottom of a phone.|delete or cancel choices sliding up on an iphone; list of buttons at the bottom after a tap|a
Bottom sheet|partial bottom sheet|scrim|A panel that slides up from the bottom edge and holds extra content.|panel that comes up from the bottom; pull up card over a map; + grab higher|g
Side sheet|standard side sheet, modal side sheet|sidebar|A panel at the side edge that holds extra content or controls.|panel that slides in from the right; details open at the side of the page; + glides cart|g
Sheet||bottomsheet|A panel over the page for one short task.|page that slides over the page I was on; card that covers most of the screen; + peeking throw|a
Panel||modal|A box that holds one group of content or controls, in a page or above a window.|boxed area with its own title; floating box with options; + dashboard tidy|aup
Hover card|hoverbox|tooltip|A small card with a preview that opens when the pointer stays on a link or a name.|preview when I put my mouse on a username; small profile card on hover; + mini bio fades moment peek wrote|p
Interstitial page|interstitial, interstitial webpage|fullscreen|A page that shows before the page that people want.|full page ad before the article; page in between that I must skip; splash page; + promo|p
Interruption page|interruption card|modal|A page that stops people in a task to show important information.|wait and read this before you continue; warning page in the middle of a form; + journey halts applicants|u
Pop-up ad||darkpat|An advertisement that opens in its own window or over the page.|advert that jumps out; ad that covers what I read; + unwanted promo discount|p
Paywall||pricing|A block that asks for money before people can read or see the rest.|article cut off until I subscribe; pay to keep reading; + fading story midway charge newsletter magazine|p
Cookie banner|cookie consent|darkpat|A message that asks if the site can store cookies.|accept all or reject; box about cookies at the bottom of every site; + decline gdpr|un
Banner||notifications|A message in a strip across the top of the page.|strip at the top with news; bar over the header that says something; + event promote shipping shopper|wsne
Notification banner|notification message|banner|A box at the top of a page that tells people about something outside their task.|important notice above the page title; message box that says your account changed; + success fresh application deadline|u
Site alert|global alert, announcement banner|notifications|A strip on every page of a site for urgent news.|storm warning on top of every page; whole site notice about an outage; + everywhere wherever snow|snu
Phase banner||banner|A strip that says that a service is new and still in test.|beta label at the top; this is a new service strip; + alpha carries opinions yet|u
Outage banner|maintenance banner|banner|A strip that says that a service is down, or when it will be down.|sorry we are down tonight; planned work on the site message; + orange sunday repairs offline|u
Info bar|message bar|inlinestatus|A bar inside a window with a message and sometimes a button. It does not stop the work.|thin bar under the browser tabs that asks something; yellow bar inside the app; + slim tool restore password|cp
Callout|summary box, highlight box|inlinestatus|A box in the text that makes an important point easy to see.|boxed note inside an article; tip box between paragraphs; + amid stress lesson|npse
Inset text||editorial|Text that is set apart from the other text by a line or an indent.|paragraph with a line on the left; indented part of the page; + quote passage thick slightly normal|u
Warning text|warning callout|inlinestatus|A short text with a warning sign about something that can have serious results.|exclamation mark with bold words; you can be fined text; + needs penalty legal risk|u
Teaching tip|teaching popover|tour|A small box that points at a control and explains it.|bubble that points to a new button; tip that shows how a feature works|c
Balloon||tooltip|A small speech bubble that points at an item and shows a message.|bubble from the corner of the screen; yellow bubble with a pointer; + rising briefly fades usb printer ready|c
Infotip|info label|tooltip|A tooltip that describes an item in more detail than its name.|longer text when I point at a file; details box on hover|c
Timeout warning|timeout modal|modal|A message that says that the session will end soon, with a way to stay.|you will be signed out in two minutes; are you still there box; + logs ignored bank losing|u
Live region||inlinestatus|A part of the page that a screen reader announces when it changes.|make the screen reader say new text; tell blind users that something changed; + invisible aria html spoken|w
Status message|status|inlinestatus|A message about a result or progress that people get without a move of focus.|says five results found after a search; item added text; + 3 cart quietly everyone|w
Splash screen||loaders|A screen with a logo that shows while an app starts.|logo when I open the app; first picture before the program is ready; + centerd launch fades|p
Loading screen||splash|A full screen that shows while content loads.|wait screen in a game; whole page with a spinner; + maybe tips ready disappears players entertained download|p
Lock screen||fullscreen|The screen that a device shows before people unlock it.|clock and photo before I enter my code; screen when the phone is locked; + wallpaper fingerprint strangers|p
Snippet||cards|A small view with the result of a voice request or a shortcut.|little answer card from the voice assistant; result box after I ask the phone; + compact siri spotlight|ap
# Navigation
Link|hyperlink|link|A word or a picture that opens another page when people press it.|blue underlined words; text you click to go to another page|wmsnd
Top app bar|app bar|stickynav|A bar at the top of an app screen with its title and the main actions.|strip at the top of a phone app with the title; bar with the back arrow and icons; + mobile|g
Section navigation|sub navigation|sidebar|Links to the pages in one part of a site.|second row of links under the main menu; pages inside this chapter; + sibling department|u
Skip link|skip to content|link|A hidden link that shows on the first press of Tab and jumps to the main content.|link that appears when I press tab; jump past the menu with the keyboard; + leaps spare forty|un
Back link||link|A link at the top of a page that goes to the page before.|small arrow and the word back; go to the last question in a form; + chevron applicants earlier|u
Sequential navigation||infinite|Links to the previous page and the next page of a series.|previous and next links at the bottom of an article; go to the next chapter; + lesson students tutorial|u
Load more||infinite|A button that adds more items to the end of a list.|button at the end of the list for more results; press to see the next ones; + beneath final batch twenty demand|p
Language selector|language toggle, language navigation|dropdown|A control that changes the language of the page.|read this page in french; choose my language at the top; + globe en fr spanish serve countries|sdu
Organisation switcher||dropdown|A control that changes the organisation or the account that people work in.|switch between my work accounts; change company at the top of the app; + workspace login clients|u
Tree view||treeview|A list with levels. People open and close each branch to see the items in it.|folders inside folders with small arrows; file list that opens step by step|wcp
Column view|miller columns|listdetail|Columns side by side. A choice in one column opens its content in the next column.|folders open to the right one after another; finder on a mac with columns; + dig deep parents|ap
Path control||crumbs|A line that shows the folders in which a file is.|address of a file with arrows between folders; where is this file line; + chevrons drive|a
Address bar|location bar, URL bar|cmdk|The field in a browser that shows the address of the page.|box at the top where I type a website; where the web address is; + https padlock|p
A to Z page||toc|A page that lists its links in the order of the alphabet.|all topics under letters a b c; alphabet row to jump to a letter; + index capital leap illness|u
Site map||treeview|A page that lists all the pages of a site.|one page with links to every page; full list of pages on the website; + tree straight lost google|mp
Tag cloud|word cloud|tagchip|A group of words in which the more common words are larger.|big and small words mixed together; picture made of words by size; + jumble terms blog|p
Start page||hero|The first page of an online service. It says what people can do and what they need.|page with a green start now button; page before the first question; + intro requirements prepare applicants passport licence|u
Hub page||cards|A page that sends people to the pages about one subject.|page with links to everything about one topic; index for one subject; + theme deeper gather tax|u
Home page||hero|The main page of a site, where most visits start.|front page of a website; first page of the site; + welcome hero brings introduce|p
Virtual desktop||tabs|One of some screens of open windows between which people can switch.|swipe to another set of windows; second desktop on the same computer; workspace; + sideways school gaming apart laptop|p
Tag||tagchip|A small label that shows the type or the status of an item.|little word in a coloured box; label that says paid or overdue; + glance|usnem
Status tag|status label|tagchip|A small label that shows the state of a thing, such as Open or Done.|coloured word that says pending; shows if my request is finished|un
Taskbar||dock|A bar at the edge of the screen that shows open programs and starts new ones.|strip at the bottom of windows with open programs; bar with the start button; + bring forward pin favourite launch|p
Mini-map||toc|A small map in a corner that shows where people are in a large area.|tiny map in a video game corner; small overview of a big drawing; + travel players designers getting lost|p
Landmarks|landmark regions, HTML landmarks|aria|Named parts of a page, such as header, main and footer, to which a screen reader can jump.|jump around a page with a screen reader; mark the main part of the page; + invisible coded nav aside hop easier|wp
Aside|complementary|holygrail|A part next to the main content with related information.|extra information at the side of the text|wm
# Content and lists
List||list|Items one below the other, in a set order or in no order.|rows under each other on a phone; bullet points or numbers; + downward ingredients|wagcs
List view|grid view, items view, items repeater|list|A set of items that people scroll and select, as rows or as tiles.|rows of files that I can select; icons in a grid that I can click; + pane filenames swap thumbnails|cp
List item|li|list|One row in a list, often with a title, a second line and an icon.|single line in a settings list; one row with an icon and text; + build contact inbox|wn
Description list|summary list, dl|list|Pairs of a name and its value, one below the other.|label on the left and answer on the right; check my details list; + aligned terms specs weight material|um
Check answers||errsummary|A page that shows all answers before people send them, with a link to change each one.|look over my form before I send it; change link next to each answer; + review paying|u
Task list||stepper|A list of the tasks that make up a long job, each with its status.|sections of an application marked done or not started; to do list with statuses; + chapters completed incomplete smaller chunks|u
Process list||timeline|A numbered list that explains the steps of a process in order.|what happens first second and third; big numbers next to each step; + stage delivery|s
Table|table view|datatable|Information in rows and columns.|numbers in lines and columns; compare facts side by side in boxes; + cells hours comparison neatly|wmaus
Grid||datatable|A table or a set of cells in which people move with the arrow keys.|move between cells with arrow keys; spreadsheet I can edit; + staff stock excel|wndmp
Treegrid|outline view|treeview|A table in which some rows open to show the rows below them.|table with folders that open; rows that expand to show smaller rows|wa
Pivot table||datatable|A table that groups and adds up the values of a larger table.|turn many rows into totals; spreadsheet summary by month and region; + sums per raw|p
Collection||cards|A group of related items, such as photos or articles, in a list or a grid.|set of articles with pictures; photo library in small squares; + uniform present recipes albums|as
Gallery||masonry|A set of pictures that people can look through.|page full of photos; click through the pictures; + wall neat enlarge onward wedding|e
Feed||infinite|A list of new items, such as posts, that grows as people scroll.|posts from friends that never end; news that keeps loading; + newest fresh followers instagram facebook|w
Activity stream||timeline|A list of what a person or a team did, with the newest first.|who did what and when; history of recent actions; + timeline avatars verbs timestamps teammate|p
Comments section||chat|The part of a page where readers write about its content.|people answer under an article; talk below the video; + opinions story discuss blog|p
Conversation threading||chat|Messages grouped with their replies.|threaded comments; replies indented under a comment; messages grouped by subject; + nested originals expand forum discussions easy|p
Story||carousel|Short photos or videos that go away after a set time.|round pictures at the top that open full screen; posts gone after a day; + clip disappears tomorrow daily moments instagram|p
Avatar|person picture|avatar|A small picture or initials that stand for a person.|round photo of the user; circle with my initials|pc
Avatar group||avatar|A few small photos in a row that overlap, often with a number for the rest.|round photos on top of each other; plus three more people|c
Presence badge||avatar|A small mark on a photo that says if a person is there, busy or away.|green dot on a profile photo; shows who is on now|c
Badge|info badge, notification badge|badge|A small mark on an icon that shows a count or something new.|red dot with a number; little number on the app icon|gupc
AI label|AI indicator|aisure|A small mark that says that AI made this content. It can open an explanation.|small ai sign next to a text; made by a machine mark|b
Chip||tagchip|A small, rounded item for a choice, a filter or a contact.|small rounded buttons under a search box; rounded label with an x; + optional shoppers|gp
Divider|separator, horizontal rule|cards|A thin line between two groups of content.|line across the page; thin grey line between rows|gsewn
Typography||editorial|The letters, sizes and spaces that a text uses.|style of the letters; sizes for titles and text|gbam
Heading||aria|A title for a part of a page.|big words above a section; title of a paragraph; + bolder begins essay h2|wd
Block quote|block quotation, quotation|pullquote|A long quote that is set apart from the other text.|words of someone else moved to the right; long quote in an article; + indented passage italics source flow cite essay|mwnep
Inserted and deleted text|insertion, deletion, inserted text, ins, del|suggestedit|Text with a mark that shows what was added and what was removed.|red line through old words and new words in green; deleted text|wm
Pull quote||editorial|A line from the article that is repeated in large type to catch the eye.|big sentence from the text in the middle of a magazine page; large quote between columns; + oversized phrase juicy skimmers interview exciting|p
Initial|drop cap|editorial|A large first letter at the start of a text.|huge first letter like in old books; first letter that is three lines tall; + giant capital wrapping decorates react story begin fairy tale|p
Byline||editorial|A line that gives the name of the writer of an article.|by and the author name; who wrote this line; + reporter credit journalist blog|p
Caption|figure caption, figcaption|image|A short text that explains a picture, a table or a video.|words under a photo; small text that says what the image shows; table caption; + italic directly illustration wherever|mwp
Footnote||citations|A short text at the end that gives a source or a detail for a point in the main text.|tiny number that leads to text at the bottom; small star with extra details below; note; + reference cite essay|p
Code|code snippet, code block|streaming|Text that shows computer code in a fixed-width font.|code block; grey box with program text; code sample in a help page; + typewriter exactly written html tutorial|mwbh
Syntax highlighting||streaming|Different colors for the different parts of computer code.|code with coloured words; keywords in blue and text in green; + editor purple orange role snippets easier|p
Keyboard input|kbd|cmdk|A small box with the name of a key on the keyboard.|picture of a key like ctrl; small square with a letter for a shortcut; + cap clickable instructions|wgm
Text highlight|mark|citations|Text with a color behind it to show that it matters now.|yellow marker behind words; found words in colour on the page; mark; + neon exam revision|um
Page number|page numbering|infinite|A number that shows the place of a page in a document.|page three of ten; number at the bottom of a paper page; + increases students refer spot|cp
Related content||shelf|Links to other pages about the same subject.|you may also like list; more articles like this one; + suggested stories blog longer|u
FAQ|frequently asked questions|accordion|A list of common questions with their answers.|answers to things people always ask; help page with questions that open; + unfolds delivery|p
Contact details|contact page, address|formlayout|The ways in which people can reach an organization.|phone and email of the company; how to get in touch page; + street telephone hours|upm
Feedback|feedback banner|ratings|A short question that asks if the page was useful.|was this page helpful yes or no; tell us what is wrong with this page; + comment learn|ua
Wish list||cards|A list of products that a person wants to keep for later.|save things I may buy; heart list in a shop; + kept gifts birthday|p
Icon||micro|A small picture that stands for an action or a thing.|tiny drawing of a bin or a gear; small symbol next to a word; + pictogram basket|csdea
Animated icon||micro|An icon that moves when people use it or when its state changes.|menu lines that turn into a cross; bell that shakes; + pictogram wiggles morphs heart bursts play pause alive|c
App icon||dock|The picture that stands for an app on a home screen.|small square logo on my phone; picture I tap to open an app; + colorful among launch store|a
Favicon||tabs|The small icon of a site in a browser tab.|tiny logo in the browser tab; little picture next to the page name; + emblem bookmarks spot among|mp
Lockup||cards|A set of a picture, a title and other views that works as one item.|poster and title that grow together on tv; film picture with its name below; + artwork subtitle lifts remote movies television neat units|a
Text block|rich text block, text view|editorial|An area that shows text that people read.|plain paragraph in an app; area with words only; + nobody types|ca
Logo||stickynav|The mark or the name of an organization on a page.|company sign in the top left corner; brand picture that goes to the home page; + emblem recognize|n
QR code||auth|A square code that a phone camera reads to open a link.|square with black dots to scan; point my camera at the pattern; + pixel aim diners|p
Facts and figures||dashboard|Large numbers with a short label that show key facts.|big numbers about the company; four large figures in a row; + giant 500 glance brag happy business|e
News ticker|marquee, ticker|kinetic|Text that moves across the screen in one line.|news that slides along the bottom of the tv; words that scroll sideways without stop; + glides stock|epmw
Animated number||kinetic|A number that counts up to its value when it shows on the screen.|numbers that count up fast; counter that runs when I scroll to it; + rolling odometer spins zero final impressive|e
Add to calendar||dropdown|A control that saves an event in the calendar of a person.|put this event in my diary; button that adds the date to my phone; + google outlook appointment planner sure guests forget webinar|e
Social media follow||fatfooter|A row of icons that lead to the social media pages of an organization.|follow us icons at the bottom; row of small app logos; + facebook instagram youtube gain followers|e
Printer-friendly page||eink|A version of a page that is good for paper.|paper version without menus; page that prints well; + ads dialog gives clean cooks recipe|p
Icon list||list|A list in which an icon stands in front of each item.|ticks and crosses in front of each line; list with small pictures instead of bullets; + hints leads includes|s
Link list||link|A set of links one below the other.|column of links to other pages; many links under one title; + useful resources lesson|n
File download||link|A link to a file, often with its type and its size.|get the pdf from this page; link that says how big the file is; + 2 mb brochure worksheet|u
Identifier||fatfooter|The part at the end of a government page that says who owns the site.|strip under the footer with the name of the agency; who runs this website; + department seal legal prove official|sm
Calendar view|calendar|datepicker|A page or a control that shows the days of a month in a grid.|month with my events in boxes; diary page with weeks in rows; + seven flip class timetable|cu
Question page||formlayout|A page in a form that asks for one thing.|one question on each screen; form that asks step after step; + scary|u
Step by step navigation||stepper|Links to all the pages that people need for a long process, in order.|guide with numbered steps at the side; everything I must do to learn to drive; + trail expand lead business|u
Cover Flow||carousel|A row of covers in 3D that people move through to choose one.|album covers that I flip through; record sleeves that turn; + tilted either flat flick swings music flashy|p
Paragraph||editorial|A block of sentences about one thought.||wm
Preformatted text|pre|streaming|Text that keeps its spaces and line breaks as the writer typed them.||m
Abbreviation|abbr, acronym|tooltip|A short form of a longer term, such as WCAG.||m
Defined term|dfn, definition term|list|A word at the place where the page explains it.||m
Definition|dd|list|The text that explains a term.|description details|wm
Description term|term, dt|list|The name in a pair of a name and its value.||wm
Emphasis|em|editorial|A word that people must stress when they read, often in italic letters.|emphasized text; italic text|wm
Strong text|strong, bold text|editorial|Important or urgent words, often in bold letters.||wm
Small print|small text, small|editorial|Side notes in small letters, such as copyright and legal text.||m
Strikethrough|strike|suggestedit|Text with a line through it, because it is not right or not needed any more.|struck-through text|m
Subscript|sub|editorial|Small characters below the line, as the 2 in H2O.||wm
Superscript|sup|editorial|Small characters above the line, as in a power or a footnote mark.||wm
Inline quote|inline quotation, q|pullquote|A short quote inside a sentence.||m
Title of a work|cite|citations|The name of a book, a film or another work inside a text.||m
Ruby text|ruby, ruby annotation, rt|editorial|Small characters next to a text in an East Asian language that show how to say it.||m
Sample output|samp|streaming|Text that shows what a computer program printed.||m
Date or time in a text|time|editorial|A day or an hour in a text, also written in a form that a computer can read.||wm
Variable|var|editorial|The name of a value in a formula or in code, often in italic letters.||m
Line break|br|editorial|A new line inside the same paragraph, as in a poem or an address.||m
Formula|math, mathematical expression|editorial|A mathematical expression with its signs in the right places.||wm
Heading group|hgroup|editorial|A heading together with its second line.||m
Note||inlinestatus|Text that adds something to the main content but is not a part of it.||w
Structured list||list|A simple list in rows and columns, for terms and their explanations.||b
Person details|persona|avatar|A photo or initials with the name of a person, and often the role or state.||c
Chat message|message|chat|One text in a conversation, with the name or picture of its writer.||h
Message log|log, message scroller|chat|A list in which new messages come at the end and old ones go away.||wh
# Layout and structure
Header|page header, site header, masthead, generic header, UI shell header|stickynav|The top part of a page, with the logo, the name and the main links.|top strip of every page; part with the logo and menu; + cart|musndb
Section||hero|A part of a page about one subject, often with its own heading.|block of a page with a title; one part of a long page; + divide|mwn
Container||grid12|A box that holds content and limits its width.|keeps the text in the middle on wide screens; wrapper around the page content; + centerd invisible max monitor|d
Group box|box, group|cards|A border around controls that belong together.|line around some options with a title in the border; frame in an old settings window; frame; + etched caption surrounds printer visually|caw
Aspect box|aspect ratio|reserve|A box that keeps the same relation between its width and its height.|video frame that never gets too tall; box that stays wide screen; + 16 9 scales squashing youtube embeds|ugm
Disclosure widget|disclosure, expander, details, collapsible panel, collapsible, disclosure control|accordion|A control that shows or hides one block of content.|small arrow that opens hidden text; click to see more about this; + triangle wants|pwcum
Split view|two-pane view|listdetail|A window with two or more panes side by side.|two parts of an app next to each other; screen cut in two; + tablet|ac
Window splitter|paned window|listdetail|A bar between two panes that people move to change their size.|drag the line to make one side bigger; bar between the code and the preview; + grab becomes double resize widen|wp
Scroll view|scrollable pane, scroll area|shelf|An area that moves its content because the content is larger than the area.|box with its own scrolling; part of the page that scrolls alone; + height|auh
Scrollbar||toc|A bar at the edge that shows the place in the content and moves it.|bar on the right that I pull down; grey strip that moves when I scroll|wp
Annotated scrollbar||toc|A scrollbar with labels, such as dates, that help people jump to a place.|scroll bar with years beside it; jump to a month in my photos; + holiday 2019 quickly|c
Semantic zoom||ia|A view that changes from single items to groups when people zoom out.|zoom out and see only the letters; pinch to go from photos to months; + overview leap contact|c
Window||modal|An area with a border that shows one app or one document.|frame of a program on a computer; box I can move and resize; + minimize maximize|wap
Title bar||retro|The strip at the top of a window with its name and the close button.|top line of a window that I drag; bar with the name of the program; + minimize double|cp
Status bar||inlinestatus|A thin strip with small facts, such as the time, or the number of words in a document.|line at the top of the phone with battery and time; strip at the bottom with word count; + slim signal quietly|acp
Web view|iframe|cards|An area in an app or a page that shows another web page.|website inside an app; page within a page; + embed youtube|am
Canvas||threed|An area on which a script draws pictures, such as a graph or a game.|blank area for a drawing made with code; space where a game is drawn; + pixel painted javascript redraws motion signature pad|mp
Notification area|system tray|notifications|The part of the taskbar that shows small status icons and the clock.|small icons near the clock; corner with wifi and sound; + reveal volume battery antivirus glance|p
Adjustment handle||splitter|A small box on the edge of a selected item that people drag to change its size.|resize handle; little squares around a picture; pull the corner to make it bigger; + crop scale|p
Marching ants||dragdrop|A moving dashed line around a selected area.|dotted line that moves around my selection; dashes that crawl around a cut out part; + animated region travelling deselect cells pixels copied|p
Drop shadow||neu|A dark, soft shape below an item that makes it look raised.|shadow under a card; makes a box look like it floats; + blurry seems flat depth|p
Elevation||material|How far a surface seems to stand above the one below it.|looks higher than the rest; levels of depth|ga
Ripple||material|A circle that spreads from the point that people press.|wave from my finger on a button|g
White space||minimal|The empty area around and between items.|empty room between things; air around the text; + breathing calm fewer crowded clean premium|m
Column||grid12|A vertical block of content next to other blocks.|text in two strips like a newspaper; vertical part of a page; + neighbour|p
Gutter||grid12|The space between columns.|gap between two columns; empty strip in a grid; + lane neighbouring equal resize|mp
Margin||grid12|The empty space at the edge of a page or around an item.|space at the sides of a paper page; empty edge around the text; + outer beyond neighbours further|p
Breakpoint||responsive|A screen width at which the layout of a page changes.|width where the menu turns into an icon; layout changes when I make the window small; media query; + pixel 768 collapse laptop|s
Flexbox||grid12|A CSS layout that puts items in a row or a column and shares the space.|css to center things in a row; items that stretch to fill a line; + children lined axis wrap div nav|mp
CSS grid|CSS grid layout, layout grid|grid12|A CSS layout that puts items in rows and columns.|css for rows and columns together; place boxes on a page with code; + cells reflow template build magazine|mp
Above the fold||hero|The part of a page that people see before they scroll.|what shows first without scrolling; top part of the page on opening; + screenful needs best everyone sees|p
Visual hierarchy||gestalt|The order in which the eye sees the parts of a page, from size, color and place.|make the main thing look most important; what people notice first; + medium travel largest smallest shouts|p
Z-index||scrim|A CSS value that sets which item is in front when items overlap.|my menu hides behind the picture; which layer is on top; stacking context; + forward|n
Main content|main|holygrail|The part of a page that holds what the page is about.|main region|wm
Article|post|editorial|A piece of content that makes sense alone, such as a news story or a comment.||wm
Region||aria|A part of a page with its own name, so that people can jump to it with a screen reader.|named region|w
Search region||aria|The part of a page that holds everything people need for a search.||wm
Application region|application|aria|A part of a page that works as a program and handles the keys itself.||w
Document region|document|aria|A part of an application that people read as a page.||w
Scaffold||holygrail|The basic frame of a screen, with places for the bars, the content and the main button.||g
Header panel|UI shell right panel|sidebar|A panel that opens at the right from an icon in the header.||b
# Media
Image|image view, picture|image|A picture on a page or in an app.|photo on a website; show a picture in my app|wcuam
Figure||image|A picture, a chart or a code sample together with its caption.|photo with words under it as one block; picture number one in a report|mwue
Media player|video, media playback|cards|A player for sound or video, with play, pause and a time line.|play button with a bar for the film; box that plays a clip; + triangle volume timeline ahead students lessons hear songs|mwpuc
Picture-in-picture|PiP|fab|A small video window that stays on top while people do other things.|tiny film in the corner while I work; video keeps playing over other apps; + mini movie else lecture|p
Autoplay||a11y|Video or sound that starts without a press on play.|film starts by itself; sound plays when I open a site; + clip muted loops hero|p
Closed captions|captions, subtitles|a11y|Text on a video that shows the speech and the important sounds.|words at the bottom of a film; read what they say with the sound off; + movie deaf viewers|wpm
Transcript||mediaplayer|The full text of a video or a sound recording.|read the podcast as text; all words of the video on the page; + written script clip listening students quote lecture|w
Audio description||a11y|A voice that tells what happens in the picture of a video.|voice that explains the scene for blind people; extra sound track about the pictures; + narration narrator speaks quiet gaps viewers movie|w
Text alternative|alternative text, alt text|image|A text that says what a picture shows, for people who cannot see it.|words read aloud instead of a photo; describe an image for blind users; + img spoken sight|w
Thumbnail||image|A small version of a picture or a video.|tiny pictures to choose from; small preview of a film; + stamp sized viewers|p
Progress countdown||loaders|A display that shows how much time or work is left.|ring that empties with the seconds; time left until it starts; + episode event begins build excitement soon|u
Timer||timelimit|A clock that shows how much time is left or has gone.|seconds that go down; clock that counts|wa
Gauge|meter|loaders|A bar or a dial that shows a value in a known range, such as the space on a disk.|dial like in a car; bar that shows how full the disk is; + needle swings measured battery password strength|awm
Activity rings||loaders|Rings that show how close people are to their daily goals for movement.|three coloured circles on a watch; circles that close when I exercise; + nested loops walk train motivate fitness targets|a
Mouse pointer|pointer, cursor|caret|The small arrow on the screen that moves with the mouse.|arrow I move with the mouse; white arrow on the computer screen; + slanted become clickable custom|wmp
Shape||organic|A circle, a rectangle or another simple outline that a page or an app draws.|circle or square drawn by the app; draw a triangle with code; + geometric rotated recoloured star svg|c
Image map|map|image|A picture with areas that people can press, each with its own link.||m
Embedded content|embed|cards|Content from another source inside a page, such as a file or a player.|embedded object|m
Vector graphic|svg|image|A drawing made of lines and shapes that stays sharp at each size.||m
Text track|timed text track|mediaplayer|Words that a player shows at the right moment, such as subtitles.||m
# Charts and diagrams
Chart|data visualization|barchart|A picture of data, such as bars, lines or parts of a circle.|show numbers as a picture; graph on a report page; + plot axes legend exact|acsp
Area chart|area graph|linechart|A line chart with color below the line.|filled mountain shape graph; line graph coloured in underneath; + region axis swells traffic built|ucp
Doughnut chart||piechart|A pie chart with a hole in the middle.|donut chart; ring in different colours that shows shares; round graph with an empty center; + hoop written arcs lengthen percentage storage|uc
Sunburst chart||piechart|Rings around a center that show levels of a total.|circle with rings of slices; pie with more pies around it; + layered circular spreading arc children|c
Radar chart|spider chart|dashboard|A chart with one axis for each value, all from the same center.|web shape that compares skills; star shaped graph for players; + polygon spokes outward scores strong athletes qualities|cp
Combo chart||dashboard|Two chart types in one chart, such as columns and a line.|bars and a line in the same graph; two kinds of chart together; + overlaid scales profit|c
Pareto chart||barchart|Bars from largest to smallest, with a line that shows the running total.|sorted bars with a rising line; shows the few causes of most problems; + descending climbing flattens 80 20 complaints|cp
Population pyramid||dashboard|Two sets of bars, back to back, that show the ages of men and women.|bars to the left and right by age; pyramid of how old people are; + mirrored horizontal central axis base children young country geography|up
Dot plot||barchart|Dots on one axis that show and compare values.|dots on a line for each country; simple graph with only dots; + scale further wages heavy|p
Violin plot||histogram|A shape that shows where most values of a set are.|graph that looks like a vase; box plot with curves; + mirrored bulging musical instrument widen gather spread|p
Streamgraph||stackedbar|Colored bands around a center line that show how parts change over time.|flowing river of colours; wavy bands over the years; + smooth layers stream swell popularity music genres rising falling decades|p
Choropleth map|filled map|dashboard|A map in which the color of each area shows its value.|countries in darker or lighter colours; map coloured by votes; + regions deep atlas rate unemployment district|up
Cartogram||dashboard|A map in which the size of each area shows its value and not its land.|map with countries stretched by population; strange shaped map of the world; + distorted atlas swollen shrunken nations statistic|p
Sankey diagram||journey|Bands that show how an amount moves from one stage to the next.|thick and thin streams between boxes; where the money goes drawing; + flowing ribbons equals quantity merge income rent food|p
Chord diagram||dashboard|A circle with bands inside it that show the links between groups.|ring with ribbons across; circle that shows who trades with whom; + arcs migration continents|p
Venn diagram||dashboard|Circles that overlap to show what groups have in common.|two circles that share a middle; what is in both groups; + school project|p
Flowchart||journey|Boxes and arrows that show the steps and the decisions of a process.|boxes with arrows and yes or no; drawing of how a process works; + diamonds logic coding|p
Swimlane|swimlane diagram|kanban|A flowchart with one lane for each person or team.|process drawing with a row for each department; who does which step in lanes; + parallel warehouse|p
Decision tree||journey|A drawing that splits at each question until it gets to a result.|answer yes or no and follow the branch; tree of choices; + diagram suits|p
Mind map||ia|Ideas around one subject, with lines from the center.|bubbles around one word; branches of thoughts on a page; + central arms smaller brainstorm essay revise exam|p
Organizational chart||ia|Boxes that show who is in a group and who reports to whom.|org chart; organisation chart; who is the boss of whom drawing; company tree with names; + director staff manager employee|p
Network diagram||ia|Points with lines between them that show how things are connected.|dots joined with lines; map of friends and links; graph drawing; + strokes neighbours|p
Seating plan|seating chart, seat map|grid12|A map of the seats in a room, a plane or a theatre.|choose my seat on a plane; plan of chairs in a cinema; + taken reserve sell concert tickets exact|p
# Watch, phone and TV
Widget||bento|A small view on the home screen with facts or controls from an app.|weather box on my phone home page; small app window without opening it; + glanceable refreshes meeting launching anything|wa
Live Activity||notifications|A small view on the lock screen that follows something as it happens.|taxi arrives in four minutes on the lock screen; football score that updates by itself; + event pizza delivery unlocking|a
Complication||dashboard|A small piece of information on a watch face.|weather in the corner of a watch; tiny number on the watch screen; + gauge battery wrist|a
Watch face||dashboard|The main screen of a smart watch, with the time.|clock style on my watch; first screen of a watch; + wrist smartwatch|a
Control||settings|A button or a switch that people can use from the quick settings or the lock screen.|torch button when I swipe down; turn on wifi without opening settings; + flips flashlight timer function anywhere|a
Top Shelf||shelf|The large area at the top of a TV home screen that shows content from an app.|big moving picture at the top of the tv; what to watch next area; + focused promote episodes viewers|a
Ornament||spatial|A set of controls that floats next to a window in a headset.|buttons that hover in the air by the window; floating bar in a headset app; + glassy vision pro playback outside 3d|a
Haptics|playing haptics|micro|Small movements of the device that people feel as a response.|phone buzzes when I press; little shake in my hand; + felt skin vibrates briefly success password physical|a
# States, input and access
Focus indicator|focus ring|focus|The outline that shows which control the keyboard is on.|focus ring; blue border around the selected button; line that moves when I press tab; + drawn active hops|wam
Focus order|tab order|focus|The order in which the Tab key moves through the controls.|tab jumps to the wrong place; next field when I press tab; + invisible route randomly|w
Roving tabindex||tabs|A method that makes Tab reach a group once and lets the arrow keys move inside it.|arrow keys move between buttons in a group; tab goes in once and out again; + 0 active toolbar support|w
Keyboard trap||focus|A fault that keeps the keyboard focus in one part of a page.|cannot get out with the tab key; stuck in a box without a mouse; + loops forever escape embedded player|w
Screenreader only|visually hidden|aria|Text that people cannot see but that a screen reader reads.|hidden words for blind users; label that does not show on the page; + invisible kept html heard aloud drawn spoken sr|d
Target size|touch target|fitts|The size of the area that people can press.|buttons too small for my thumb; how big should a tap area be; + sized mobile|w
Contrast ratio|color contrast|a11y|A number that shows how different the text color is from the color behind it.|text is too light to read; is grey on white dark enough; + score 4 5 against darker lighter wcag|w
Touch and hold|long press|swipe|A press that people keep for a moment to see more options.|keep my finger on it; hold down on a photo|a
Double tap||swipe|Two fast presses with a finger, often to zoom or to like.|tap two times quickly; hit the picture twice to zoom; + rapid spot enlarges heart flashes favourite|a
Pinch|pinch to zoom|swipe|Two fingers that move together or apart to change the size.|make a map bigger with two fingers; squeeze the screen to zoom out; + index spreading glass enlarges closer mobile|a
Page zooming||responsive|A function that makes the whole page larger or smaller.|make everything on the page bigger; ctrl and plus; + 150 reflows weak eyesight|p
Selection||dragdrop|The items or the text that people chose for the next action.|blue area over the words I marked; files I have picked; + include|ap
Copy and paste||bubblemenu|Commands that put content on the clipboard and place it in another position.|take text from here and put it there; ctrl c and ctrl v; + duplicate elsewhere insert quote essay retyping|g
Trash|recycle bin|modal|A place that keeps deleted items until people remove them for good.|bin where deleted files go; get back a file I threw away; + waste basket desktop thrown restored erased|p
Command-line interface|command line, CLI|ascii|A screen in which people type commands and read the results as text.|black window with green text; type orders to the computer; terminal; + blinking prompt output git npm|p
Voice user interface|VUI|voice|An interface that people use with speech.|talk to a speaker in the kitchen; ask the phone out loud; + listens wake music|p
Zooming user interface|zoomable user interface, ZUI|spatial|A large area that people move and zoom to find content.|endless board I can move around; zoom in and out of a huge page; + infinite whiteboard scales dive roam lay project giant surface|p
Zebra striping||datatable|A light color on every second row of a table.|rows in white and grey by turns; striped lines so I do not lose my place; + alternating sideways spreadsheet easier|p
Page not found page|404 page, page not found|errors|The page that people see when an address does not exist.|this page does not exist message; broken link page; + mistyped url lost|u
Service unavailable page|problem with the service pages|errors|The page that people see when a service does not work.|sorry there is a problem try again later; site is down page; + apology 503 replaces server|u
Confirmation page||stepper|The page after a finished task. It says that all went well and what happens next.|thank you we got your form; green box with a reference number; + paying reassure buyers|u
Landing page|squeeze page|hero|A page that visitors reach from an advert or a link, made for one goal.|page after I click an ad; single page that sells one thing; + pitch hardly campaign collect launch|p
User profile||settings|A page or a set of data about one person.|my account page with photo and name; page about a user; + bio followers owner members introduce themselves|p
Changelog|release notes|timeline|A list of the changes in each version of a product.|what is new in this version; list of fixes by date; + bugs repaired|pn
# States
Mouseover|hover state, hover, hovered, hover effect, rollover|=button|The change in an item when the pointer is over it.|hover state; button turns darker under my mouse; something changes when I point at it; + beneath|pbg
Pressed state|pressed, active state|=button|The change in a button while people press it.|button looks pushed for a moment; colour spreads from my finger; + darker slightly smaller dips held springs release registered|wgb
Disabled state|disabled, unavailable|=button|A control that people can see but cannot use now.|grey button that does nothing; cannot click it yet; + faded washed ignores completed terms accepted|wmba
Enabled state|enabled, default state|button|A control that is ready for use, with nothing on or near it.|how it looks before anyone touches it|mbg
Read-only state|read only, read-only field|=textinput|A field that people can read and copy but not change.|text in a box that will not let me edit; value is locked|wmb
Invalid state|invalid, invalid field|=validation|A field with an answer that is not right yet.|field turns red after a wrong answer; box marked as wrong|wmb
Valid state|valid, success state|textinput|A field with an answer that passed the check.|green tick next to the field; the answer is accepted|wmb
Warning state||validation|A field whose answer can stay but may cause a problem.|yellow sign on a field that still lets me go on|b
Optional field|optional|=formlayout|A field that people can leave empty.|may skip this question; not needed to send the form|mbg
Out of range||numstep|A number that is lower or higher than the field accepts.|number is too big for the box; over the highest value|wm
Autofilled state|autofilled|autocomplete|A field that the browser filled in for the person.|my address appeared by itself; field changes color after the browser fills it|m
Visited link|visited|=link|A link to a page that the person opened before.|link changes color after I open it; purple link|mb
Tri-state checkbox|indeterminate state, indeterminate checkbox, indeterminate, mixed state|=checkbox|A checkbox with a third state for a group in which only some options are ticked.|checkbox with a dash; half ticked box above a list; + parent minus children|wmba
Checked state|checked, on state|=checkbox|A checkbox, radio button or switch that is on.|the box has a tick in it; already turned on|wmgb
Unchecked state|unchecked, off state|=checkbox|A checkbox, radio button or switch that is off.|the box has no tick; turned off|wgb
Selected state|selected|=treeview|The item that people picked, in a list, a set of tabs or a table.|the row I picked has another color; which one is chosen now|wgba
Current item|current, current page, current step|=tabbar|The one item in a set that shows where people are now.|the page I am on is marked in the menu; you are here|wmba
Expanded state|expanded, open state|=accordion|A part that is open and shows its content.|arrow points down and the text shows|wmgba
Collapsed state|collapsed, closed state|=accordion|A part that is closed and hides its content.|arrow points right and the text is hidden; folded in|wgba
Busy state|busy, loading state|=button|A part that is still at work, so people must wait for it.|button spins after I press it; it is still working on it|wba
Offline state|offline|=optimistic|What people see and can still do when there is no connection.|no internet message; wifi is gone; works without a network|a
Dragged state|dragged, grabbed|=dragdrop|An item that people hold and move.|card lifts up while I move it; stuck to my finger|wgab
Sorted column|sorted, ascending, descending|=datatable|A column whose order the table follows, from low to high or from high to low.|small arrow next to the column name; a to z order is on|wb
Full-screen mode|full screen, fullscreen|gallery|One part of the page fills the whole screen.|video covers everything; hide the bars around it|mga
Muted state|muted|=mediaplayer|A video or a sound that plays with no sound.|speaker with a line through it; silent until I tap|m
Paused state|paused|=mediaplayer|A video, a sound or a movement that stopped and can go on.|stopped in the middle; two upright lines button|m
Buffering|stalled|loaders|A video that waits for more data before it can go on.|film stops and a circle turns; waits to load the rest|m
Unread state|unread|=notifications|A message that the person did not open yet.|bold line for a new message; dot next to things I did not read|ab
# Parts of a component
Slider handle|slider thumb|rangeslider|The piece that people drag along the line.|round thing on the line that I drag; volume bar knob|gbm
Slider track||rangeslider|The line on which the handle moves.|bar behind the handle; line that fills with color|ab
Value indicator||rangeslider|A small label that shows the value while people drag.|number above the handle while it moves|g
Tick marks|stop indicators|rangeslider|Small marks at the values where the handle can stop.|little lines under the slider; steps on a ruler|ag
Switch handle|switch thumb|switch|The round piece that moves from one side of a switch to the other.|circle inside the on and off control|g
Switch track||switch|The long rounded shape in which the handle of a switch moves.|pill shape behind the circle|g
Tooltip arrow|caret tip, popover arrow, popover tip|tooltip|The small point of a tooltip or popover that shows what it belongs to.|little triangle on the edge of a bubble; beak that points at the button|ab
Tooltip trigger|UI trigger, popover trigger|tooltip|The item that opens a tooltip or a popover.|the word or icon that I point at to get the box|bh
Tab list|tablist|tabs|The row that holds all the tabs.|line of tab names on top|wb
Tab panel|tabpanel|tabs|The content that belongs to one tab.|area under the tabs that changes|wb
Selected tab|active tab|tabs|The tab whose content shows now.|the tab that is in front|wgb
Active indicator|tab indicator|tabs|The line or shape that marks the selected tab or menu item.|line under the tab that slides; pill behind the icon in the bar|g
Dialog title|modal title, dialog header|modal|The words at the top of a dialog that say what it is about.|heading of the pop up|gb
Dialog body|modal body, dialog content|modal|The part of a dialog between its title and its buttons.|text in the middle of the pop up|b
Dialog footer|modal footer|modal|The row at the bottom of a dialog with its buttons.|cancel and save at the end of the pop up|b
Sheet handle|grabber, sheet drag handle|bottomsheet|The short line at the top of a sheet. People drag it to make the sheet larger or smaller.|small grey line on top of the panel; pull here|ag
Sheet detent|detent|bottomsheet|A height at which a sheet stops, such as half of the screen.|panel stops half way up|a
Menu item|menuitem|dropdown|One command in a menu.|a line in the menu that I can press|wgba
Checkable menu item|menuitemcheckbox, menuitemradio, menu item checkbox, menu item radio|dropdown|A line in a menu that turns something on or off.|tick next to a line in the menu|w
Menu divider|menu separator|dropdown|A thin line between two groups of commands in a menu.|line that splits the menu|b
Submenu indicator||dropdown|The small arrow on a menu item that opens one more menu.|arrow at the right end of a menu line|b
Option|select option, listbox option|select|One choice in a list.|one line of the list that I can pick|wmb
Option group|optgroup|select|A set of choices with a title inside a longer list.|headings inside a drop down list|m
Picker icon||select|The small arrow on a closed field that opens a list.|arrow at the end of the field|m
Check mark|checkmark|checkbox|The tick in a checkbox, or next to a chosen line in a list.|the little v in the box|ma
Column header|columnheader, table header, column heading, th|datatable|The cell at the top of a column that names it.|title above the numbers; bold top row of the table|wbm
Row header|rowheader|datatable|The cell at the start of a row that names it.|name at the left of each line in the table|wb
Table row|row, tr|datatable|One line of a table.|a line from left to right with all facts of one thing|wmb
Table cell|cell, gridcell, grid cell, td|datatable|One box of a table, where a row meets a column.|single square with one value|wmb
Table toolbar||datatable|The bar above a table with its search, filters and actions.|buttons on top of the table|b
Sort icon|sort button|datatable|The arrow in a column title that shows or changes the order.|up and down arrow next to the column name|b
Tree item|treeitem, tree node|treeview|One line in a tree.|a folder or a file in the list|w
Branch node|parent node|treeview|A line in a tree that holds other lines.|folder that I can open|b
Leaf node||treeview|A line in a tree that holds no other lines.|file at the end of the folders|bw
Disclosure triangle|disclosure indicator|treeview|The small arrow that opens or closes a line or a part.|triangle that turns when the folder opens|a
Accordion header|accordion trigger|accordion|The line that people press to open one part of an accordion.|question that I press to read the answer|b
Accordion panel|accordion content|accordion|The content that an accordion shows below its header.|answer that slides open|b
Leading icon||textinput|A small picture at the start of a field, a button or a line.|picture before the words|g
Trailing icon||textinput|A small picture or button at the end of a field, a button or a line.|picture after the words; eye at the end of the field|g
Clear button|search cancel button|debounce|The small x that empties a field.|cross in the search box; wipe what I typed|am
Search icon|magnifying glass|debounce|The small picture of a lens that marks a search field.|lens picture|bag
Scope bar||facets|A row of buttons that limits a search to one kind of result.|search only in photos or only in mail|a
Fieldset legend|group label|radio|The question or title above a set of checkboxes or radio buttons.|question above the circles|b
Progress track||loaders|The empty line that a progress bar fills.|pale line that shows how much is still to come|ag
Bar indicator||loaders|The filled part of a progress bar.|colored part that grows|b
Card header|card title|cards|The top of a card with its title.|name on top of the box|c
Card footer||cards|The bottom of a card with its buttons or links.|buttons at the end of the box|c
Month and year controls|month selection, year selection|datepicker|The buttons that move a calendar to another month or year.|arrows next to the month name|bg
Weekday labels|weekdays, week day|datepicker|The row with the short names of the days above a calendar.|m t w t f s on top of the dates|gb
Today's date|today|datepicker|The mark on the present day in a calendar.|circle around the day that it is now|g
Clock dial||timepicker|The round clock on which people pick an hour or a minute.|clock face where I tap the hour|g
Period selector||timepicker|The two buttons for morning and afternoon in a 12-hour clock.|am and pm buttons|g
Page link|breadcrumb item, breadcrumb link|crumbs|One step in a breadcrumb trail.|one word of the path|b
Breadcrumb separator||crumbs|The small sign between two steps of a breadcrumb trail.|slash or arrow between the links|b
Items per page|page size|infinite|The control that sets how many rows one page shows.|show 10 or 50 rows|b
Previous and next buttons|next button, previous button|infinite|The two buttons that go one page back or forward.|arrows at both ends of the page numbers|b
Slide|carousel item|carousel|One picture or card in a carousel.|one of the pictures that move past|wg
Page control|page indicator, pips pager|carousel|The row of dots that shows how many slides there are and which one is in view.|small dots under the pictures|ac
Avatar initials|avatar fallback|avatar|The letters or icon that stand in for a photo that is missing.|circle with my initials|cah
Button label||button|The words on a button.|text inside the button|bma
Leading button||splitbtn|The main half of a split button. It does the usual action.|left part of the double button|g
Trailing button||splitbtn|The half of a split button with the arrow. It opens the other actions.|small arrow part of the double button|g
Snackbar action||modal|The one button in a short message, such as Undo.|undo word in the small message at the bottom|g
Step line|active step line, inactive step line|stepper|The line that joins two steps of a stepper.|line between the numbered circles|b
Add icon||numstep|The plus button that makes a number one higher.|press plus for one more|b
Subtract icon||numstep|The minus button that makes a number one lower.|press minus for one less|b
Chart legend|legend|stackedbar|The key that says which color belongs to which group in a chart.|colored squares with names next to the graph|a
Axis|x-axis, y-axis|linechart|The line with the scale along the edge of a chart.|numbers at the side of the graph; bottom line with the months|am
Grid lines||linechart|Thin lines behind a chart that make its values easier to read.|pale lines across the graph|a
Data point|chart mark|scatter|One dot, bar or part of a line that stands for one value.|single dot on the graph|a
Plot area||linechart|The part of a chart where the data is drawn.|space inside the lines of the graph|a
File selector button||fileupload|The button that opens the files of the device.|browse button next to no file chosen|m
Uploaded file||fileupload|The line that shows a file that people added, with its state.|name of my file with a cross|b
Scroll indicator||toc|The bar that shows which part of a long area is in view.|small bar at the side that moves as I scroll|a
Playback controls|play button, transport controls|mediaplayer|The buttons that play, pause and move a video or a sound.|play and pause under the film|a
Scrubber||mediaplayer|The line of a player that people drag to go to another moment.|drag to a later part of the film; time line of a video|a
Badge label||badge|The number or word inside a badge.|number in the red circle|g
Small badge||badge|A badge with no text: only a dot that says that something is new.|tiny red dot on an icon|g
Switch icon||switch|A small sign on the handle of a switch, such as a tick when it is on.|tick inside the round piece|g
Tooltip content|popover content|tooltip|The words or controls inside a tooltip or a popover.|text in the small box|b
Checkbox label||checkbox|The words next to a checkbox. A press on them also ticks the box.|text beside the tick box|b
Checkbox group||checkbox|A set of checkboxes under one question.|list of boxes to tick|b
Radio button input||radio|The circle that shows if a choice is picked.|circle with a dot in it|b
Radio button label||radio|The words next to a radio button.|text beside the circle|b
Accordion icon||accordion|The small arrow or plus on the header of an accordion.|plus that turns into a minus|b
Progress stop indicator||loaders|The small dot at the end of a progress bar that marks the goal.|dot where the bar will end|g
Card image|card preview|cards|The picture on a card, often at its top.|photo at the top of the box|cb
Time selector||timepicker|The boxes that show the hour and the minute. People press one to change it.|big hour and minute numbers above the clock|g
Range of items||infinite|The text that says which rows are in view and how many there are.|1 to 10 of 200|b
Carousel previous and next|carousel previous, carousel next|carousel|The two buttons that go to the slide before or after.|arrows on both sides of a big picture|h
Avatar image||avatar|The photo inside an avatar.|face in the circle|h
Avatar badge||avatar|A small sign on the edge of an avatar.|dot on the corner of a profile photo|hc
Button icon||button|The small picture before or after the words on a button.|picture on a button next to its text|g
Button container||button|The filled or outlined shape behind the words of a button.|colored area of the button|b
Step label||stepper|The name of one step of a stepper.|word under the numbered circle|b
Step status|status indicator|stepper|The circle that says if a step is done, active or still to come.|tick in the circle of a finished step|b
Numeric value||numstep|The number between the plus and minus buttons.|how many i chose, in the middle|b
Badge container|large badge container|badge|The colored shape behind the number of a badge.|red circle behind the number|g
Sidebar trigger||sidebar|The button that opens and closes a sidebar.|icon that hides the left menu|h
Sidebar group||sidebar|A set of links in a sidebar under one title.|links with a small heading in the side menu|h
Sidebar header||sidebar|The top of a sidebar, often with a name or a logo.|first line of the side menu|h
List title|list header|list|The words above a list that say what it holds.|name of the list|b
List supporting text||list|The second, smaller line of a list item.|grey text under the name in a list|g
Navigation icon||stickynav|The icon at the start of a top bar. It opens the menu or goes back.|first icon at the top left|g
Header name||stickynav|The name of the product or site in the header.|brand name in the top bar|b
Header utilities||stickynav|The icons at the end of a header, such as search and account.|small icons at the top right|b
Command input||cmdk|The field at the top of a command palette.|type a command here|h
Command list||cmdk|The commands that fit what people typed.|results under the command box|h
Command group||cmdk|A set of commands under one title.|headings between the commands|h
Table head|thead|datatable|The rows at the top of a table that hold the column headers.||m
Table body|tbody, row group|datatable|The rows of a table that hold the data.||wm
Table foot|tfoot|tabletotal|The rows at the end of a table, often with totals.|table footer|m
Column group|colgroup|datatable|Two or more columns that belong together.||m
Disclosure summary|summary|accordion|The line that stays in view and opens the rest.||m
Drag handle||dragdrop|The mark that people hold to move an item.|grip; six dots at the start of a line|g
`;
/* Other names for our cards, for search only ("Also called" on the card is AKA in 14-search-filter.js) */
const CARD_NAMES = `
crumbs|breadcrumb, breadcrumb navigation, breadcrumb bar
carousel|slide show, image rotator, flip view, card carousel
modal|modal dialog, modal window, dialog box, pop-up window, popup, pop-up notification, dialog, toast
rangeslider|slider, track bar, multi-thumb slider, range input
numstep|stepper, number box, spin control, numeric updown, spinner, number input, spin button
stepper|step indicator, progress tracker, steps, wizard
tabs|segmented control, tab, tab view, pivot, selector bar, segmented button, content switcher
tooltip|popover, flyout, tooltip, toggletip, plain tooltip, rich tooltip
sidebar|navigation, side navigation, navigation view, sidenav, nav, navigation drawer, drawer, UI shell left panel
tabbar|navigation bar
stickynav|navigation bar, main navigation, site navigation, service navigation, top navigation, navigation menu, navigation, nav
taginput|token field, tag picker
ratings|rating control, rating indicator, rating field, star rating, ratings and reviews, rating, rating display
loaders|progress indicator, progress, progress bar, loading indicator, throbber, loading spinner, loader, spinner, loading, inline loading, circular progress indicator, linear progress indicator, activity indicator, indeterminate progress
wheelpick|picker, scroll field
dropdown|dropdown, button menu, menu button, pull-down button, drop-down menu, menu flyout, dropdown menu, menu, menu buttons
bubblemenu|floating toolbar, command bar flyout
fab|FAB, floating action button, extended FAB, FAB menu, extended floating action button, floating action button menu
autocomplete|combo box, auto-suggest box, autosuggest, typeahead, search suggest drop-down list, data list, datalist
password|password box, password input
validation|validation, form validation
errsummary|error summary
fatfooter|footer, page footer, site footer, website footer, contentinfo
hero|hero, hero banner
toc|in-page navigation, on this page, contents list, table of contents
cards|card, tile
infinite|pagination, infinite scrolling
pulltorefresh|pull-to-refresh
swipe|gestures, swipe
listdetail|list-detail layout, list/details
notifications|notification
timeline|timeline
backtotop|back to top
facets|filter, search filter, faceted search
datatable|sortable table, data table
dock|dock
cmdk|command palette, command, command menu
chat|online chat
hamburger|hamburger button
mega|mega menu
dragdrop|drag and drop
navrail|navigation rail
splitbtn|split button
disclosure|progressive disclosure
caret|insertion point
dashboard|dashboard
kanban|kanban
settings|settings
persona|user persona
responsive|responsive web design
darkui|dark mode
darkpat|dark pattern
splitter|resizable, resizable panels, resizable handle
auth|input OTP, one-time password
aicontext|attachment, attachments
empty|empty, empty state
select|native select, dropdown
treeview|tree
badge|counter badge, large badge
gallery|image list
focus|focus state, focused, focus visible
tagchip|assist chip, input chip, suggestion chip, interaction tag, dismissible tag
button|filled button, outlined button, text button, tonal button, elevated button, secondary button, ghost button, common button
textinput|input, text entry field
list|ordered list, unordered list, bulleted list, numbered list, contained list, ol, ul, hr, thematic break
errors|error state
datepicker|docked date picker, modal date picker
bottomsheet|standard bottom sheet
aisteps|trace
citations|citation, citations
skeleton|skeleton
image|img
mediaplayer|audio
timepicker|time input
`;
/* One name that the public lists use for more than one thing. The things after the name (a card id or a name of the list) join the ones that have this name already */
const MANY_NAMES = `
banner|Header
legend|Fieldset legend
drawer|bottomsheet
toggle|Toggle button
progress indicator|stepper
notification|inlinestatus, modal
calendar|datepicker
grid|CSS grid
floating toolbar|toolbar
error state|Invalid state
drag handle|Sheet handle
persona|persona
time|timepicker
search|Search region
row group|Table head, Table foot
track|Slider track, Switch track, Progress track, Text track
handle|Slider handle, Switch handle, Sheet handle, Drag handle
`;
