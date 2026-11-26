export function ArrowUpRight({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkIcon({ type = "cube" }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {type === "cube" && (
        <>
          <path d="m14 3 9 5v12l-9 5-9-5V8l9-5Z" stroke="currentColor" strokeWidth="1.4" />
          <path d="m5 8 9 5 9-5M14 13v12" stroke="currentColor" strokeWidth="1.4" />
        </>
      )}
      {type === "code" && (
        <path d="m10 8-6 6 6 6M18 8l6 6-6 6M16 5l-4 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {type === "nodes" && (
        <>
          <circle cx="14" cy="14" r="3" fill="currentColor" />
          <circle cx="5" cy="7" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="23" cy="7" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="7" cy="23" r="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="21" cy="23" r="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M7 8.5 12 12M21 8.5l-5 3.5M8.5 21l3.5-5M19.5 21l-3.5-5" stroke="currentColor" strokeWidth="1.3" />
        </>
      )}
    </svg>
  );
}
