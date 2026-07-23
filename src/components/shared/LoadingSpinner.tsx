export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 bg-red-700 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-red-700 rounded-full animate-spin"></div>
      </div>
    </div>
  );
}
