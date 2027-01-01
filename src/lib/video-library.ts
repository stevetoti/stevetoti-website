export interface VideoEpisode { slug: string; channel: string; title: string; duration: string; youtubeId: string | null; summary: string; image: string; guide: string; tools: string[]; chapters: string[][]; steps: string[][]; note: string; guideVersion?: string; }
export const episodes: VideoEpisode[] = [
{
  "slug": "build-about-and-contact-pages-in-elementor",
  "channel": "Steve Toti",
  "title": "Build About & Contact Pages in Elementor (Step-by-Step WordPress Tutorial)",
  "duration": "10:53",
  "youtubeId": "nw3M_0fIcXc",
  "summary": "Build an About page in Elementor, fix it for phones, save it as your own template and reuse it for Contact, then link every page and test the whole visitor journey.",
  "image": "/images/videos/build-about-and-contact-pages-in-elementor.jpg",
  "guide": "/downloads/videos/build-about-and-contact-pages-in-elementor.pdf",
  "guideVersion": "19 October 2026",
  "tools": [
    "wordpress",
    "elementor"
  ],
  "chapters": [
    [
      "00:00",
      "Build beyond the homepage"
    ],
    [
      "00:28",
      "Give every page a job"
    ],
    [
      "01:01",
      "Choose your page layout"
    ],
    [
      "01:32",
      "Connect the page links"
    ],
    [
      "02:07",
      "Build the About introduction"
    ],
    [
      "02:41",
      "Write useful About copy"
    ],
    [
      "03:12",
      "Style the section deliberately"
    ],
    [
      "03:45",
      "Give the button a real destination"
    ],
    [
      "04:15",
      "Explain the working process"
    ],
    [
      "04:50",
      "Fix the phone layout"
    ],
    [
      "05:28",
      "Save your own Site Template"
    ],
    [
      "05:59",
      "Reuse and edit for Contact"
    ],
    [
      "06:32",
      "Make the Contact page honest"
    ],
    [
      "07:06",
      "Connect the homepage"
    ],
    [
      "07:39",
      "Test the visitor journey"
    ],
    [
      "08:12",
      "Review every page completely"
    ],
    [
      "08:46",
      "Complete website preview - all three pages"
    ],
    [
      "09:33",
      "Complete real launch checks"
    ],
    [
      "10:07",
      "Practise and join our community"
    ]
  ],
  "steps": [
    [
      "Give every page one job",
      "Write down what Home, About and Contact are each for, and the one next step a visitor should take from each page."
    ],
    [
      "Choose the layout and add the links",
      "Open the About draft in Elementor. The lesson uses Elementor Canvas, which has no header, so it adds its own Home, About and Contact links. Keep your site's header if it already has a working one."
    ],
    [
      "Build the introduction",
      "Add a single-column Flexbox, one H1 heading and a short paragraph that says who the page is for. Use only facts you can support."
    ],
    [
      "Give the button a real destination",
      "Label the button with the next step and link it to the Contact page. The lesson keeps it to a maximum width of 280px."
    ],
    [
      "Fix the phone layout",
      "Switch to the mobile view, reduce the heading to 32px and the padding to 24px, then go back to desktop and confirm the larger sizes are still there."
    ],
    [
      "Save your own template and reuse it",
      "Save the page as a Site Template and insert it into the Contact draft. Remove the leftover original container, then replace every heading, paragraph, button and link."
    ],
    [
      "Make the Contact page honest",
      "Say what to include in a first enquiry and what to leave out. For a real business, add a contact method and test that a message arrives."
    ],
    [
      "Connect and test every page",
      "Add the links to the homepage, then click Home, About, Contact and back again. Read each page from top to bottom."
    ]
  ],
  "note": "Clear Desk Support is a fictional training business on our own demo website. The build is genuine screen footage of WordPress and Elementor. No inbox or enquiry form is set up or tested in this lesson. The phone layout is checked in the editor preview, so test on real phones before a real launch. The next lesson replaces the simple text links with navigation buttons. Toti is an AI presenter using Steve's approved likeness and voice."
},
{
  "slug": "digiassist-enquiry-journey",
  "channel": "BuildProfitAI",
  "title": "Build a Service-Business Enquiry Journey with Digi Assist AI (Step by Step)",
  "duration": "11:23",
  "youtubeId": "aNZuaFVyNGo",
  "summary": "Give a website one clear way to get in touch. Point the header button and a service page button at one real Contact page in Digi Assist AI, tell visitors what to send, and test the route on a desktop and on a phone.",
  "image": "/images/videos/digiassist-enquiry-journey.jpg",
  "guide": "/downloads/videos/digiassist-enquiry-journey.pdf",
  "guideVersion": "31 December 2026",
  "tools": [
    "digiassistai"
  ],
  "chapters": [
    [
      "00:00",
      "One clear enquiry journey"
    ],
    [
      "00:36",
      "Edit the site you already have"
    ],
    [
      "01:08",
      "Walk the existing journey"
    ],
    [
      "01:44",
      "Decide the action and the information"
    ],
    [
      "02:17",
      "Note your starting activity"
    ],
    [
      "02:50",
      "Put the action in the header"
    ],
    [
      "03:26",
      "Fix the service page button"
    ],
    [
      "04:02",
      "Tell visitors what to send"
    ],
    [
      "04:40",
      "Name the form for the visitor"
    ],
    [
      "05:19",
      "Check the phone preview"
    ],
    [
      "05:46",
      "Test the new route"
    ],
    [
      "06:22",
      "Test on a phone, logged out"
    ],
    [
      "06:55",
      "Say what was not tested"
    ],
    [
      "07:30",
      "Review every page completely"
    ],
    [
      "08:01",
      "Complete website preview - desktop and phone"
    ],
    [
      "10:01",
      "Complete real launch checks"
    ],
    [
      "10:31",
      "Practise and join our community"
    ]
  ],
  "steps": [
    [
      "Walk the journey you already have",
      "Press every button a visitor can press and write down where it really leads. In the lesson, a Contact us button pointed to a section of the homepage."
    ],
    [
      "Decide one action",
      "Choose the single thing a ready visitor should do. Ask only for what you need to reply: name, reply email, the service and a short description."
    ],
    [
      "Change the header button",
      "In Header and logo, set the label and link it to your real Contact page. In the lesson the change saved by itself and appeared on every page."
    ],
    [
      "Fix the service page button",
      "Point it at the same Contact page and use the same words, so every route leads to one place."
    ],
    [
      "Tell visitors what to send",
      "Rewrite the Contact page guidance and the form heading. Ask visitors to leave out passwords, payment details and private files."
    ],
    [
      "Test the route on desktop and phone",
      "Start from the homepage and from the service page while logged out. On a phone the header button is inside the menu."
    ],
    [
      "Try the form empty",
      "Press Send with nothing filled in. In the lesson the form did not send and the cursor moved to the required name field."
    ],
    [
      "Prove delivery before you rely on it",
      "Send one clearly labelled test, find it in the activity view and confirm the email. This was not done in the lesson."
    ]
  ],
  "note": "Clear Desk Support is a fictional training business. The website work is genuine screen footage of Digi Assist AI, one of our own products; no new website was generated for this lesson. The form was not submitted, so where an enquiry is stored and whether an email is sent were not tested. No income or customer results are promised. Toti is an AI presenter using Steve's approved likeness and voice."
},
{
  "slug": "make-your-website-work-on-a-phone",
  "channel": "Steve Toti",
  "title": "Make Your WordPress Website Work on a Phone (Elementor Mobile Navigation Tutorial)",
  "duration": "11:28",
  "youtubeId": "_GJLCruD5SU",
  "summary": "Check a website at phone size, rebuild its header as real navigation buttons in free Elementor, make a change that only phones get, and test every page as a logged-out visitor.",
  "image": "/images/videos/make-your-website-work-on-a-phone.jpg",
  "guide": "/downloads/videos/make-your-website-work-on-a-phone.pdf",
  "guideVersion": "31 December 2026",
  "tools": [
    "wordpress",
    "elementor"
  ],
  "chapters": [
    [
      "00:00",
      "Make the next tap obvious"
    ],
    [
      "00:34",
      "Keep what already works"
    ],
    [
      "01:05",
      "Audit the phone view first"
    ],
    [
      "01:45",
      "Desktop, Tablet and Mobile"
    ],
    [
      "02:15",
      "Back up before you change"
    ],
    [
      "02:43",
      "Rebuild the header from real elements"
    ],
    [
      "03:24",
      "Style one button for a thumb"
    ],
    [
      "04:00",
      "Duplicate, relabel and relink"
    ],
    [
      "04:38",
      "Space the buttons"
    ],
    [
      "05:13",
      "Make a phone-only change"
    ],
    [
      "05:49",
      "Fix the contrast"
    ],
    [
      "06:25",
      "Review the rest of the page"
    ],
    [
      "06:57",
      "Publish and reuse the header"
    ],
    [
      "07:37",
      "Test as a logged-out visitor"
    ],
    [
      "08:13",
      "Review every page completely"
    ],
    [
      "08:42",
      "Complete website preview - phone and desktop"
    ],
    [
      "10:10",
      "Complete real launch checks"
    ],
    [
      "10:40",
      "Practise and join our community"
    ]
  ],
  "steps": [
    [
      "Audit the phone view first",
      "Scroll the page at phone size from top to bottom and write down what you actually see before changing any setting."
    ],
    [
      "Save a backup you can see",
      "Save the page as a template with a clear name and date, then confirm it is listed in the site template library."
    ],
    [
      "Rebuild the header from real elements",
      "Add a Flexbox beside the old text block and place a button inside it with a real link and enough padding for a thumb. In the lesson the button measured 48px tall."
    ],
    [
      "Duplicate, relabel and relink",
      "Copy the button for each page and change both the label and the link. A copied button with the old link looks finished and is not."
    ],
    [
      "Make a phone-only change",
      "Switch to the phone view and set each button's Flex Size to Grow. Then go back to desktop and confirm nothing changed there."
    ],
    [
      "Fix the contrast",
      "The first version had dark text on a dark green button. Change the text to white and check it is easy to read."
    ],
    [
      "Reuse the header on the other pages",
      "Publish, copy the header container and paste it onto a container on the next page. In the lesson, pasting onto the old text block did nothing."
    ],
    [
      "Test as a logged-out visitor",
      "At phone width, tap Home, About and Contact. Check that each page opens, no page scrolls sideways and each button is easy to tap."
    ]
  ],
  "note": "Clear Desk Support is a fictional training business on our own demo website. The build is genuine screen footage of WordPress and the free Elementor editor. This lesson covers navigation and phone layout only. No inbox or enquiry form is set up or tested, and testing on real phones is left for you to do before a real launch. Toti is an AI presenter using Steve's approved likeness and voice."
},
{
  "slug": "build-wordpress-website-with-claude",
  "channel": "Steve Toti",
  "title": "Build a WordPress Website with Claude in 2027 (Full Beginner Guide)",
  "duration": "35:09",
  "youtubeId": "YcSp4d8Q6pY",
  "summary": "Describe a small-business website in plain English and watch Claude Code build it in WordPress with free Elementor. See every place Claude got it wrong, the fixes, an honest launch list and four ways to earn from the skill.",
  "image": "/images/videos/build-wordpress-website-with-claude.jpg",
  "guide": "/downloads/videos/build-wordpress-website-with-claude.pdf",
  "guideVersion": "26 December 2026",
  "tools": [
    "hostinger",
    "wordpress",
    "elementor",
    "claude-code"
  ],
  "chapters": [
    [
      "00:00",
      "Describe it. Watch it get built."
    ],
    [
      "00:36",
      "What we will build: Harbour Lane Bookkeeping"
    ],
    [
      "01:45",
      "What you need, and what Claude Code is"
    ],
    [
      "03:11",
      "Hosting: the 48-month plan and coupon DISCOUNT7"
    ],
    [
      "05:00",
      "Fresh start: reset the demo site with WP Reset"
    ],
    [
      "05:59",
      "First settings, theme and Elementor"
    ],
    [
      "07:01",
      "Connect Claude Code to Elementor safely"
    ],
    [
      "08:56",
      "Upload images and test the connection"
    ],
    [
      "10:03",
      "The brief, and a six-part brief you can reuse"
    ],
    [
      "11:54",
      "Watch Claude build the Home page"
    ],
    [
      "12:35",
      "Check it as a visitor, then fix it"
    ],
    [
      "13:45",
      "Three more pages in one prompt"
    ],
    [
      "14:49",
      "Menu and footer: what Claude cannot do"
    ],
    [
      "15:26",
      "By hand: front page and menu"
    ],
    [
      "16:43",
      "Claude's advice was wrong: the real fix"
    ],
    [
      "17:33",
      "What went wrong, and what to do"
    ],
    [
      "18:32",
      "Phone check"
    ],
    [
      "19:34",
      "Page titles and descriptions"
    ],
    [
      "20:08",
      "Launch check: tested, and not tested"
    ],
    [
      "20:51",
      "Closing loose ends: buttons, phone menu, email"
    ],
    [
      "23:24",
      "The fix prompt in four lines"
    ],
    [
      "23:59",
      "Install an SEO plugin by hand"
    ],
    [
      "25:06",
      "What it cost and how long it took"
    ],
    [
      "26:08",
      "Five beginner mistakes and common questions"
    ],
    [
      "27:17",
      "Four ways to earn from this skill"
    ],
    [
      "30:15",
      "Pricing, content, care plans and handover"
    ],
    [
      "32:33",
      "What to add next, and other kinds of business"
    ],
    [
      "33:49",
      "Your practice this week"
    ],
    [
      "34:17",
      "Join the free Build Profit AI community"
    ],
    [
      "34:31",
      "Where to start, and what comes next"
    ]
  ],
  "steps": [
    [
      "Get hosting and a domain",
      "Follow the checkout up to the payment step with the coupon applied. The hosting link on our tools page is an affiliate link; nothing was bought in the lesson."
    ],
    [
      "Start from a clean WordPress site",
      "Reset a demo site with WP Reset (never a live site), choose Post name permalinks, and install the Hello Elementor theme and the free Elementor plugin."
    ],
    [
      "Connect Claude Code to Elementor",
      "Switch on Elementor's AI doorway and connect Claude Code. Treat the connection key like a password; it is hidden in the lesson on purpose."
    ],
    [
      "Write a six-part brief",
      "Tell Claude who the business is, who the visitors are, the tone, the colours, the sections in order and the rules. The workbook has the brief to copy."
    ],
    [
      "Let Claude build, then check as a visitor",
      "Watch Claude build Home, Services, About and Contact for the fictional Harbour Lane Bookkeeping. Judge the page you see, not the message Claude sends."
    ],
    [
      "Do by hand what Claude cannot",
      "Set the front page, build the menu and fix the link colour yourself. The lesson shows a piece of Claude's advice that was wrong and the simple fix that worked."
    ],
    [
      "Check on a phone-sized screen and fix",
      "Find a real fault on the small screen and correct it with the four-line fix prompt: what I see, what I want, what must not change, tell me what you changed."
    ],
    [
      "Keep an honest launch list",
      "Write down what was tested and what was not. In this lesson the page titles were not pasted in, and there was no real phone test, speed test or contact form."
    ],
    [
      "Earn from the skill",
      "Four routes: websites for local businesses, monthly care plans, work for agencies and affiliate income, with pricing, scope and a handover the client can trust. No income is promised."
    ]
  ],
  "note": "Harbour Lane Bookkeeping is a fictional business built on our own demo website. The build is genuine screen footage of Claude Code working through Elementor. The checkout is a demonstration; nothing was bought. The hosting link is an affiliate link. Not done in the lesson: page titles and descriptions pasted in, a test on a real phone or tablet, a speed test and a contact form. No income is promised. Toti is an AI presenter using Steve's approved likeness and voice."
},
{
  "slug": "digiassist-online-store",
  "title": "Build an Online Store with Digi Assist AI: Products, Design and Basket Checks",
  "channel": "BuildProfitAI",
  "summary": "Build a three-product training store step by step: product setup, prices and units, hero design, FAQ, mobile preview and basket arithmetic. See every finished page in a full top-to-bottom tour.",
  "duration": "13:43",
  "youtubeId": "ErMnUna9T1E",
  "image": "/images/videos/digiassist-online-store.jpg",
  "guide": "/downloads/videos/digiassist-online-store.pdf",
  "steps": [
    [
      "Plan a coherent catalogue",
      "Define the customer, three related products and exactly what each price buys. Clear Desk Essentials is a fictional training example."
    ],
    [
      "Create categories and product records",
      "Save the store identity and category, then set clear names, descriptions, GHS prices, units, SKUs and sample stock."
    ],
    [
      "Use accurate product artwork",
      "Upload labelled demonstration artwork and explain what is included. The cable clips price buys a set of three; the pen holder excludes pens."
    ],
    [
      "Design the storefront",
      "Build a readable hero banner with a clear button, then add useful FAQ answers and footer details. Inspect the builder mobile preview."
    ],
    [
      "Preview every page",
      "Follow the complete header-to-footer tour of Home, Shop, the category and all three product pages."
    ],
    [
      "Test before taking orders",
      "Check basket arithmetic and the opening checkout form. No payment or customer order was submitted; payment processing, messages, stock deduction and delivery remain untested. The demo products were returned to Draft and payment methods switched off after capture."
    ]
  ],
  "tools": [
    "digiassistai"
  ],
  "guideVersion": "16 October 2026",
  "chapters": [
    [
      "0:00",
      "Build a real three-product store"
    ],
    [
      "0:49",
      "Plan a coherent catalogue"
    ],
    [
      "1:34",
      "Save the store identity"
    ],
    [
      "2:18",
      "Create the category and first item"
    ],
    [
      "3:04",
      "Set price, unit and stock"
    ],
    [
      "3:51",
      "Upload an accurate product image"
    ],
    [
      "4:35",
      "Add the holder and clips"
    ],
    [
      "5:16",
      "Draft, active and published"
    ],
    [
      "5:55",
      "Design the hero banner"
    ],
    [
      "6:46",
      "Add useful FAQ and footer text"
    ],
    [
      "7:29",
      "Understand the publish prerequisite"
    ],
    [
      "8:11",
      "Inspect the builder mobile preview"
    ],
    [
      "8:52",
      "Follow the visitor route"
    ],
    [
      "9:34",
      "Verify the basket arithmetic"
    ],
    [
      "10:18",
      "See the complete finished pages"
    ],
    [
      "10:49",
      "Complete top-to-bottom store tour"
    ],
    [
      "12:13",
      "Record what passed and remains untested"
    ],
    [
      "12:55",
      "Join our free worldwide community"
    ]
  ],
  "note": "Fictional training shop with example prices, stock and artwork. No order or payment was submitted. Payment processing, confirmations, stock deduction and delivery remain untested. Products were returned to Draft and payment methods switched off after recording. Full-page tours animate actual browser captures and are labelled."
},
{
  "slug": "claude-website-copy",
  "channel": "Steve Toti",
  "title": "Write Website Copy with Claude: Real Draft and Human Corrections",
  "duration": "12:23",
  "youtubeId": "FhhOj_XZpHs",
  "summary": "Follow a real Claude homepage-copy workshop: prepare business facts, review the first draft, catch unsupported promises and improve the hero, services and enquiry button.",
  "image": "/images/videos/claude-website-copy.jpg",
  "guide": "/downloads/videos/claude-website-copy.pdf",
  "guideVersion": "16 October 2026",
  "tools": [
    "claude"
  ],
  "chapters": [
    [
      "0:00",
      "A promise you never approved"
    ],
    [
      "1:14",
      "Start with the weak draft"
    ],
    [
      "1:54",
      "Write the fact sheet"
    ],
    [
      "3:12",
      "Show the exact prompt"
    ],
    [
      "4:28",
      "Read the actual critique"
    ],
    [
      "5:05",
      "Catch the hidden promise"
    ],
    [
      "5:43",
      "Give a targeted correction"
    ],
    [
      "6:21",
      "Review the corrected hero"
    ],
    [
      "8:14",
      "Map the copy to page blocks"
    ],
    [
      "8:51",
      "Give the button a destination"
    ],
    [
      "10:00",
      "Copy approval is not a form test"
    ],
    [
      "10:36",
      "Try the process on one page"
    ],
    [
      "11:12",
      "Use your companion workbook"
    ],
    [
      "11:41",
      "Join our free worldwide community"
    ]
  ],
  "steps": [
    [
      "Prepare your fact sheet",
      "Define the audience, offer, services and facts you can support. Clear Desk Support is a fictional training example."
    ],
    [
      "Write a specific prompt",
      "Give Claude the business facts, page structure and boundaries. Ask for useful copy without invented promises."
    ],
    [
      "Review the actual draft",
      "Check each claim against the fact sheet. The lesson catches unsupported wording in the real first response."
    ],
    [
      "Give a targeted correction",
      "Explain exactly what is wrong and review the corrected hero before accepting it."
    ],
    [
      "Map copy to page blocks",
      "Prepare the headline, service sections and a button with a clear destination."
    ],
    [
      "Test separately before launch",
      "Copy approval does not verify website functionality or enquiry delivery. Use the six-page workbook to complete your review."
    ]
  ],
  "note": "Clear Desk Support is fictional. This is a real copy-drafting and review lesson, not a new website build. Actual browser captures are enlarged for teaching. Website functionality and form delivery need separate testing."
},
{
  "slug": "digiassist-website-build",
  "channel": "BuildProfitAI",
  "title": "Build a Website with Digi Assist AI: Plan, Edit and Publish",
  "duration": "16:58",
  "youtubeId": "yzfvQ8m4ZJk",
  "summary": "Plan, build, edit and publish Clear Desk Support with Digi Assist AI. Follow the real editor, improve images and buttons, test the visitor journey and see all ten pages in a complete scrolling preview.",
  "image": "/images/videos/digiassist-website-build.jpg",
  "guide": "/downloads/videos/digiassist-website-build.pdf",
  "guideVersion": "15 October 2026",
  "tools": [
    "digiassistai"
  ],
  "chapters": [
    [
      "00:00",
      "Build a website you understand"
    ],
    [
      "00:43",
      "Prepare the business brief"
    ],
    [
      "01:26",
      "Open the real planner"
    ],
    [
      "02:17",
      "Confirm the exact page plan"
    ],
    [
      "03:14",
      "Generate once and review"
    ],
    [
      "03:51",
      "Understand the real editor"
    ],
    [
      "04:42",
      "Improve the hero copy"
    ],
    [
      "05:24",
      "Image contrast and phone preview"
    ],
    [
      "06:04",
      "Give each button a real destination"
    ],
    [
      "06:53",
      "Build a clear four-link menu"
    ],
    [
      "07:43",
      "Review About and footer facts"
    ],
    [
      "08:36",
      "Replace empty FAQs"
    ],
    [
      "09:28",
      "Publish and test the journey"
    ],
    [
      "10:16",
      "Contact form: what we verified"
    ],
    [
      "11:09",
      "Complete website preview \u2014 all ten pages"
    ],
    [
      "15:26",
      "Practice and launch checklist"
    ],
    [
      "16:13",
      "Join our free worldwide community"
    ]
  ],
  "steps": [
    [
      "Prepare the business brief",
      "Define one offer, audience, purpose and page plan. Use a clearly fictional example without customer data."
    ],
    [
      "Generate and inspect the real draft",
      "Check your live allowance, confirm the plan, generate once and inspect the actual pages. This run created ten pages including linked service details."
    ],
    [
      "Improve the homepage design",
      "Edit the hero copy, use readable text over imagery, review the phone layout and point buttons to real page destinations."
    ],
    [
      "Connect the visitor journey",
      "Simplify navigation, correct homepage footer facts and links, fill useful FAQ answers, publish and test Home \u2192 Services \u2192 Contact."
    ],
    [
      "Preview every created page",
      "Watch the full-screen header-to-footer tour of all ten published pages, including the extra service details. Pause to inspect layout and content."
    ],
    [
      "Complete the launch checks",
      "Review every generated claim and supporting-page link. The lesson checks form presentation, but does not verify enquiry email delivery. Follow the seven-page workbook before trading."
    ]
  ],
  "note": "Clear Desk Support is fictional. The complete tour uses labelled full-page captures of the actual published demo. Main navigation and visitor route were checked; supporting-page claims, all links and enquiry email delivery still need launch review. No customer or earnings results are claimed."
},
{
  "slug": "elementor-homepage-build",
  "channel": "Steve Toti",
  "title": "Build a Professional Elementor Homepage",
  "duration": "17:59",
  "youtubeId": "YQi-bVKshTA",
  "summary": "Build and publish a real homepage, then add a hero image, readable text, a call-to-action button and an embedded YouTube lesson. Follow the actual Elementor editor actions, mobile checks and live result.",
  "image": "/images/videos/elementor-homepage-build.jpg",
  "guide": "/downloads/videos/elementor-homepage-build.pdf",
  "guideVersion": "14 October 2026",
  "tools": [
    "wordpress",
    "elementor"
  ],
  "chapters": [
    [
      "00:00",
      "Build and publish an Elementor homepage"
    ],
    [
      "00:27",
      "Start With A Clear Offer"
    ],
    [
      "00:58",
      "Find The Official Elementor Plugin"
    ],
    [
      "01:36",
      "Create A Page And Choose Canvas"
    ],
    [
      "02:12",
      "Build The Hero Container"
    ],
    [
      "02:49",
      "Choose A Simple Colour Palette"
    ],
    [
      "03:17",
      "Add The Main Heading"
    ],
    [
      "03:54",
      "Explain The Offer"
    ],
    [
      "04:27",
      "Create The Services Button"
    ],
    [
      "05:03",
      "Build And Link The Services Section"
    ],
    [
      "05:38",
      "Explain Each Service"
    ],
    [
      "06:16",
      "Give Visitors A Useful Next Step"
    ],
    [
      "06:52",
      "Adjust The Mobile Layout"
    ],
    [
      "07:30",
      "Improve Spacing Between Elements"
    ],
    [
      "08:07",
      "Learn From A Design Reference"
    ],
    [
      "08:48",
      "Upload The Hero Image"
    ],
    [
      "09:29",
      "Prepare Useful Web Images"
    ],
    [
      "10:09",
      "Fit The Background"
    ],
    [
      "10:46",
      "Add A Readable Overlay"
    ],
    [
      "11:25",
      "Give The Hero Room"
    ],
    [
      "12:01",
      "Style The Editable Headline"
    ],
    [
      "12:39",
      "Make The Paragraph Readable"
    ],
    [
      "13:17",
      "Style And Test The Button"
    ],
    [
      "13:56",
      "Add The Youtube Section"
    ],
    [
      "14:38",
      "Configure The Player"
    ],
    [
      "15:15",
      "Check Mobile And Publish"
    ],
    [
      "15:59",
      "Publish and set the homepage"
    ],
    [
      "16:37",
      "Test the upgraded live result"
    ],
    [
      "17:11",
      "Join our free worldwide community"
    ]
  ],
  "steps": [
    [
      "Prepare and create the page",
      "Prepare a clear fictional business offer and create a real Elementor Canvas page."
    ],
    [
      "Build editable sections",
      "Build the hero, services and next-step sections with editable containers, headings, paragraphs and buttons."
    ],
    [
      "Add the hero image and overlay",
      "Upload an authorised hero image and configure Cover, No repeat, Center center and a readable navy overlay."
    ],
    [
      "Style and test the action",
      "Style the headline, supporting text and gold services button; test its section link."
    ],
    [
      "Embed the YouTube lesson",
      "Add an H2 and Atomic YouTube widget with the public video URL; review autoplay, controls, lazy loading and privacy settings."
    ],
    [
      "Check mobile, publish and test",
      "Adjust mobile typography and spacing, publish the homepage and test links and video playback as a visitor."
    ]
  ],
  "note": "Clear Desk Support is a fictional training business. Elementor4.2.4 was already installed; this lesson shows plugin discovery and the real build with its free Atomic elements. Pacific Wave Digital is the visual reference. The hero is illustrative, not a photograph of a real Clear Desk team. The seven-page workbook matches the approved17:59edit."
},
{
  "slug": "check-ai-video-before-publishing",
  "guideVersion": "9 October 2026",
  "channel": "Steve Toti",
  "title": "Check Your AI Video Before You Publish: A Real Before-and-After",
  "duration": "2:34",
  "youtubeId": "XI-E1ADYSSM",
  "summary": "Follow a real website-pronunciation correction, then check spoken words, captions, visuals and links before publishing your own video.",
  "image": "/images/videos/steve-video-review.jpg",
  "guide": "/downloads/videos/steve-video-review-checklist.pdf",
  "tools": [
    "jogg-ai"
  ],
  "chapters": [
    [
      "0:00",
      "Why a successful export can still be wrong"
    ],
    [
      "0:25",
      "Check the spoken words"
    ],
    [
      "0:43",
      "Original versus corrected audio"
    ],
    [
      "0:51",
      "Write explicit spoken separators"
    ],
    [
      "1:01",
      "Match captions to the final audio"
    ],
    [
      "1:17",
      "Choose a useful visual cutaway"
    ],
    [
      "1:35",
      "Follow the actual link"
    ],
    [
      "1:51",
      "Technical checks and audience checks"
    ],
    [
      "2:07",
      "Four checks before publication"
    ],
    [
      "2:15",
      "Tools and lessons"
    ]
  ],
  "steps": [
    [
      "Listen to the spoken words",
      "Check names, numbers and web addresses at normal speed. Write narration as you want it pronounced, for example Steve Toti dot com slash tools. Keep normal URL formatting on screen."
    ],
    [
      "Compare captions with the final audio",
      "Check the actual rendered captions, not just the script. When changing a spoken sentence, update its text and timing too."
    ],
    [
      "Use a relevant visual during repairs",
      "If replacement audio no longer matches mouth movements, show a useful real screenshot or demonstration while the corrected line plays. Label before-and-after comparisons clearly."
    ],
    [
      "Follow the real link",
      "Open the destination and check that it offers what the video promises. Review written instructions, guide access and any name, email or consent requirements on a phone."
    ],
    [
      "Review the whole master",
      "A successful export does not prove that the lesson is clear. Watch and listen to the complete edit, especially the opening, repairs and ending. Ask someone to explain the next step back to you."
    ]
  ],
  "note": "The BEFORE excerpt intentionally preserves the rejected pronunciation error; the AFTER excerpt contains the corrected spoken address. Supporting visuals are real website captures edited as illustrations. JoggAI was used for the authorised Toti studio performance."
},
{
  "slug": "give-every-video-a-useful-next-step",
  "guideVersion": "8 October 2026",
  "channel": "BuildProfitAI",
  "title": "Give Every Video a Useful Next Step",
  "duration": "2:34",
  "youtubeId": "fAVtILzwsgk",
  "summary": "Build a useful resource page around your video with clear written steps, chapters, a downloadable checklist and links to the tools viewers need.",
  "image": "/images/videos/bpai-resource-checklist.jpg",
  "guide": "/downloads/videos/bpai-resource-checklist.pdf",
  "tools": [
    "jogg-ai"
  ],
  "chapters": [
    [
      "0:00",
      "Give every video a useful next step"
    ],
    [
      "0:27",
      "Choose a clear lesson outcome"
    ],
    [
      "0:41",
      "Video and a direct YouTube link"
    ],
    [
      "0:58",
      "Written steps people can revisit"
    ],
    [
      "1:18",
      "Chapters and guide signup"
    ],
    [
      "1:47",
      "Tools and clear disclosures"
    ],
    [
      "2:00",
      "A relevant next step"
    ],
    [
      "2:12",
      "Resources and recap"
    ]
  ],
  "steps": [
    [
      "Choose one useful outcome",
      "Describe what viewers should be able to do after watching. Use a clear title and a short summary that match the lesson."
    ],
    [
      "Add the video and a direct viewing link",
      "Use the published YouTube video on the lesson page. Include a direct Watch on YouTube link so viewers can open it outside the embedded player."
    ],
    [
      "Write steps people can follow",
      "Turn the lesson into concise instructions. Include the details a viewer needs to repeat the process without replaying every moment."
    ],
    [
      "Add chapters and a practical guide",
      "Match chapter timestamps to the final edit. Offer a downloadable checklist with clear name, email and newsletter-consent requirements before signup."
    ],
    [
      "Link the tools and disclose commissions",
      "Direct viewers to the tools directory. Keep links current and clearly explain when a purchase may earn a commission."
    ],
    [
      "Review the next step",
      "Check the page, video links, instructions and guide on a phone. Offer a relevant next step, such as training, without promising results."
    ]
  ],
  "note": "The lesson shows genuine website captures edited with crops and pans. JoggAI was used for the authorised Toti presenter. It is a resource-page walkthrough, not a demonstration of a completed newsletter submission."
},
  {
    "slug": "customer-questions-faq-video",
    "channel": "BuildProfitAI",
    "title": "Turn Customer Questions Into a Useful FAQ Video",
    "duration": "3:20",
    "youtubeId": "yOcOc80GFo4",
    "summary": "Choose three real customer questions, confirm the answers and turn them into a short video your customers can use.",
    "image": "/images/videos/bpai-faq.jpg",
    "guide": "/downloads/videos/bpai-faq-guide.pdf",
    "tools": [
      "jogg-ai"
    ],
    "chapters": [
      [
        "0:00",
        "What you will learn"
      ],
      [
        "0:25",
        "Choose customer questions"
      ],
      [
        "0:45",
        "Confirm the facts"
      ],
      [
        "1:03",
        "Give AI clear instructions"
      ],
      [
        "1:27",
        "Review a sample answer"
      ],
      [
        "1:50",
        "Check every claim"
      ],
      [
        "2:16",
        "Make the visuals clear"
      ],
      [
        "2:37",
        "Your next step"
      ]
    ],
    "steps": [
      [
        "Choose three useful questions",
        "Review your enquiries and pick questions that help a customer decide what to do next. Remove names, contact details and private information."
      ],
      [
        "Confirm the answer sheet",
        "Write one approved answer for each question. Ask the person responsible for your services, pricing or delivery to confirm it. Mark unknown details for review."
      ],
      [
        "Draft within clear boundaries",
        "Give your writing assistant only the approved answers. Request a forty-five-second draft in plain language. Explicitly forbid invented prices, timelines, guarantees or services."
      ],
      [
        "Check every sentence",
        "Compare the draft with the approved answer sheet. Read it aloud, remove jargon and make the next action clear."
      ],
      [
        "Build and review the video",
        "Show one question at a time, use relevant illustrations and legible captions, then check the result on a phone with and without sound."
      ],
      [
        "Keep the answer current",
        "Use the correct contact method and update the video when your policies change. Track observed viewing and enquiry results without promising a particular outcome."
      ]
    ],
    "note": "The bicycle repair shop in this lesson is fictional. Its policies are examples, not promises for your business. JoggAI was used for the presenter production; the lesson's drafting process is not tied to a particular writing assistant."
  },
  {
    "slug": "jogg-consistent-face-and-voice",
    "channel": "Steve Toti",
    "title": "Your Face, Your Voice: A Real Jogg Avatar Workflow",
    "duration": "2:33",
    "youtubeId": "mD1FVvoMFnQ",
    "summary": "Inspect the real Jogg project behind a finished lesson, prepare clean narration and keep the presenter\u2019s face and voice consistent.",
    "image": "/images/videos/steve-jogg.jpg",
    "guide": "/downloads/videos/steve-jogg-guide.pdf",
    "tools": [
      "jogg-ai"
    ],
    "chapters": [
      [
        "0:00",
        "What you will learn"
      ],
      [
        "0:25",
        "Prepare the narration"
      ],
      [
        "0:46",
        "Inspect the existing project"
      ],
      [
        "1:07",
        "Check the avatar and audio controls"
      ],
      [
        "1:30",
        "Review the finished example"
      ],
      [
        "1:50",
        "Check allowance and export"
      ],
      [
        "2:18",
        "Training and next steps"
      ]
    ],
    "steps": [
      [
        "Finish the narration first",
        "Approve the words, then listen for pronunciation, rushed sentences and awkward pauses. Fix the audio before producing the avatar performance."
      ],
      [
        "Inspect the right project",
        "The lesson opens an existing completed Jogg project with Edit as New. Check the project, timeline and narration file before editing. Avoid submitting another render when you only need to inspect the existing result."
      ],
      [
        "Verify the face and voice",
        "Compare the chosen avatar with your approved reference. A display name alone does not prove the right identity. Use a voice and likeness you are authorised to use."
      ],
      [
        "Choose Upload Audio when appropriate",
        "The filmed interface offered MP3 or WAV uploads up to twenty megabytes. Check the current on-screen limit before uploading and use a clean narration track."
      ],
      [
        "Check the live allowance",
        "Review the quote for the exact feature and export settings you selected. The lesson's account allowance does not establish what another plan or feature costs."
      ],
      [
        "Review and retain the export",
        "Watch at normal speed. Check mouth movements, pronunciation, pacing, readable captions and useful illustrations. Save the original project and finished file."
      ]
    ],
    "note": "This is an inspection and setup walkthrough using an existing completed lesson. It does not demonstrate a fresh upload or generation submission. Interfaces and allowances may change; follow the live screen."
  }
];
