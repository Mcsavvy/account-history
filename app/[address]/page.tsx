"use client";
import { TransactionsList } from "@/components/txn-list";
import { fetchAddressTransactions } from "@/lib/transactions";
import { ExternalLink, Copy, User, Hash } from "lucide-react";
import Link from "next/link";
import { abbreviateAddress } from "@/lib/stx-utils";
import { useParams } from "next/navigation";
import { FetchAddressTransactionsResponse } from "@/types/transaction";
import { useEffect, useState } from "react";

export default function Activity() {
  // params contains parameters we can parse from the URL Route
  const { address } = useParams<{ address: string }>();
  const [initialTransactions, setInitialTransactions] = useState<FetchAddressTransactionsResponse | null>(null);

  useEffect(() => {
    fetchAddressTransactions({ address: address as string }).then((transactions) => {
      setInitialTransactions(transactions);
    });
  }, [address]);

  if (!initialTransactions) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Address Header */}
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 overflow-hidden mb-8">
          <div className="px-6 py-8">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {abbreviateAddress(address)}
                  </h1>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Hash className="h-4 w-4" />
                    <span className="font-mono">{address}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigator.clipboard.writeText(address)}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <Copy className="h-4 w-4" />
                  Copy Address
                </button>
                <Link
                  href={`https://explorer.hiro.so/address/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <ExternalLink className="h-4 w-4" />
                  View on Explorer
                </Link>
              </div>
            </div>
          </div>
          
          {/* Stats */}
          <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {initialTransactions.results.length}
                </div>
                <div className="text-sm text-gray-500">Total Transactions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  #{initialTransactions.results[0]?.tx.block_height || 'N/A'}
                </div>
                <div className="text-sm text-gray-500">Latest Block</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {initialTransactions.results.length > 0 
                    ? new Date(initialTransactions.results[0].tx.block_time).toLocaleDateString()
                    : 'N/A'
                  }
                </div>
                <div className="text-sm text-gray-500">Last Activity</div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Section */}
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200">
          <div className="px-6 py-6">
            <TransactionsList address={address} transactions={initialTransactions} />
          </div>
        </div>
      </div>
    </div>
  );
}
