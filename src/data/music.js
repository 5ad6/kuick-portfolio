export const music = [
  {
    id: 1,
    slug: "noisy",
    category: "Artwork & Beatmake",
    title: "Noisy",
    artist: "Johya",
    // public/music/noisy.jpg に画像を配置してください
    artwork: "/music/noisy.jpg",
    audio: "/music/audio/noisy.mp3",
    recordLabelColor: "#563f79",
    description: "Distressed, grunge aesthetic artwork with dark purple/blue background",
  },
  {
    id: 2,
    slug: "trust",
    category: "Beatmake",
    title: "TRUST",
    artist: "Johya",
    // public/music/trust.jpg に画像を配置してください
    artwork: "/music/trust.jpg",
    audio: "/music/audio/trust.mp3",
    recordLabelColor: "#ac9e39",
    description: "Light gray textured background with golden frame portrait",
  },
  {
    id: 3,
    slug: "runnin",
    category: "Beatmake",
    title: "Runnin",
    artist: "Johya",
    // public/music/runnin.jpg に画像を配置してください
    artwork: "/music/runnin.jpg",
    audio: "/music/audio/runnin.mp3",
    recordLabelColor: "#6d632c",
    description: "Dark gray/black textured background with golden frame portrait",
  },
  {
    id: 4,
    slug: "caster",
    category: "Artwork & Beatmake",
    title: "Caster",
    artist: "Johya",
    // public/music/caster.jpg に画像を配置してください
    artwork: "/music/caster.jpg",
    audio: "/music/audio/caster.mp3",
    recordLabelColor: "#c18234",
    description: "Caster artwork",
  },
  {
    id: 7,
    slug: "my-edison",
    category: "Beatmake",
    title: "My Edison",
    artist: "Yogiboys",
    artwork: "/music/yogiboys.jpg",
    audio: "/music/audio/yogiboys.mp3",
    recordLabelColor: "#e6b10f",
  },
  {
    id: 5,
    slug: "theartofloving",
    category: "Album Full Produce, Artwork & Beatmake",
    title: "The Art of Loving",
    artist: "Takumi Kikuchi",
    // public/music/caster.jpg に画像を配置してください
    artwork: "/music/theartofloving.jpg",
    recordLabelColor: "#8c8345",
    tracks: [
      { slug: "inori", title: "Inori", audio: "/music/audio/inori.mp3" },
      { slug: "nobody-knows", title: "Nobody Knows", audio: "/music/audio/nobody-knows.mp3" },
      { slug: "stargaze", title: "STARGAZE", audio: "/music/audio/stargaze.mp3" },
    ],
    description: "The Art of Loving Full Produce, Artwork & Beatmake",
  },
  {
    id: 9,
    slug: "life-is-mellow",
    category: "Artwork & Beatmake",
    title: "Life is Mellow",
    artist: "Johya",
    artwork: "/music/life-is-mellow.jpg",
    credit: "アルバムのアートワーク / 「Hoodstar」のビートメイク",
  },
  {
    id: 10,
    slug: "chateau-mellow-iii",
    category: "Beatmake",
    title: "Château Mellow III",
    artist: "Johya",
    artwork: "/music/chateau-mellow-iii.webp",
    credit: "「Key to the city (feat. DIE)」のビートメイク",
  },
  {
    id: 6,
    slug: "riku-to-ando",
    category: "Mixing & Mastering",
    title: "陸と安藤",
    artist: "上映楽団",
    // public/music/caster.jpg に画像を配置してください
    artwork: "/music/rikutoando.jpg",
    description: "The Art of Loving Full Produce, Artwork & Beatmake",
  },
  {
    id: 8,
    slug: "hotel-bop",
    category: "Beatmake",
    title: "HOTEL BOP",
    artist: "Dad Can Judge",
    artwork: "/music/hotel-bop.png",
  },
]

export const playableTracks = music.flatMap(release => {
  const tracks = release.tracks ?? (release.audio ? [release] : [])
  return tracks.map(({ slug, title, audio }) => ({
    slug,
    title,
    audio,
    artist: release.artist,
    artwork: release.artwork,
    recordLabelColor: release.recordLabelColor,
    album: release.tracks ? release.title : '',
  }))
})
