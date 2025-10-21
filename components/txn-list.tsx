"use client";

import { FetchAddressTransactionsResponse } from "@/types/transaction";
import { TransactionDetail } from "./txn-details";
import { useState } from "react";
import { fetchAddressTransactions } from "@/lib/transactions";
import { ChevronDown, Loader2 } from "lucide-react";

interface TransactionsListProps {
  address: string;
  transactions: FetchAddressTransactionsResponse;
}

export function TransactionsList({
  address,
  transactions,
}: TransactionsListProps) {
  const [allTxns, setAllTxns] = useState(transactions);
  const [isLoading, setIsLoading] = useState(false);

  // Load another 20 txns
  async function loadMoreTxns() {
    setIsLoading(true);
    try {
      // The new offset to fetch transaction is the offset we used
      // in the last request + the number of txns we fetched previously
      // e.g. if initially we fetched offset = 0 with limit = 20
      // the new offset would be 0 + 20 = 20 to fetch transactions
      // 20 to 40
      const newTxns = await fetchAddressTransactions({
        address,
        offset: allTxns.offset + allTxns.limit,
      });

      setAllTxns({
        ...newTxns,
        results: [...allTxns.results, ...newTxns.results],
      });
    } catch (error) {
      console.error("Failed to load more transactions:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Transaction Count Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <h2 className="text-lg font-semibold text-gray-900">Transactions</h2>
          <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
            {allTxns.results.length} transactions
          </span>
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {allTxns.results.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center">
              <ChevronDown className="h-6 w-6 text-gray-400" />
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No transactions found</h3>
            <p className="mt-1 text-sm text-gray-500">This address hasn't made any transactions yet.</p>
          </div>
        ) : (
          <div className="bg-white shadow-sm ring-1 ring-gray-200 rounded-xl overflow-hidden">
            {allTxns.results.map((tx, index) => (
              <div key={tx.tx.tx_id} className={index !== allTxns.results.length - 1 ? "border-b border-gray-100" : ""}>
                <TransactionDetail result={tx} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Load More Button */}
      {allTxns.results.length > 0 && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={loadMoreTxns}
            disabled={isLoading}
            className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading more...
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                Load More Transactions
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
