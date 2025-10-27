interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="max-w-2xl mx-auto px-6 mt-8">
      <div className="text-center text-red-400 py-4 px-6 bg-red-500/10 rounded-xl border border-red-500/20">
        <p>{message}</p>
      </div>
    </div>
  );
}
