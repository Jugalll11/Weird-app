import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>I'm Sorry</title>
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-red-200 flex flex-col items-center justify-center px-4 py-8">
        <div className="grid place-items-center gap-6">
          <ApologyCard
            title="Should not have cut the call on your face"
            message="Here is your opportunity to do it on my face when I am excited about something"
          />
        </div>
      </div>
    </>
  );
}

function ApologyCard({ title, message }: { title: string; message: string }) {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 border border-red-200 hover:shadow-xl transition-shadow duration-300 max-w-sm w-full text-center">
      <h2 className="text-xl font-semibold text-red-600 mb-2">{title}</h2>
      <p className="text-gray-700 mb-4">{message}</p>
      <Link
        className="inline-block bg-red-600 text-white px-5 py-2 rounded-md shadow-md hover:bg-red-700 transition"
        href="/Revenge"
      >
        TAKE REVENGE!
      </Link>
    </div>
  );
}
