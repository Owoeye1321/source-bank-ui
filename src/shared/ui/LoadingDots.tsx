interface LoadingDotsProps {
  text: string;
}

export function LoadingDots({ text }: LoadingDotsProps) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {text}
      <span className="loading-dots inline-flex ml-0.5">
        <span className="inline-block h-1 w-1 rounded-full bg-current" />
        <span className="inline-block h-1 w-1 rounded-full bg-current" />
        <span className="inline-block h-1 w-1 rounded-full bg-current" />
      </span>
    </span>
  );
}
