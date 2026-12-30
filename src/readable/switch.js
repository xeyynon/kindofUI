/* "More readable", the switch under the demo. It turns on the same CSS that the page shows under the code */
const st = document.querySelector('.k-demo .stage'), css = document.getElementById('k-rd-css'), bar = document.createElement('div');
bar.className = 'state-menu k-rd'; bar.innerHTML = '<label><input type="checkbox" role="switch" autocomplete="off">More readable</label><p role="status"></p>';
const box = bar.querySelector('input'), line = bar.querySelector('p');
const show = () => { css.media = box.checked ? 'all' : 'not all'; line.textContent = box.checked ? ON : 'This style makes some text hard to read. Turn this on to see the same style with enough contrast.'; };
box.addEventListener('change', show); st.after(bar); show();
