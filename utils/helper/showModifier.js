const { v1: uuidv1, v4: uuidv4 } = require("uuid");

function timeToSeconds(timeString) {
  const [hoursStr, minutesStr, secondsStr] = timeString.split(":");

  const hours = parseInt(hoursStr, 10);
  const minutes = parseInt(minutesStr, 10);
  const seconds = parseInt(secondsStr, 10);

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;

  return totalSeconds;
}

const handleJSON = (payload) => {
  const epsiodeData = payload?.episodes?.map((item) => {
    const u4 = uuidv4();
    return {
      title: item?.episode_name,
      description: item?.episode_description,
      pubDate: "Tue, 23 Jul 2024 12:30:00 -0000",
      "itunes:title": item?.episode_name,
      "itunes:episodeType": item?.episode_type,
      "itunes:episode": item?.episode_number,
      "itunes:author": payload?.show_author,
      "itunes:summary": item?.episode_description,
      "itunes:duration": timeToSeconds(item?.episode_duration),
      "itunes:explicit": "no",
      guid: {
        "@isPermaLink": "false",
        "#cdata": u4,
      },
      enclosure: {
        "@url": item?.episode_audio,
        "@length": "0",
        "@type": "audio/mpeg",
      },
    };
  });

  const data = {
    rss: {
      "@version": "2.0",
      "@xmlns:itunes": "http://www.itunes.com/dtds/podcast-1.0.dtd",
      "@xmlns:googleplay": "http://www.google.com/schemas/play-podcasts/1.0",
      "@xmlns:atom": "http://www.w3.org/2005/Atom",
      "@xmlns:media": "http://search.yahoo.com/mrss/",
      "@xmlns:content": "http://purl.org/rss/1.0/modules/content/",
      channel: {
        "atom:link": {
          "@href": `https://server.audiopitara.com/rss/${payload?._id}`,
          "@rel": "self",
          "@type": "application/rss+xml",
        },
        title: payload.show_name,
        language: payload.show_language,
        copyright: "Copyright 2023 Audio Pitara by Channel176 Productions",
        description: payload.show_subtitle,
        image: {
          url: payload?.show_image,
          title: payload.show_name,
        },
        "itunes:explicit": "no",
        "itunes:type": "episodic",
        "itunes:subtitle": payload.show_subtitle,
        "itunes:author": payload.show_author,
        "itunes:summary": payload.show_subtitle,
        "itunes:owner": {
          "itunes:name": payload.show_author,
          "itunes:email": "podcast@audiopitara.com",
        },
        "itunes:image": {
          "@href": payload?.show_image,
        },
        "itunes:category": [
          {
            "@text": "Education",
            "itunes:category": { "@text": "Self-Improvement" },
          },
          {
            "@text": "Society & Culture",
            "itunes:category": { "@text": "Personal Journals" },
          },
          { "@text": "Business", "itunes:category": { "@text": "Careers" } },
        ],
        item: epsiodeData,
      },
    },
  };
  return data;
};

const cleanString = (str) => {
  return str?.replace(/[^a-zA-Z0-9&]/g, "");
};

module.exports = { handleJSON, cleanString };
