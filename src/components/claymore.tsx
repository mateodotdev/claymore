import { useState } from "react";
import { useNftWallet } from "./usenftWallet";
import { Collection } from "./types";

import { SearchBar } from "./searchBar";
import { CollectionGrid } from "./collectionGrid";
import { CollectionDetail } from "./collectionDetail";
import { LoadingSpinner } from "./loadingSpinner";
import { ErrorMessage } from "./errorMessage";
import Background from "./background";
import Header from "./header";
import Footer from "./ui/footer";

export default function Claymore() {
  const [address, setAddress] = useState("");
  const [selectedCollection, setSelectedCollection] =
    useState<Collection | null>(null);
  const { collections, isLoading, error, nextPageKey, search, loadMore } =
    useNftWallet();

  const handleSearch = () => {
    setSelectedCollection(null);
    search(address);
  };

  const handleLoadMore = () => {
    loadMore(address);
  };

  const renderContent = () => {
    // Initial loading state
    if (isLoading && collections.length === 0) {
      return (
        <div className="text-center py-20">
          <LoadingSpinner />
        </div>
      );
    }
    // Error display
    if (error) {
      return <ErrorMessage message={error} />;
    }
    // Show collection detail view
    if (selectedCollection) {
      return (
        <CollectionDetail
          collection={selectedCollection}
          onBack={() => setSelectedCollection(null)}
        />
      );
    }
    // Show collections grid
    if (collections.length > 0) {
      return (
        <CollectionGrid
          collections={collections}
          onSelectCollection={setSelectedCollection}
          onLoadMore={handleLoadMore}
          canLoadMore={!!nextPageKey}
          isLoading={isLoading}
        />
      );
    }
    // Initial empty state
    return (
      <div className="text-center py-20 px-6">
        <div className="text-6xl mb-4">🎨</div>
        <p className="text-gray-400 text-lg">
          Enter a wallet address to view NFTs
        </p>
      </div>
    );
  };

  return (
    <div className="relative">
      <div>
        <Background />

        <Header />
        <SearchBar
          address={address}
          setAddress={setAddress}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        <main className="relative z-10">{renderContent()}</main>
      </div>
      <Footer />
    </div>
  );
}
