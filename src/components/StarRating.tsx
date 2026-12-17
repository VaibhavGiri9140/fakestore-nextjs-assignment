// Shows "4.1 ★ (259)". The visible text is hidden from screen readers and
// replaced by a clearer sentence.
export default function StarRating({ rate, count }: { rate: number; count: number }) {
  return (
    <span className="rating" aria-label={`Rated ${rate} out of 5 from ${count} reviews`}>
      <span aria-hidden="true">
        <span className="rating__star">★</span> {rate.toFixed(1)} ({count})
      </span>
    </span>
  );
}
