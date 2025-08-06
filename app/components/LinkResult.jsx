'use client'
import { useState } from 'react'
import { CheckIcon, CopyIcon } from '@radix-ui/react-icons'

export default function LinkResult({ shortUrl }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-500">Your short link:</p>
          <div className="flex items-center mt-1">
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline truncate"
            >
              {shortUrl}
            </a>
          </div>
        </div>
        <button
          onClick={copyToClipboard}
          className="ml-4 inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none"
        >
          {copied ? (
            <>
              <CheckIcon className="h-4 w-4 mr-2 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <CopyIcon className="h-4 w-4 mr-2" />
              Copy
            </>
          )}
        </button>
      </div>
    </div>
  )
}