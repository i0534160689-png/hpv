export default function handler(req, res) {
  const query = req.query.q || "";

  if (query.includes("חדשות")) {
    return res.status(200).send("תוצאה: חדשות לדוגמה.");
  }

  if (query.includes("שיר")) {
    return res.status(200).send("https://your-cdn.com/media/song.mp3");
  }

  return res.status(200).send("לא נמצאו תוצאות.");
}
