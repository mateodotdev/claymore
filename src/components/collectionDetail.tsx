import { useState } from "react";
import { Grid, Image } from "lucide-react";
import { Collection, Nft } from "./types";

interface CollectionDetailProps {
  collection: Collection;
  onBack: () => void;
}

export function CollectionDetail({
  collection,
  onBack,
}: CollectionDetailProps) {
  const [viewMode, setViewMode] = useState<"grid" | "large">("grid");

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Section */}
      <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
        <div>
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-black mb-4 flex items-center gap-2 transition-colors"
          >
            ← Back to Collections
          </button>
          <h2 className="text-4xl font-bold text-black">{collection.name}</h2>
          <p className="text-gray-400 mt-2">{collection.nfts.length} items</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded transition-colors ${
              viewMode === "grid"
                ? "bg-white/10 text-black"
                : "text-gray-400 hover:text-black"
            }`}
          >
            <Grid size={20} />
          </button>
          <button
            onClick={() => setViewMode("large")}
            className={`p-2 rounded transition-colors ${
              viewMode === "large"
                ? "bg-white/10 text-black"
                : "text-black hover:text-black"
            }`}
          >
            <Image size={20} />
          </button>
        </div>
      </div>

      {/* NFT Grid */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            : "grid grid-cols-1 md:grid-cols-2 gap-8"
        }
      >
        {collection.nfts.map((nft: Nft) => (
          <div key={nft.tokenId} className="group">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300">
              <img
                src={nft.imageUrl}
                alt={nft.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-3">
              <p className="text-black font-medium truncate">{nft.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
