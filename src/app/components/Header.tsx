import { Search } from "lucide-react";
import Link from "next/link";

export default function Header() {
    return (
        <>
            <div className="h-1 w-full bg-hackernoon-green"></div>
            <header className="flex items-center justify-between border-b border-gray-600 px-4 py-3 sm:px-6">
                <div className="flex items-center">
                    <Link href="/">
                        <h1 className="font-hackernoon text-2xl text-hackernoon-green sm:text-3xl">
                            HACKERNOON
                        </h1>
                    </Link>
                </div>
                <div className="flex flex-1 justify-center px-4 lg:px-0">
                    <div className="w-full max-w-lg">
                        <div className="relative">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="search"
                                name="search"
                                className="block w-full rounded-md border-0 bg-gray-700 py-1.5 pl-10 pr-3 text-white ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-hackernoon-green sm:text-sm sm:leading-6"
                                placeholder="Search..."
                                type="search"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-4">
                    <button className="rounded-md bg-gray-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-gray-600 sm:px-4">
                        Read
                    </button>
                    <Link href="/create-post">
                        <button className="rounded-md bg-hackernoon-green px-3 py-1.5 text-sm font-semibold text-black hover:bg-green-400 sm:px-4">
                            Write
                        </button>
                    </Link>
                </div>
            </header>
        </>
    );
} 