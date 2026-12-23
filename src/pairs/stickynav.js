/* Count: the overlap of the fixed header and the heading, in pixels, read from the page after the jump. The space comes from scroll-margin-top in stickynav.css. */
const PAIR = {
  task: 'Press Returns in the menu at the top of the shop.',
  count: 'The page counts the pixels of the Returns heading that the header covers.', unit: ['pixel of the heading covered', 'pixels of the heading covered'],
  bad: 'puts the heading at the very top, under the header.', good: 'leaves room for the header.',
  why: 'People press a link and do not see the heading that they asked for. They cannot be sure that they are in the right place.',
  fine: 'The header is not fixed, so it scrolls away and covers nothing.',
  same: 'Start again, and press Returns in each version.',
  run(st, bad, report) {
    const part = (h, a, b) => `<section><h3>${h}</h3><p>${a}</p><p>${b}</p></section>`;
    st.innerHTML = `<div class="kp-scr${bad ? '' : ' kp-room'}" tabindex="0" role="region" aria-label="Shop help"><div class="kp-hd"><b>Brewly</b><nav aria-label="Help"><button type="button">Delivery</button><button type="button">Returns</button><button type="button">Contact</button></nav></div>` +
      part('Delivery', 'Orders leave our roastery on the next working day. Delivery takes 2 to 4 days.', 'You get a message with a link to follow your parcel. Delivery is free for orders of three bags or more.') +
      part('Returns', 'You can return an unopened bag within 30 days. Put it in the same box and use the label from your order page.', 'We pay you back within 5 days after the bag arrives. If a bag is damaged, send us a photo and keep the bag.') +
      part('Contact', 'Write to us on any working day. We answer within one day.', 'Our shop is open from 8 am to 4 pm. You can also pick up an order there.') + '</div>';
    const scr = st.firstChild, hd = st.querySelector('.kp-hd'), heads = st.querySelectorAll('h3');
    st.querySelectorAll('nav button').forEach((b, i) => b.addEventListener('click', () => {
      const h = heads[i]; scr.scrollTop += h.getBoundingClientRect().top - scr.getBoundingClientRect().top - parseFloat(getComputedStyle(h).scrollMarginTop);
      const a = hd.getBoundingClientRect(), r = h.getBoundingClientRect();
      if (i === 1) report(Math.round(Math.max(0, Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top))));
    }));
  }
};
