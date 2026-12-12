/* The F mark from the brand book: three ascending bars and a bronze full-stop
   square on the stem's baseline, aligned to the right edge of the top arm.
   `tile` draws the ink square behind it; without it the F sits on whatever
   solid block it is placed on. */
export default function Mark({ size = 36, tile = true }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 150 150" aria-hidden="true" focusable="false">
      {tile && <rect width="150" height="150" fill="#12100D" />}
      <rect x="30" y="30" width="20" height="90" fill="#F1EDE5" />
      <rect x="50" y="30" width="70" height="20" fill="#F1EDE5" />
      <rect x="50" y="65" width="42.5" height="20" fill="#F1EDE5" />
      <rect x="100" y="100" width="20" height="20" fill="#CFAE7C" />
    </svg>
  );
}
