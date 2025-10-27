export function LoadingSpinner() {
  return (
    <>
      <div className="inline-block w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin mb-4" />
      <p className="text-gray-400">Loading your gallery...</p>
    </>
  );
}
