# Add to kindofui

You can help in three ways. The first two need no code.

1. **Suggest a pattern.** [Open the form](https://github.com/xeyynon/kindofUI/issues/new?template=suggest-a-pattern.yml).
2. **Fix a fact.** [Open the form](https://github.com/xeyynon/kindofUI/issues/new?template=fix-a-fact.yml) if a text is wrong or old.
3. **Add a pattern yourself.** Follow the steps below.

## Before you start

- Send one pattern in each pull request.
- Look for the pattern first. Search the site, and also search for its other names.
- Name the source of your advice, with a link. If it is your own opinion, say so.
- Say if an AI wrote the text or the code. This is allowed, but you must check it yourself.
- Send only work that you made. Do not copy code, pictures or text from other sites.
- Your work gets the licence of this repository. Other people can then copy it without credit.

## Add a pattern

You need Node.js 20 or newer. The site itself has no packages to install.

1. Fork the repository and make a branch.
2. Make `src/cards/<section>/<id>.html`. Copy a small card, such as `src/cards/interaction/splitbtn.html`, and change it.
3. Add the path of your file to `src/order.txt`.
4. Put the CSS in the file for that section in `src/css/`. Start each rule with the class of your demo, such as `.s-yourname`.
5. Put the JavaScript in the file for that section in `src/js/`, as one block that starts at the left edge.
6. Add "Good for" and "Watch out" in `src/js/12-card-notes.js`. Add everyday search words in `src/js/12-everyday-words.js`.
7. Run `node scripts/build.cjs`. Open `ui-style-atlas.html` in a browser and try your card.
8. Open a pull request. Send only the files in `src/`. We build the other files when we accept it.

The README has more rules for the demo, under "Add an entry".

## Check your card

- [ ] Each control works with the keyboard and shows where the focus is.
- [ ] It works with touch, and the text fits on a screen that is 320 pixels wide.
- [ ] Text has a contrast of at least 4.5:1.
- [ ] The names, prices and messages in the demo are invented. There are no real logos.
- [ ] Nothing loads from another site.
- [ ] The copied code works in an empty page.

## What happens next

A person reads each pull request. We check the advice, the source, the keyboard use and the copied code. We may ask you to change something, and we may say no. If we say no, we give the reason.
