// walletApi.ts
import { ALCHEMY_API_KEY } from "./apiservice";
import { getChain } from "./chains";

export async function getWalletData(
  address: string,
  chainId: string = "ethereum",
  pageKey?: string
) {
  const chain = getChain(chainId);
  if (!chain) throw new Error("Unsupported chain");

  const BASE_URL = `https://${chain.alchemyNetwork}.g.alchemy.com/v2/${ALCHEMY_API_KEY}`;

  // Build URL with pageKey if provided
  const url = pageKey
    ? `${BASE_URL}/getNFTs?owner=${address}&withMetadata=true&pageSize=50&pageKey=${pageKey}`
    : `${BASE_URL}/getNFTs?owner=${address}&withMetadata=true&pageSize=50`;

  const nftResponse = await fetch(url);
  const nftData = await nftResponse.json();

  // Map NFTs to our format
  const nfts = nftData.ownedNfts.map((nft: any) => ({
    name: nft.title || `#${nft.id.tokenId}`,
    collection: nft.contractMetadata?.name || nft.contract.name || "Unknown",
    imageUrl:
      nft.media?.[0]?.gateway ||
      nft.media?.[0]?.raw ||
      "data:image/svg+xml,...", 
    contractAddress: nft.contract.address,
    tokenId: nft.id.tokenId,
  }));

  return {
    nfts,
    nextPageKey: nftData.pageKey,
  };
}
