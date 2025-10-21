"use client";
import { useWallet } from "@/hooks/wallet";
import { abbreviateAddress } from "@/lib/stx-utils";
import { createAddress } from "@stacks/transactions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Wallet, User, LogOut, ExternalLink } from "lucide-react";

export function Navbar() {
  // next.js router to handle redirecting to different pages
  const router = useRouter();

  // state variable for storing the address input in the search bar
  const [searchAddress, setSearchAddress] = useState("");

  // our useStacks hook
  const { data, isConnected, connect, disconnect } = useWallet();

  // function that validates the user inputted address
  // If it is valid, we will redirect the user to the txn history page
  function handleSearch() {
    if (!searchAddress.startsWith("ST") && !searchAddress.startsWith("SP")) {
      return alert("Please enter a valid Stacks address");
    }

    try {
      // createAddress comes from @stacks/transactions
      // and throws an error if the given user input is not a valid Stacks address
      createAddress(searchAddress);
    } catch (error) {
      return alert(`Invalid Stacks address entered ${error}`);
    }

    // redirect to /SP... which will show the txn history for this address
    router.push(`/${searchAddress}`);
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200/20 bg-white/80 backdrop-blur-xl supports-backdrop-filter:bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors"
          >
            <div className="h-8 w-8 rounded-lg bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="hidden sm:block">Stacks Explorer</span>
          </Link>

          {/* Search Bar */}
          <div className="flex flex-1 items-center justify-center px-2 lg:ml-6 lg:justify-end">
            <div className="w-full max-w-lg lg:max-w-xs">
              <label htmlFor="search" className="sr-only">
                Search addresses
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="search"
                  name="search"
                  type="text"
                  placeholder="Enter Stacks address (SP...)"
                  className="block w-full rounded-xl border-0 bg-gray-50 py-2.5 pl-10 pr-3 text-sm text-gray-900 placeholder:text-gray-500 ring-1 ring-inset ring-gray-300 transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:bg-white hover:bg-white"
                  onChange={(e) => setSearchAddress(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                />
              </div>
            </div>
          </div>

          {/* Wallet Actions */}
          <div className="flex items-center gap-3">
            {data?.address ? (
              <div className="flex items-center gap-2">
                {/* View My Transactions */}
                <button
                  type="button"
                  onClick={() => router.push(`/${data.address}`)}
                  className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">View {abbreviateAddress(data.address)}</span>
                  <span className="sm:hidden">My Txns</span>
                </button>
                
                {/* Disconnect */}
                <button
                  type="button"
                  onClick={disconnect}
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Disconnect</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={connect}
                className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:from-blue-600 hover:to-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Wallet className="h-4 w-4" />
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
