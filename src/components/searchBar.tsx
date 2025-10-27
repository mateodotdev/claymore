import { ArrowRight } from "lucide-react";

interface SearchBarProps {
  address: string;
  setAddress: (address: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export function SearchBar({
  address,
  setAddress,
  onSearch,
  isLoading,
}: SearchBarProps) {
  return (
    <div className="relative z-10 max-w-2xl mx-auto px-6 pt-12">
      <div className="relative">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
          placeholder="Enter wallet address (0x...)"
          className="w-full px-6 py-4 bg-white border border-black/10 rounded-2xl 
                     text-black placeholder-gray-500 outline-none 
                     focus:border-black/30 transition-all"
        />
        <button
          onClick={onSearch}
          disabled={isLoading || !address.trim()}
          className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 
                     bg-black text-white rounded-xl font-semibold
                     hover:bg-black transition-all disabled:opacity-80
                     disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? "Loading..." : "View Gallery"}
          {!isLoading && <ArrowRight size={16} />}
        </button>
      </div>
    </div>
  );
}
