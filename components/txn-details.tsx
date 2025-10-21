import type {
  FetchAddressTransactionsResponse,
  Transaction,
} from "@/types/transaction";
import { abbreviateTxnId, abbreviateAddress } from "@/lib/stx-utils";
import { fetchAddressTransactions } from "@/lib/transactions";
import {
  ActivityIcon,
  ArrowLeftRightIcon,
  BlocksIcon,
  CodeSquareIcon,
  FunctionSquareIcon,
  type LucideIcon,
  Clock,
  Hash,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

interface TransactionDetailProps {
  result: FetchAddressTransactionsResponse["results"][number];
}

// Each component will display the following pieces of information
// that will vary depending on the type of transaction
type TransactionInformationByType = {
  primaryTitle: string;
  secondaryTitle: string;
  tags: string[];
  color: string;
  bgColor: string;
};

// An icon to represent each type of transaction
const TxTypeIcon: Record<Transaction["tx_type"], LucideIcon> = {
  coinbase: BlocksIcon,
  token_transfer: ArrowLeftRightIcon,
  smart_contract: CodeSquareIcon,
  contract_call: FunctionSquareIcon,
  poison_microblock: ActivityIcon,
};

function getTransactionInformationByType(
  result: TransactionDetailProps["result"],
): TransactionInformationByType {
  if (result.tx.tx_type === "coinbase") {
    return {
      primaryTitle: `Block #${result.tx.block_height}`,
      secondaryTitle: "",
      tags: ["Coinbase"],
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    };
  }

  if (result.tx.tx_type === "token_transfer") {
    return {
      primaryTitle: `Transfer ${(
        Number.parseFloat(result.tx.token_transfer.amount) / 1_000_000
      ).toFixed(2)} STX`,
      secondaryTitle: "",
      tags: ["Token Transfer"],
      color: "text-green-600",
      bgColor: "bg-green-50",
    };
  }

  if (result.tx.tx_type === "smart_contract") {
    return {
      primaryTitle: result.tx.smart_contract.contract_id,
      secondaryTitle: "",
      tags: ["Contract Deployment"],
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    };
  }

  if (result.tx.tx_type === "contract_call") {
    return {
      primaryTitle: result.tx.contract_call.function_name,
      secondaryTitle: result.tx.contract_call.contract_id.split(".")[1],
      tags: ["Contract Call"],
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    };
  }

  if (result.tx.tx_type === "poison_microblock") {
    return {
      primaryTitle: "Microblock",
      secondaryTitle: "",
      tags: ["Microblock"],
      color: "text-red-600",
      bgColor: "bg-red-50",
    };
  }

  return {
    primaryTitle: "",
    secondaryTitle: "",
    tags: [],
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  };
}

export function TransactionDetail({ result }: TransactionDetailProps) {
  const Icon = TxTypeIcon[result.tx.tx_type];
  const { primaryTitle, secondaryTitle, tags, color, bgColor } =
    getTransactionInformationByType(result);

  return (
    <div className="group relative p-6 hover:bg-gray-50/50 transition-all duration-200">
      <div className="flex items-start justify-between">
        {/* Left side - Transaction info */}
        <div className="flex items-start space-x-4 flex-1 min-w-0">
          {/* Icon */}
          <div className={`shrink-0 w-12 h-12 rounded-xl ${bgColor} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}>
            <Icon className={`h-6 w-6 ${color}`} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {primaryTitle}
              </h3>
              {secondaryTitle && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                  {secondaryTitle}
                </span>
              )}
            </div>
            
            {/* Tags and sender */}
            <div className="flex items-center space-x-3 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                {tags.map((tag, index) => (
                  <span key={tag} className="inline-flex items-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${bgColor} ${color}`}>
                      {tag}
                    </span>
                    {index < tags.length - 1 && <span className="mx-1">•</span>}
                  </span>
                ))}
              </div>
              <span>by</span>
              <Link
                href={`/${result.tx.sender_address}`}
                className="font-medium text-blue-600 hover:text-blue-800 hover:underline transition-colors"
              >
                {abbreviateAddress(result.tx.sender_address)}
              </Link>
            </div>
          </div>
        </div>

        {/* Right side - Transaction details */}
        <div className="flex flex-col items-end space-y-2 text-right">
          {/* Transaction ID and time */}
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <Hash className="h-3 w-3" />
            <span className="font-mono">{abbreviateTxnId(result.tx.tx_id)}</span>
            <span>•</span>
            <Clock className="h-3 w-3" />
            <span suppressHydrationWarning>
              {new Date(result.tx.block_time).toLocaleTimeString()}
            </span>
          </div>

          {/* Block and nonce info */}
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <span className="bg-gray-100 px-2 py-1 rounded-md">
              Block #{result.tx.block_height}
            </span>
            <span>•</span>
            <span>Nonce {result.tx.nonce}</span>
          </div>

          {/* External link */}
          <Link
            href={`https://explorer.hiro.so/txid/${result.tx.tx_id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 hover:underline transition-colors"
          >
            <ExternalLink className="h-3 w-3" />
            <span>View on Explorer</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
