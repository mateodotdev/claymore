export interface ChainConfig {
  id: string;
  name: string;
  alchemyNetwork: string;
  logo: string;
  explorer: string;
}

export const SUPPORTED_CHAINS: ChainConfig[] = [
  {
    id: "ethereum",
    name: "Ethereum",
    alchemyNetwork: "eth-mainnet",
    logo: "⟠",
    explorer: "https://etherscan.io",
  },
  {
    id: "polygon",
    name: "Polygon",
    alchemyNetwork: "polygon-mainnet",
    logo: "◈",
    explorer: "https://polygonscan.com",
  },
];

// Get chain by ID
export function getChain(chainId: string): ChainConfig | undefined {
  return SUPPORTED_CHAINS.find((chain) => chain.id === chainId);
}

// Get all chain names
export function getAllChainNames(): string[] {
  return SUPPORTED_CHAINS.map((chain) => chain.name);
}
