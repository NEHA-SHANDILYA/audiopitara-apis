const generateEpisodeSlug = require("./episodeSlug");

const uniquePayload = (episodes) => {
  if (!episodes || !Array.isArray(episodes)) {
    throw new Error("Invalid input: episodes should be an array");
  }

  const allDatesSame = episodes?.every((episode) => {
    const episodeDate = new Date(episode?.episode_publish_date)
      .toISOString()
      .split("T")[0];
    const firstEpisodeDate = new Date(episodes[0]?.episode_publish_date)
      .toISOString()
      .split("T")[0];
    return episodeDate === firstEpisodeDate;
  });

  const sortedEpisodes = allDatesSame
    ? episodes.slice().sort((a, b) => a.episode_number - b.episode_number)
    : episodes
        .slice()
        .sort(
          (a, b) =>
            new Date(a?.episode_publish_date) -
            new Date(b?.episode_publish_date)
        );

  const duplicateSlugs = new Set();

  const uniqueEpisodes = sortedEpisodes?.filter((episode) => {
    const epSlug = generateEpisodeSlug(episode?.episode_name);
    const isDuplicate = duplicateSlugs?.has(epSlug);
    duplicateSlugs?.add(epSlug);
    return !isDuplicate;
  });

  // const gUIDs = uniqueEpisodes
  //   ?.map((item) => {
  //     if (item?.episode_guid !== undefined) {
  //       return {
  //         [item?.episode_number]: item?.episode_guid,
  //       };
  //     }
  //   })
  //   ?.filter((item) => item !== undefined);

  const finalEpisodes = allDatesSame
    ? uniqueEpisodes
    : uniqueEpisodes?.map((item, index) => ({
        ...item,
        episode_slug: generateEpisodeSlug(item?.episode_name),
        episode_number: (index + 1).toString(),
      }));

  return finalEpisodes;
};

module.exports = uniquePayload;
