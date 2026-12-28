// Songs for the floating music player. Files live in public/audio/music/.
// The player starts on a random one and stays hidden if this list is empty.

export type Track = {
  title: string;
  artist: string;
  src: string; // path under public/, e.g. "/audio/music/late-night.mp3"
};

export const playlist: readonly Track[] = [
  {
    title: "My Forgotten Promises",
    artist: "Bedford and 7th",
    src: "/audio/music/my-forgotten-promises.mp3",
  },
  {
    title: "Where You Were",
    artist: "Davon Crouch",
    src: "/audio/music/where-you-were.mp3",
  },
  {
    title: "Lonely Streets",
    artist: "Trio Del Norte",
    src: "/audio/music/lonely-streets.mp3",
  },
  {
    title: "You Go to My Head",
    artist: "Tim Franks Trio",
    src: "/audio/music/you-go-to-my-head.mp3",
  },
  {
    title: "Prelude",
    artist: "Luke Marantz Trio",
    src: "/audio/music/prelude.mp3",
  },
  {
    title: "Without Saying Much",
    artist: "Mill Basin",
    src: "/audio/music/without-saying-much.mp3",
  },
  {
    title: "Endless Days",
    artist: "Mike Basin",
    src: "/audio/music/endless-days.mp3",
  },
  {
    title: "The Way It Was",
    artist: "Ballroom Jazz Collective",
    src: "/audio/music/the-way-it-was.mp3",
  },
];
