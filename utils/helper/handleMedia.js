function getFileFormat(url) {
  const pathSegments = url.split("/");
  const filename = pathSegments[pathSegments.length - 1];
  const dotIndex = filename.lastIndexOf(".");
  if (dotIndex !== -1) {
    return filename.substring(dotIndex + 1).toLowerCase();
  }
  return null;
}

const handleAddMedia = async (url) => {
  const type = getFileFormat(url);
  const reqObj = {
    media_url: url,
    media_thumb: url,
    media_type: type,
  };
  const mediaAdd = await fetch(`https://server.audiopitara.com/api/media`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(reqObj),
  });
  const mediaRes = await mediaAdd.json();
  return mediaRes;
};

module.exports = { handleAddMedia };
