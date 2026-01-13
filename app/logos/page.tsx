export default function LogosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-purple-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Meow Financial Logos
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Main Logo */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Main Logo
            </h2>
            <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
              <img
                src="/meow-financial-logo.png"
                alt="Meow Financial Main Logo"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              Professional corporate style with purple and gold color scheme
            </p>
          </div>

          {/* Variant Logo */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Minimalist Variant
            </h2>
            <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
              <img
                src="/meow-financial-logo-variant.png"
                alt="Meow Financial Variant Logo"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
              Minimalist geometric design with modern fintech aesthetic
            </p>
          </div>
        </div>

        <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Download & Usage
          </h2>
          <div className="space-y-2 text-gray-700 dark:text-gray-300">
            <p>✅ Both logos have been generated using fal.ai FLUX Schnell model</p>
            <p>📂 Located in: <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">/public/</code></p>
            <p>🌐 Accessible at:</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">/meow-financial-logo.png</code></li>
              <li><code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">/meow-financial-logo-variant.png</code></li>
            </ul>
            <p className="mt-4">
              <a
                href="/"
                className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
              >
                ← Back to Home
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
