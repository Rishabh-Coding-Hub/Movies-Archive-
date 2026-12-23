import type { Decade } from "./types";

export const decades: Decade[] = [
  {
    id: "1880s",
    label: "1880s",
    span: "1880–1889",
    summary:
      "Motion pictures exist before they are a business. Inventors chase a camera that can take a rapid series of pictures through one lens. What survives from this decade is measured in seconds.",
    innovations: [
      "Single-lens cameras capable of a short burst of frames",
      "Paper and early celluloid experiments toward a flexible film base",
    ],
    events: [
      { year: "1888", text: "Louis Le Prince films Roundhay Garden Scene in Leeds — the earliest surviving motion picture." },
      { year: "1889", text: "Le Prince also shoots traffic on Leeds Bridge. He will vanish the following year, before a public unveiling." },
    ],
    storySlug: "beginning",
  },
  {
    id: "1890s",
    label: "1890s",
    span: "1890–1899",
    summary:
      "Projection turns a private experiment into a show. Edison’s kinetoscope asks one viewer at a time to look in a box. The Lumière Cinématographe throws the image on a wall and charges admission.",
    innovations: ["Public projection", "Actuality films of streets, trains and factories", "The first purpose-built film programmes"],
    events: [
      { year: "1891", text: "Edison’s laboratory demonstrates the Kinetograph and Kinetoscope — moving images for a single viewer." },
      { year: "1895", text: "On 28 December the Lumière brothers project a programme in Paris, including workers leaving their factory." },
      { year: "1896", text: "Projected films reach India, among other countries. Cinema is an export from its first year as a show." },
    ],
    storySlug: "beginning",
  },
  {
    id: "1900s",
    label: "1900s",
    span: "1900–1909",
    summary:
      "Fiction catches up with the street. Trick films, chase films and one famous Western teach audiences to follow a story across a cut. Nickelodeons turn five-minute reels into a daily habit.",
    innovations: ["Trick photography and substitution splices", "Continuity editing in embryonic form", "Nickelodeon storefront theatres"],
    events: [
      { year: "1902", text: "Georges Méliès releases A Trip to the Moon. Copies escape his control almost at once." },
      { year: "1903", text: "Edwin S. Porter’s The Great Train Robbery becomes a defining American story film." },
      { year: "1906", text: "The world’s first feature-length fiction film is still argued over; length itself is not yet the point." },
    ],
    storySlug: "beginning",
  },
  {
    id: "1910s",
    label: "1910s",
    span: "1910–1919",
    summary:
      "Features replace shorts, stars replace anonymous players, and a film industry puts down roots in Los Angeles — and in Bombay. D. G. Phalke’s Raja Harishchandra (1913) is the fiction feature usually cited as the start of Indian narrative cinema.",
    innovations: ["Feature length as the default ambition", "The star system", "Purpose-built cinemas"],
    events: [
      { year: "1913", text: "Raja Harishchandra, directed by Dadasaheb Phalke, opens in India." },
      { year: "1915", text: "The Birth of a Nation is a technical landmark and a racist film. Both descriptions are required." },
      { year: "1919", text: "United Artists is founded so a few famous filmmakers can try to own their negatives. The experiment is uneven." },
    ],
    storySlug: "indian-cinema",
  },
  {
    id: "1920s",
    label: "1920s",
    span: "1920–1929",
    summary:
      "Silent cinema reaches a kind of perfection and then, at the decade’s end, begins to talk. Studios industrialise. In Germany, expressionist sets make psychology visible. In Hollywood, Chaplin still bets on the Tramp.",
    innovations: ["Panchromatic film stocks", "The coming of synchronised sound, 1927–1929", "National studio systems"],
    events: [
      { year: "1921", text: "Chaplin releases The Kid, his first feature as director." },
      { year: "1927", text: "Metropolis premieres in Berlin and is quickly shortened. The Jazz Singer opens the same year with synchronised singing." },
      { year: "1929", text: "The first Academy Awards are handed out, looking backward at 1927–28." },
    ],
    storySlug: "silent-to-sound",
  },
  {
    id: "1930s",
    label: "1930s",
    span: "1930–1939",
    summary:
      "Sound reorganises everything: acting, writing, cameras nailed into booths, then cameras freed again. Colour processes compete. Censorship codes arrive. Chaplin, almost alone, ships another silent masterpiece.",
    innovations: ["Three-strip Technicolor reaches features", "Post-synchronised sound and scoring as crafts", "Studio departments at industrial scale"],
    events: [
      { year: "1931", text: "City Lights opens. Chaplin has scored it and refused dialogue." },
      { year: "1934", text: "The Hollywood Production Code begins to be enforced in earnest." },
      { year: "1937", text: "Snow White and the Seven Dwarfs proves a feature-length cartoon can be a first-run event." },
      { year: "1939", text: "A crowded American year — Gone with the Wind, The Wizard of Oz — is often used, a little too neatly, as the end of the decade." },
    ],
    storySlug: "colour",
  },
  {
    id: "1940s",
    label: "1940s",
    span: "1940–1949",
    summary:
      "War rearranges industries and then, in Italy, a shattered country produces a new way of looking at the street. Hollywood’s studio system is still powerful and already being challenged in court and by television’s approach.",
    innovations: ["Location shooting as a moral and practical choice", "Deeper use of flashback and voice-over", "The breakup of vertical integration begins in the US courts"],
    events: [
      { year: "1941", text: "Citizen Kane premieres. Its Oscar, a year later, is for the screenplay." },
      { year: "1947", text: "The House Un-American Activities Committee opens a long campaign against Hollywood writers and directors." },
      { year: "1948", text: "Bicycle Thieves opens in Italy. The same year, the Paramount decision starts forcing studios to sell their theatre chains." },
    ],
    storySlug: "movements",
  },
  {
    id: "1950s",
    label: "1950s",
    span: "1950–1959",
    summary:
      "Widescreen, colour and spectacles try to offer what a television set cannot. At the same time, smaller films from Japan, India, Sweden and elsewhere rewrite the map of what a serious picture looks like.",
    innovations: ["Widescreen processes (CinemaScope and rivals)", "International festival culture as a distribution path", "Magnetic stereo sound on big releases"],
    events: [
      { year: "1950", text: "Rashomon opens in Japan and, the next year, wins the Golden Lion in Venice." },
      { year: "1955", text: "Pather Panchali opens. Ray has made it in pieces, when the money existed." },
      { year: "1957", text: "The Seventh Seal opens in Sweden. Bergman becomes an international name." },
    ],
    storySlug: "movements",
  },
  {
    id: "1960s",
    label: "1960s",
    span: "1960–1969",
    summary:
      "New waves treat the street, the jump cut and politics as available tools. Studios, frightened and curious, sometimes hand the camera to younger directors. The decade ends with a science-fiction film that barely explains itself.",
    innovations: ["Lighter cameras and faster stocks", "Auteur criticism moving from magazines into marketing", "The crumbling of the old Production Code"],
    events: [
      { year: "1960", text: "Psycho opens with a rule against late admission. Breathless opens in France the same year." },
      { year: "1968", text: "2001: A Space Odyssey premieres long and is then shortened. The MPAA ratings system replaces the Code." },
    ],
    storySlug: "movements",
  },
  {
    id: "1970s",
    label: "1970s",
    span: "1970–1979",
    summary:
      "A brief American window lets difficult films become hits, then the blockbuster model — Jaws, Star Wars — shows studios a different kind of certainty. In Bombay, the masala film finds its biggest shape in Sholay.",
    innovations: ["Steadicam and more mobile studio cameras", "Dolby stereo in theatres", "The wide-release blockbuster as a business plan"],
    events: [
      { year: "1972", text: "The Godfather opens and becomes a lesson in how a studio and a director can fight and still have a hit." },
      { year: "1975", text: "Sholay opens on 15 August and settles in for a run that becomes folklore. Jaws, the same summer in America, rehearses the blockbuster." },
    ],
    storySlug: "indian-cinema",
  },
  {
    id: "1980s",
    label: "1980s",
    span: "1980–1989",
    summary:
      "Home video changes what “seeing a film” means. Franchises and high-concept comedies dominate American screens. In Tamil cinema, Nayakan proves a local crime saga can feel as large as any import.",
    innovations: ["VHS as a second window", "Digital sound experiments", "Multiplex building"],
    events: [
      { year: "1982", text: "Steven Spielberg’s E.T. becomes a defining family hit. The same era’s video stores will keep films alive that theatres drop." },
      { year: "1987", text: "Nayakan opens. Kamal Haasan plays a don across decades of Bombay." },
    ],
    storySlug: "indian-cinema",
  },
  {
    id: "1990s",
    label: "1990s",
    span: "1990–1999",
    summary:
      "Independent American films and a revived spectacle industry live side by side. CGI stops being a magic trick and becomes a department. Hindi cinema’s diaspora romance finds a definitive hit in Dilwale Dulhania Le Jayenge. The decade closes with The Matrix.",
    innovations: ["Digital visual effects as routine", "Sundance and the “indie” as a business category", "DVDs arrive at the end of the decade"],
    events: [
      { year: "1995", text: "Dilwale Dulhania Le Jayenge opens and begins an unusually long Mumbai theatrical life. Toy Story, the same year, is the first feature animated entirely by computer." },
      { year: "1999", text: "The Matrix opens. The Wachowskis are credited under names they no longer use." },
    ],
    storySlug: "digital-age",
  },
  {
    id: "2000s",
    label: "2000s",
    span: "2000–2009",
    summary:
      "Digital projection and digital editing become normal. Festivals and DVD box sets build a global art-house audience that streaming will later absorb. Spirited Away carries a hand-drawn film to an Oscar in a decade obsessed with pixels.",
    innovations: ["Digital intermediates", "Widespread digital cinema projection by the decade’s end", "Online piracy and, behind it, the first legal download stores"],
    events: [
      { year: "2001", text: "Spirited Away opens in Japan. It will win the animated-feature Oscar two years later." },
      { year: "2009", text: "Avatar pushes 3D and digital production back to the centre of the business conversation." },
    ],
    storySlug: "digital-age",
  },
  {
    id: "2010s",
    label: "2010s",
    span: "2010–2019",
    summary:
      "Streaming stops being an extra window and becomes a place films are made for. Indian popular cinema, especially from the south, proves its scale is global. Parasite ends the decade by winning Best Picture in Korean.",
    innovations: ["Subscription streaming as a primary release", "High-frame-rate and large-format experiments", "Simultaneous or near-simultaneous worldwide dating"],
    events: [
      { year: "2011", text: "Don 2 opens in India on 23 December." },
      { year: "2015", text: "Baahubali: The Beginning opens and resets expectations for Telugu spectacle." },
      { year: "2016", text: "Dangal opens in India on 23 December, after a 21 December date in the United States." },
      { year: "2019", text: "Parasite wins the Palme d’Or. The Best Picture Oscar follows in 2020." },
    ],
    storySlug: "digital-age",
  },
  {
    id: "2020s",
    label: "2020s",
    span: "2020–2029",
    summary:
      "A pandemic closes theatres and accelerates streaming, then large films try to call audiences back. RRR and Oppenheimer, a year apart, are two different arguments that the big screen is still a specific place. Generative tools arrive in the industry as a labour fight as much as a special effect.",
    innovations: [
      "Day-and-date streaming experiments, then a partial retreat",
      "Large-format presentation as a reason to leave the house",
      "Machine-learning tools inside post-production, contested by unions",
    ],
    events: [
      { year: "2022", text: "RRR opens on 25 March. Everything Everywhere All at Once goes wide the same day in the United States. They are not the same kind of film, and both find a public." },
      { year: "2023", text: "“Naatu Naatu” wins the original-song Oscar. Oppenheimer opens in July and later wins Best Picture." },
      { year: "2024", text: "Shyam Benegal, a central director of Indian parallel cinema, dies on 23 December." },
    ],
    storySlug: "digital-age",
  },
];

export const decadesById = new Map(decades.map((decade) => [decade.id, decade]));

export function getDecade(id: string) {
  return decadesById.get(id);
}
