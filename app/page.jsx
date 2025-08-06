import HeroSection from "./components/HeroSection";

export default function page() {
  return(
    <>
    <div>
      <HeroSection />
    </div>
    </>
  )
}















// 'use client'
// import { useState } from 'react'
// import LinkResult from './components/LinkResult'
// import GoogleButton from './components/GoogleButton'

// export default function CreateLinkPage() {
//   const [url, setUrl] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [result, setResult] = useState(null)
//   const [error, setError] = useState('')

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     try {
//       const response = await fetch('/api/links', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ originalUrl: url }),
//       })

//       const data = await response.json()
//       if (!response.ok) throw new Error(data.message || 'Something went wrong')

//       setResult(data)
//       setUrl('')
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="max-w-2xl mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-6">Create Short Link</h1>
      
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label htmlFor="url" className="block text-sm font-medium text-gray-700">
//             Long URL
//           </label>
//           <input
//             type="url"
//             id="url"
//             value={url}
//             onChange={(e) => setUrl(e.target.value)}
//             placeholder="https://example.com/very-long-url"
//             required
//             className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
//           />
//         </div>

//         <button
//           type="submit"
//           disabled={loading}
//           className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50"
//         >
//           {loading ? 'Creating...' : 'Shorten URL'}
//         </button>

//         {error && (
//           <div className="text-red-500 text-sm mt-2">{error}</div>
//         )}
//       </form>

//       {result && (
//         <LinkResult shortUrl={result.shortUrl} />
//       )}
//       <GoogleButton />
//     </div>
//   )
// }