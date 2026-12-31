/** HA monogram: the H and the A share one stem, and one orange bar crosses both. Same drawing as public/logo.svg. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#002565" />
      <path d="M13 10v28M24 38V12.75h4.5a6.5 6.5 0 0 1 6.5 6.5V38" fill="none" stroke="#fff" strokeWidth="5.5" />
      <path className="bar" d="M10.25 26h27.5" fill="none" stroke="#FD4D00" strokeWidth="5.5" pathLength={1} />
    </svg>
  );
}
