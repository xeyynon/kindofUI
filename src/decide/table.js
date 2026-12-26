/* Three guides with a demo that follows the answers: which situation, which choice, and what a wrong choice costs.
   Key: the guide in src/js/15-tools.js or src/js/15-guides.js. choices: the same choices in each situation, so people can keep one and change the situation.
   way: the replies that lead to the situation, as in COST of 15-guides.js. best: the choice that the guide gives there. other: the choice that the guide warns about.
   The words for these two stay in the guide. costs: our advice for each choice that the guide does not name.
   words: the two choices as the guide names them now. When the guide changes them, the build stops, so that somebody looks at the demo again. The page does not get them.
   scripts/pattern-pages.cjs checks that each reply path, and each choice in it, has a line here and a scene in scenes.js. */
module.exports = {
  confirm: { choices: { ask: 'Ask first', act: 'Do it at once' }, list: [
    { way: '0', name: 'Delete adverts in a mailbox', task: 'Delete the three adverts.', best: 'act', other: 'ask', words: ['Do it, then offer Undo', 'a confirm dialog'] },
    { way: '10', name: 'Delete a workspace with 24 files', task: 'Delete the workspace. Wait five seconds, then try to get the files back.', best: 'ask', other: 'act', words: ['Confirm dialog that names the thing', 'only an undo message'] },
    { way: '11', name: 'Clear four old searches', task: 'Clear the recent searches.', best: 'act', other: 'ask', words: ['Do it, then say what happened', 'a confirm dialog'] }] },
  modalpage: { choices: { modal: 'Modal dialog', page: 'New page', panel: 'Panel next to the page' }, list: [
    { way: '0', name: 'Answer a question about an order', task: 'Answer Asha with the facts of the order.', best: 'panel', other: 'modal', words: ['A panel next to the page', 'a modal dialog'],
      costs: { page: 'The new page takes the facts away. People go back to read them and must remember them.' } },
    { way: '10', name: 'Apply for a flat', task: 'Open the form. Then press the dark area or the page beside the form.', best: 'page', other: 'modal', words: ['A new page', 'a modal dialog'],
      costs: { panel: 'A long form in a small panel shows only a few questions at a time. People scroll in a box and do not see how much is left.' } },
    { way: '110', name: 'Send a room to a friend', task: 'Open a room. Then send the link to Ravi.', best: 'page', other: 'modal', words: ['A new page with its own address', 'a modal dialog'],
      costs: { panel: 'The panel has no address of its own. The link opens the list, and the other person must look for the room.' } },
    { way: '111', name: 'Rename one file in a list', task: 'Rename the file Invoice 17.', best: 'modal', other: 'page', words: ['Modal dialog', 'a new page'],
      costs: { panel: 'The list still works while the panel waits. A press on another file throws away the name that people typed.' } }] },
  hide: { choices: { hide: 'Hide it', disable: 'Disable it', use: 'Keep it active' }, list: [
    { way: '0', name: 'The Send button of a form', task: 'Send this message.', best: 'use', other: 'disable', words: ['An active button that shows the errors', 'a disabled button'],
      costs: { hide: 'The form looks complete, but it has no button. People do not know how to send it, or what is missing.' } },
    { way: '10', name: 'A fixed customer number', task: 'Copy the customer number. Then save the form.', best: 'use', other: 'disable', named: { use: 'Make it read-only' }, words: ['Read-only', 'a disabled field'],
      costs: { hide: 'People need the number for a call to the help line, and it is not on the page. The form does not send it.' } },
    { way: '110', name: 'Move files, before a file is selected', task: 'Press Move before you select a file. Then select one.', best: 'disable', other: 'hide', named: { disable: 'Disable it, with the reason' }, words: ['Disabled, with the reason', 'a hidden control'],
      costs: { use: 'People press Move and choose a folder. Only then do they learn that they had to select a file first.' } },
    { way: '111', name: 'Delete a project as a guest', task: 'Look for something that a guest can do here.', best: 'hide', other: 'disable', words: ['Hidden', 'a disabled control'],
      costs: { use: 'The button promises something that it never does. People answer a question and then read that they are not allowed.' } }] }
};
