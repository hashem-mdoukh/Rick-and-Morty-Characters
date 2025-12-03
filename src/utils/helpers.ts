export const extractEpisodeIds = (episodeUrls: string[]): number[] => {
  return episodeUrls
    .map((url) => {
      const parts = url.split('/');
      return parseInt(parts[parts.length - 1], 10);
    })
    .filter((id) => !isNaN(id));
};

export const getStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'alive':
      return '#31a24c';
    case 'dead':
      return '#d63031';
    default:
      return '#636e72';
  }
};

export const formatEpisodeNumber = (episode: string): string => {
  const match = episode.match(/S(\d+)E(\d+)/);
  if (match) {
    return `Season ${parseInt(match[1], 10)}, Episode ${parseInt(match[2], 10)}`;
  }
  return episode;
};
