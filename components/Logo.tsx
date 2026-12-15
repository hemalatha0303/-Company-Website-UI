export function Mark({ className = "size-9" }: { className?: string }) {
  return (
            /*svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      </>
      <path
        d="M7 25V7h13"
        fill="none"
        stroke="#e25b1a"
        strokeWidth="2.4"
      />
      <path
        d="M12 25h13V12"
        fill="none"
        stroke="#f4f0e6"
        strokeWidth="2.4"
      />
    </svg>*/
    <img src="/favicon.ico" alt="ZaubaCorp" className={className} width={50} height={50} />

  );
}
