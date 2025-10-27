export interface RawNft {
  name: string;
  collection: string;
  imageUrl: string;
  tokenId?: string;
  contractAddress: string;
}

export interface Nft {
  name: string;
  collection: string;
  imageUrl: string;
  tokenId: string;
  contractAddress: string;
}

export interface Collection {
  name: string;
  contractAddress: string;
  nfts: Nft[];
  thumbnail: string;
}
