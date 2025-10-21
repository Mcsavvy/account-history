import {
  FetchAddressTransactionsArgs,
  FetchAddressTransactionsResponse,
} from "@/types/transaction";
import { STACKS_MAINNET, STACKS_TESTNET, StacksNetwork } from "@stacks/network";

export async function fetchAddressTransactions({
  address,
  offset = 0,
}: FetchAddressTransactionsArgs): Promise<FetchAddressTransactionsResponse> {
    let stacksNetwork: StacksNetwork;
    if (address.startsWith("SP")) {
        stacksNetwork = STACKS_MAINNET;
    } else if (address.startsWith("ST")) {
        stacksNetwork = STACKS_TESTNET;
    } else {
        throw new Error("Invalid Stacks address");
    }

  const url = `${stacksNetwork.client.baseUrl}/extended/v2/addresses/${address}/transactions?limit=20&offset=${offset}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch address transactions");
  }

  const data = await response.json();
  return data as FetchAddressTransactionsResponse;
}
