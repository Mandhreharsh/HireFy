export default function Welcome({ onNext, userData }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="pt-8 pl-8">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-500 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-full opacity-80"></div>
          </div>
          <span className="text-xl font-semibold text-gray-800">HireFy</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-4xl">👫</span>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Hey {userData.firstName}. Ready for your next big opportunity?
          </h2>

          <div className="space-y-4 text-gray-600 mb-8">
            <p>Build a profile to show the world what you can do</p>
            <p>Apply on jobs posted from clients, around the world</p>
            <p>Get paid safely and know we're here to help</p>
          </div>

          <button 
            onClick={onNext}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg transition duration-200"
          >
            Create Your Profile
          </button>
        </div>
      </div>
    </div>
  );
}