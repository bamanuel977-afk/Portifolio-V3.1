interface LoadingScreenProps {
  label?: string;
}

export function LoadingScreen({ label = 'Loading...' }: LoadingScreenProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-6"
    >
      <div className="w-9 h-9 rounded-full border-2 border-[#292929] border-t-[#D7FF00] animate-spin" />
      <p className="text-sm text-[#A3A3A3]">{label}</p>
    </div>
  );
}
