import { Link } from 'react-router-dom';
import type { Character } from '../types';

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character }) => {
  const statusColor = {
    Alive: 'bg-emerald-100 text-emerald-700',
    Dead: 'bg-rose-100 text-rose-700',
    unknown: 'bg-slate-100 text-slate-700',
  }[character.status] || 'bg-slate-100 text-slate-700';

  return (
    <Link
      to={`/character/${character.id}`}
      className="group block h-full rounded-xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
    >
      <div className="w-full h-56 bg-gradient-to-b from-gray-200 to-gray-100 overflow-hidden relative">
        <img 
          src={character.image} 
          alt={character.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-gray-900 line-clamp-2 mb-3 leading-tight">{character.name}</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${statusColor}`}>
              {character.status}
            </span>
          </div>
          <p className="text-sm font-medium text-gray-700">{character.species}</p>
          <p className="text-xs text-gray-500 truncate flex items-center">
            <span className="mr-1">📍</span>{character.location.name}
          </p>
        </div>
      </div>
    </Link>
  );
};
