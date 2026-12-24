import { useState } from 'react';
import { RatingInput, RatingSummary } from './kindofui/react/ratings';

const words = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];

export default function App() {
  const [stars, setStars] = useState(0);

  return (
    <>
      <RatingSummary average={4.3} note="1,284 ratings" shares={[62, 20, 9, 4, 5]} />
      <hr />
      <RatingInput label="Rate this product" value={stars} onValueChange={setStars}
        message={stars ? `You rated ${stars} of 5 · ${words[stars]}. Thanks!` : 'Tap a star'} />
    </>
  );
}
