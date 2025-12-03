import { useParams, useNavigate } from 'react-router-dom';
import { LoadingSpinner } from '../components';
import { useCharacter, useEpisodesByIds } from '../hooks/useQueries';
import { extractEpisodeIds } from '../utils/helpers';

export const CharacterDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const characterId = id ? parseInt(id, 10) : 0;

  const { data: character, isLoading: charLoading, error: charError } = useCharacter(characterId);

  const episodeIds = character ? extractEpisodeIds(character.episode) : [];
  const { data: episodes, isLoading: episLoading } = useEpisodesByIds(episodeIds);

  if (charError) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-red-600 mb-4">Character not found</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
          >
            Back to Characters
          </button>
        </div>
      </div>
    );
  }

  if (charLoading) {
    return <LoadingSpinner />;
  }

  if (!character) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-red-600 mb-4">Character not found</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
          >
            Back to Characters
          </button>
        </div>
      </div>
    );
  }

  const episodesList = Array.isArray(episodes) ? episodes : episodes ? [episodes] : [];

  const statusColor = {
    Alive: 'bg-green-100 text-green-800',
    Dead: 'bg-red-100 text-red-800',
    unknown: 'bg-gray-100 text-gray-800',
  }[character.status] || 'bg-gray-100 text-gray-800';

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate('/')}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200"
        >
          ← Back to Characters
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-5xl font-black text-gray-900 mb-8">{character.name}</h1>

            <div className="mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-blue-200">📋 Basic Information</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
                  <label className="block text-xs font-bold text-blue-700 uppercase tracking-wide mb-2">Status</label>
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold ${statusColor}`}>
                    {character.status}
                  </span>
                </div>
                <div className="bg-linear-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
                  <label className="block text-xs font-bold text-purple-700 uppercase tracking-wide mb-2">Species</label>
                  <p className="text-lg font-bold text-gray-900">{character.species}</p>
                </div>
                <div className="bg-linear-to-br from-indigo-50 to-indigo-100 p-4 rounded-lg">
                  <label className="block text-xs font-bold text-indigo-700 uppercase tracking-wide mb-2">Gender</label>
                  <p className="text-lg font-bold text-gray-900">{character.gender}</p>
                </div>
                <div className="bg-linear-to-br from-pink-50 to-pink-100 p-4 rounded-lg">
                  <label className="block text-xs font-bold text-pink-700 uppercase tracking-wide mb-2">Type</label>
                  <p className="text-lg font-bold text-gray-900">{character.type || 'Unknown'}</p>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-blue-200">🌍 Location Information</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-5 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Origin</label>
                  <p className="text-lg font-bold text-gray-900">{character.origin.name}</p>
                </div>
                <div className="bg-gray-50 p-5 rounded-lg border-2 border-gray-200 hover:border-blue-300 transition-colors">
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Current Location</label>
                  <p className="text-lg font-bold text-gray-900">{character.location.name}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-blue-200">📺 Episodes ({character.episode.length})</h3>
              {episLoading ? (
                <div className="text-center py-8 text-gray-600 font-semibold">Loading episodes...</div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                  {episodesList.length > 0 ? (
                    episodesList.map((episode) => (
                      <div key={episode.id} className="p-4 bg-linear-to-r from-blue-50 to-blue-100 rounded-lg border-l-4 border-blue-500 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1">
                            <strong className="text-blue-700 font-bold text-sm">{episode.episode}</strong>
                            <p className="text-sm font-semibold text-gray-900 mt-1">{episode.name}</p>
                          </div>
                          <span className="text-xs font-semibold text-gray-600 whitespace-nowrap bg-white px-3 py-1 rounded-full">Aired: {episode.air_date}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center py-8 text-gray-600 font-semibold">No episodes found</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
