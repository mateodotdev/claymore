import { useState } from "react";
import { getWalletData } from "./walletApi";
import { Collection, Nft, RawNft } from "./types";

function groupByCollection(nfts: Nft[]): Collection[] {
  const grouped = nfts.reduce((acc, nft) => {
    const key = nft.collection.toLowerCase().trim();
    if (!acc[key]) {
      acc[key] = {
        name: nft.collection,
        contractAddress: nft.contractAddress,
        nfts: [],
        thumbnail: nft.imageUrl,
      };
    }
    acc[key].nfts.push(nft);
    return acc;
  }, {} as Record<string, Collection>);

  return Object.values(grouped);
}

const processRawNfts = (rawNfts: RawNft[]): Nft[] => {
  return rawNfts.map((nft) => ({
    ...nft,
    contractAddress: nft.contractAddress || "unknown",
    tokenId: nft.tokenId || nft.name,
  }));
};

export function useNftWallet() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [nextPageKey, setNextPageKey] = useState<string | undefined>();

  const search = async (address: string) => {
    if (!address.trim()) return;

    setIsLoading(true);
    setError("");
    setCollections([]);
    setNextPageKey(undefined);

    try {
      const data = await getWalletData(address, "ethereum");
      const processedNfts = processRawNfts(data.nfts);
      const grouped = groupByCollection(processedNfts);

      if (grouped.length === 0) {
        setError("No NFTs found for this address.");
      }

      setCollections(grouped);
      setNextPageKey(data.nextPageKey);
    } catch (err) {
      setError("Failed to load NFTs. Please check the address and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMore = async (address: string) => {
    if (isLoading || !nextPageKey) return;

    setIsLoading(true);
    try {
      const data = await getWalletData(address, "ethereum", nextPageKey);
      const newNfts = processRawNfts(data.nfts);

      setCollections((prevCollections) => {
        const collectionsMap = new Map(
          prevCollections.map((c) => [c.name.toLowerCase().trim(), c])
        );

        newNfts.forEach((nft) => {
          const key = nft.collection.toLowerCase().trim();
          const existingCollection = collectionsMap.get(key);

          if (existingCollection) {
            existingCollection.nfts.push(nft);
          } else {
            collectionsMap.set(key, {
              name: nft.collection,
              contractAddress: nft.contractAddress,
              nfts: [nft],
              thumbnail: nft.imageUrl,
            });
          }
        });
        return Array.from(collectionsMap.values());
      });

      setNextPageKey(data.nextPageKey);
    } catch (err) {
      setError("Failed to load more NFTs.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return { collections, isLoading, error, nextPageKey, search, loadMore };
}
