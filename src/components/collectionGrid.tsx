import { Collection } from "./types";

interface CollectionGridProps {
  collections: Collection[];
  onSelectCollection: (collection: Collection) => void;
  onLoadMore: () => void;
  canLoadMore: boolean;
  isLoading: boolean;
}

export function CollectionGrid({
  collections,
  onSelectCollection,
  onLoadMore,
  canLoadMore,
  isLoading,
}: CollectionGridProps) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-black mb-8">Collections</h2>
      <div className="grid grid-cols-4 gap-6">
        {collections.map((collection) => (
          <div
            key={collection.contractAddress + collection.name}
            onClick={() => onSelectCollection(collection)}
            className="group cursor-pointer"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-black border border-white/10 hover:border-white/30 transition-all duration-300">
              <img
                src={collection.thumbnail}
                alt={collection.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-4">
              <h3 className="text-xl font-semibold text-black group-hover:text-blue-400 transition-colors">
                {collection.name}
              </h3>
              <p className="text-gray-400 text-sm mt-1">
                {collection.nfts.length}{" "}
                {collection.nfts.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
        ))}
      </div>
      {canLoadMore && (
        <div className="text-center mt-12">
          <button
            onClick={onLoadMore}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
