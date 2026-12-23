import type { Story, TodayNote } from "./types";

export const stories: Story[] = [
  {
    slug: "beginning",
    kind: "history",
    title: "The beginning of cinema, told without a false first",
    kicker: "Cinema history",
    dek: "Roundhay, the Lumières, and why “the first film” is the wrong prize.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "People like a birthday. Cinema does not have a clean one. Before any public screening there were sequences of photographs meant to study motion: Eadweard Muybridge’s galloping horses, Étienne-Jules Marey’s chronophotography, laboratory devices that a single person peered into. Some of those devices made pictures we would recognise as film. Many of the pictures are lost.",
      "What survives from 1888 is unusually specific. On 14 October, in the garden of Oakwood Grange in Roundhay, Leeds, Louis Le Prince exposed a second or two of family life with a camera he had built to use one lens. Roundhay Garden Scene is the earliest moving-picture film known to exist. Leeds Bridge, shot nearby, is almost as old. Le Prince boarded a train in September 1890 and disappeared before he could turn the invention into a demonstration the newspapers would remember.",
      "That gap matters. Thomas Edison’s laboratory, and the later public relations around it, made the kinetoscope the machine people named. The kinetoscope of the early 1890s is a peepshow: one viewer, a loop, a cabinet. It is cinema and it is not yet a screening. Louis and Auguste Lumière’s Cinématographe does something else. It photographs, prints and projects. On 28 December 1895, in the Salon Indien of the Grand Café in Paris, a paying audience watches a programme of short views, among them workers leaving the Lumière factory in Lyon. Historians use that evening as the start of cinema as a public show. They are dating a business and a social habit, not the first time light moved.",
      "The honest sentence is longer than a slogan. Le Prince holds the oldest surviving film. Other inventors were working at the same time, and some of their work may be lost. The Lumières hold the screening that made projection ordinary. Méliès, a few years later, holds the proof that the same machine would lie — beautifully, on purpose. Movies Archive uses Roundhay as a beginning, and refuses the plaque that would call it the only one.",
    ],
    sources: [
      "National Science and Media Museum (UK), material on Louis Le Prince and early film.",
      "Laurent Mannoni, studies of pre-cinema and the Lumière catalogue tradition.",
      "British Film Institute essays on early cinema and the 1895 Paris programme.",
    ],
    relatedMovies: ["roundhay-garden-scene", "workers-leaving-the-lumiere-factory", "a-trip-to-the-moon"],
    relatedDecades: ["1880s", "1890s", "1900s"],
  },
  {
    slug: "silent-to-sound",
    kind: "history",
    title: "When pictures began to speak",
    kicker: "Cinema history",
    dek: "Sound did not arrive on a single night, and silence did not leave politely.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "Silent cinema was never silent in the room. Pianos, orchestras, lecturers and gramophones sat beside the screen. What the films themselves lacked was a locked, synchronised performance that every theatre would reproduce. Inventors chased that lock for decades. The change at the end of the 1920s was not the invention of noise. It was the decision, by large companies, that the noise would now travel inside the print.",
      "The Jazz Singer (1927) is the title textbooks use, because Al Jolson’s songs and a few spoken lines reached a huge audience and panicked an industry. It was not the first sound film. Shorts and experiments predate it. What it did was make the old feature look unfinished to exhibitors who wanted the same attraction their rivals had. Within two years the major American studios had retooled. Cameras, which had just grown mobile, were briefly shut back into booths so the microphone could hear the actors. Then the booths opened again. A craft relearned itself in public.",
      "Chaplin watched this and declined it. City Lights (1931) has a score he wrote and almost no dialogue. The gamble was commercial as well as artistic: he was the most recognisable body on earth, and the Tramp’s voice would have pinned him to one joke. The film’s success is the evidence that audiences had not actually voted silence out. They had been offered something new and taken it. Both things can be true.",
      "Elsewhere the transition ruined careers, saved others, and shifted power toward writers who could make talk sound like talk. It also narrowed, for a while, the international ease of silent pictures. A gag travelled without subtitles. A speech did not. The archive keeps The Kid and City Lights on either side of the break so the argument stays visible.",
    ],
    sources: [
      "Donald Crafton, The Talkies: American Cinema’s Transition to Sound, 1926–1931.",
      "British Film Institute notes on The Jazz Singer and on Chaplin’s refusal of dialogue.",
      "Contemporary trade reporting on theatre wiring, treated as reporting rather than as a single audited conversion date.",
    ],
    relatedMovies: ["the-kid", "city-lights", "metropolis"],
    relatedDecades: ["1920s", "1930s"],
  },
  {
    slug: "colour",
    kind: "history",
    title: "Colour, from a brush to a process",
    kicker: "Cinema history",
    dek: "Most “black-and-white eras” were already full of colour. It just wasn’t photography yet.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "Hand-colouring is as old as exhibition. Méliès employed painters, frame by frame, and sold A Trip to the Moon in colour to the buyers who would pay. Stencils later made that labour slightly less impossible. Tinting and toning washed a whole scene blue for night or amber for lamplight. Audiences in the 1910s and 1920s were not living in a monochrome world. They were living in a world where colour was applied, not recorded.",
      "Recording it was the harder problem. Two-colour processes managed a limited range. Three-strip Technicolor, arriving in features across the 1930s, split the image through a prism onto three negatives and produced a dye print that could hold a flag, a gown and a face at once. It was expensive, bulky and supervised. Colour was a decision a producer made, not a default the camera offered. That is why so many great films of the so-called colour age were still photographed in black and white: the stock was faster, cheaper, and kinder to certain faces and certain nights.",
      "Black and white after, say, 1960 is almost always a choice. Schindler’s List or The Lighthouse are not “still waiting for colour.” They are using a palette. The archive says so when it matters, and it does not describe a silent film as primitive because it is not a dye-transfer print. A hand-coloured moon is a technology. So is the absence of colour.",
    ],
    sources: [
      "British Film Institute and Eastman Museum guides to tinting, toning and Technicolor.",
      "The 2011 restoration notes around the coloured Trip to the Moon print.",
    ],
    relatedMovies: ["a-trip-to-the-moon", "city-lights"],
    relatedDecades: ["1900s", "1930s"],
  },
  {
    slug: "indian-cinema",
    kind: "history",
    title: "Indian cinema is not a footnote to Hollywood",
    kicker: "Cinema history",
    dek: "From Phalke to the parallel movement, and why “Bollywood” is not the name of a country.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "India did not receive cinema as a finished Western product and then slowly reply. Projected films were shown in Bombay within months of the European sensation, and by 1913 Dadasaheb Phalke had made Raja Harishchandra, the mythological feature usually taken as the start of Indian fiction cinema. Studios rose in Bombay, Calcutta, Madras and elsewhere, in more than one language, on more than one industrial clock. Treating all of that as “Bollywood” is a convenience that erases Tamil, Telugu, Malayalam, Kannada, Bengali and the rest.",
      "The 1950s make the plurality obvious. Satyajit Ray’s Pather Panchali, in Bengali, is a world-cinema event and an Indian film. It is not a songless exception to a rule. It is one tradition — literary, patient, scored by Ravi Shankar — living beside a popular Hindi industry that was building stars, songs and genres of its own. Both are Indian cinema. The archive files them as such.",
      "By 1975 the popular film had a monument. Sholay is long, funny, brutal and constructed. It is not “a curry Western” as an insult and not a copy of one American picture. Its writers, Salim Khan and Javed Akhtar, and its director, Ramesh Sippy, knew the Western perfectly well. They also knew the dacoit film, the lost-and-found plot, and the comic sidekick. Influence is not the same thing as derivation.",
      "The south’s turn on the global stage is older than any one Oscar. Nayakan (1987) is a Tamil crime saga with the density of a novel. Baahubali and RRR, both directed by S. S. Rajamouli, made the scale of Telugu production impossible to describe as regional. “Regional” was always a word spoken from somewhere that thought it was the centre. This desk does not use it as a category.",
    ],
    sources: [
      "Ashish Rajadhyaksha and Paul Willemen, Encyclopaedia of Indian Cinema.",
      "National Film Archive of India histories of Phalke and the early studios.",
      "Filmfare and National Film Award records, used for specific prizes only.",
    ],
    relatedMovies: ["pather-panchali", "sholay", "nayakan", "rrr", "dangal"],
    relatedDecades: ["1910s", "1950s", "1970s", "1980s", "2010s", "2020s"],
  },
  {
    slug: "movements",
    kind: "history",
    title: "Movements are useful, and they leak",
    kicker: "Cinema history",
    dek: "Neorealism, the new waves, and the problem with a tidy map.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "Italian neorealism is a label critics needed and filmmakers only partly accepted. Bicycle Thieves has non-professional leads, real streets, a contemporary crisis and an ending that refuses comfort. It also has a score, a structure and a director who had been a matinee star. The movement is real as a cluster — Rossellini, De Sica, Visconti, the writers around them — and false as a uniform. Use the word, then look at the film.",
      "The same caution fits the new waves of the late 1950s and 1960s. France’s was loudest in the magazines, because its directors wrote the magazines. Japan’s great postwar films do not need the French word to be modern. India’s parallel cinema, from the late 1960s, shares with those waves a suspicion of the purely glamorous and a willingness to shoot in the language people actually spoke. It is not a copy of Paris.",
      "Rashomon and The Seventh Seal reached international audiences through festivals, which in those years were becoming a kind of port. A Golden Lion or a special prize at Cannes did not mean the film had been made for the prize. It meant a programmer had found a door. The archive mentions the prize and still describes the film.",
      "If a movement entry on this site ever sounds like a list of rules, it has failed. Rules are what later textbooks extract. The films were made one at a time, by people who wanted something on screen that the previous year’s hits were not offering.",
    ],
    sources: [
      "Millicent Marcus and other standard histories of Italian neorealism.",
      "Venice and Cannes festival records for Rashomon (1951) and Pather Panchali (1956).",
      "Essays from the Criterion and BFI collections used as commentary, not as primary documents of production.",
    ],
    relatedMovies: ["bicycle-thieves", "rashomon", "the-seventh-seal", "pather-panchali"],
    relatedDecades: ["1940s", "1950s", "1960s"],
  },
  {
    slug: "digital-age",
    kind: "history",
    title: "Digital filming, streaming, and the argument about AI",
    kicker: "Cinema history",
    dek: "A format change is not a moral change. A labour fight is.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "Digital cinema happened in layers, and the layers are often collapsed into one story. Editing went digital early. Visual effects followed. Cameras good enough to replace 35mm negative arrived, unevenly, in the 2000s. Projection was the slow part: a theatre is a building, and someone has to pay for the projector. By the early 2010s a large share of commercial exhibition had switched. A film could now be a file. That is a fact about shipping. It is not a fact about whether the film is any good.",
      "Streaming is a different change, because it changes who pays and when the public meets the work. A subscription service is not a cinema and not a television channel, though it borrows habits from both. It can fund a film that would never have cleared a theatrical opening, and it can also bury one. During the early 2020s, day-and-date experiments tried to make the living room and the theatre the same release. Audiences answered unevenly. Oppenheimer’s theatrical life is one of the answers: a long, large-format film still had a reason to be a room.",
      "Generative tools are the part of this decade that is easiest to overclaim. Software that invents a face, a voice or a shot is already inside some pipelines. It is also the subject of strikes, contracts and copyright suits. This archive will not describe that software as “the next camera,” because a camera does not require a dataset of other people’s work in the same way, and because the people whose jobs are being redesigned have not agreed that the comparison is flattering. When a film in this catalogue uses such a tool in a way that is disclosed and material, the entry will say so. None of the current entries pretends to a full effects audit.",
      "What should not change is the standard for a fact. A runtime, a date, a prize, a name: checked, sourced, or marked unknown. A vibe is not a source.",
    ],
    sources: [
      "David Bordwell’s writing on digital projection and the 2000s production transition.",
      "Reports on the 2023 Hollywood labour negotiations concerning generative tools.",
      "Distributor statements on Oppenheimer’s 21 July 2023 release.",
    ],
    relatedMovies: ["the-matrix", "spirited-away", "parasite", "oppenheimer", "rrr"],
    relatedDecades: ["1990s", "2000s", "2010s", "2020s"],
  },
  {
    slug: "roundhay-carefully",
    kind: "journal",
    title: "Why Roundhay Garden Scene is not “the first film”",
    kicker: "Journal",
    dek: "A short guide to a sentence that keeps getting shortened.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "Search the phrase and you will be told, thousands of times, that a Leeds garden in 1888 is the first film. The people repeating it are usually trying to be careful. They have heard that Edison did not simply invent cinema, and they want a correction. The correction overcorrects.",
      "Roundhay Garden Scene is the earliest surviving motion-picture film. “Surviving” is doing all the work in that sentence. Film burns, is thrown away, is never printed, is left on a train. We cannot inventory what is gone. Le Prince himself may have exposed earlier tests that did not last. Other experimenters certainly exposed sequences that were not what we would call a projected show, and some of those sequences are lost or were never meant to be kept.",
      "So the archive’s wording stays stubborn. We will say earliest surviving. We will say Leeds, 14 October 1888, a private garden, not a premiere. We will send you to the Lumière programme of 28 December 1895 when what you actually wanted was the start of cinema as a public habit. Both dates can be taught. Only one of them fits on a mug, which is why the wrong one keeps winning.",
    ],
    sources: [
      "National Science and Media Museum accounts of Le Prince.",
      "The film itself, which is short enough that “watching it” is not a boast.",
    ],
    relatedMovies: ["roundhay-garden-scene", "workers-leaving-the-lumiere-factory"],
    relatedDecades: ["1880s", "1890s"],
  },
  {
    slug: "restoring-metropolis",
    kind: "journal",
    title: "Metropolis is a film and a ruin",
    kicker: "Journal",
    dek: "What the 2010 restoration gave back, and what it still cannot.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "If you have seen Metropolis, the next question is which one. The film that premiered in Berlin on 10 January 1927 was long, expensive and, to the company that paid for it, not the film they wanted in the market. It was cut. It was cut again for export. For most of the twentieth century the picture people meant by the title was a torso: spectacular, and missing the connective tissue that made the plot legible.",
      "In 2008 a 16mm reduction print surfaced in Buenos Aires with scenes thought gone. The Friedrich-Wilhelm-Murnau-Stiftung’s 2010 restoration used it to rebuild a version close to the premiere length, about two and a half hours. Some images in that print are badly damaged. The restorers did not invent replacements and pretend they were camera negative. You can see the wounds. That honesty is part of the film now.",
      "There is a temptation to talk about the complete Metropolis as if completeness were a moral victory. It is a scholarly victory, and a viewing one. It does not turn Lang’s film into a simple parable that finally “works.” The restored cut is stranger and more crowded. It is also still silent cinema, which means the score you hear was chosen later. Say which version you saw. It is the minimum courtesy.",
    ],
    sources: [
      "Friedrich-Wilhelm-Murnau-Stiftung documentation of the 2010 Metropolis restoration.",
      "Contemporary reports of the 10 January 1927 Berlin premiere.",
    ],
    relatedMovies: ["metropolis"],
    relatedDecades: ["1920s"],
  },
  {
    slug: "rashomon-readings",
    kind: "journal",
    title: "Rashomon is not a trick ending",
    kicker: "Journal",
    dek: "Four accounts of a crime, and the boredom of treating them as a riddle.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "The word “Rashomon” escaped the film and became a meeting-room cliché: people disagree, therefore Rashomon. Akira Kurosawa’s 1950 film is more particular than that. A crime in a grove is narrated by the bandit, the wife, the dead samurai through a medium, and a woodcutter who claims he only found the body and then, under pressure, admits he saw the fight. The men listening in the rain at the ruined gate need the story for different reasons. One of them is a priest who would like the world to contain at least one person who is not lying.",
      "The film does not award the woodcutter’s revised version a trophy. He too has something to hide — a dagger, a small theft, the ordinary self-protection that the grander liars dress up as honour. If you finish the film sure you know “what happened,” you have picked a favourite speaker. That is allowed. It is not what the cutting pattern confirms.",
      "Kurosawa and Shinobu Hashimoto built this from two Akutagawa stories, not one. The gate is from “Rashomon”; the crime in the grove is from “In a Grove.” The title that travelled is the gate, not the grove. Even the name is a frame around a story, which is the film’s whole method. It won the Golden Lion in 1951 and an honorary Oscar. Neither prize is the meaning. They are the reason a lot of people outside Japan saw it before they saw anything else he had made.",
    ],
    sources: [
      "Ryūnosuke Akutagawa, “In a Grove” and “Rashomon.”",
      "Venice Film Festival records, 1951.",
      "Kurosawa’s own comments in later interviews, used sparingly and not as a decoder ring.",
    ],
    relatedMovies: ["rashomon", "citizen-kane"],
    relatedDecades: ["1950s"],
  },
  {
    slug: "sholay-scale",
    kind: "journal",
    title: "Sholay and the shape of a long popular film",
    kicker: "Journal",
    dek: "What 204 minutes are for, besides the lines everyone can quote.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "Sholay is so quoted that the film underneath the quotes can disappear. Ramesh Sippy and the writers Salim Khan and Javed Akhtar take their time because the time is the machine. Jai and Veeru have to become people a village would trust with its dead. Basanti has to be funny enough that the later silence around her is a change in temperature, not a change of genre. Gabbar has to be talked about before he is shown, the way a real fear works.",
      "The original Hindi version is widely listed at 204 minutes. That number is not a piece of trivia to beat other films with. It is a warning that the television cut you may have seen is an abstraction. Endings also differ between the version first released and the one Sippy has said he preferred. This archive will not declare a single “real ending” and delete the other. It will tell you that versions exist.",
      "Calling the film a curry Western was a way for some writers to praise it without letting it be Indian. The rocky ground in Ramanagara does recall the American desert, and the film knows that. It also knows the dacoit, the jail, the widow, the train, and the Hindi film’s right to include a song without apologising to anyone. Scale, here, is not only horses and explosions. Scale is the number of tones a popular film is allowed to carry without being asked to pick one.",
    ],
    sources: [
      "Anupama Chopra, Sholay: The Making of a Classic (for production history; not treated as a legal record).",
      "Release date 15 August 1975, standard Indian filmographies.",
    ],
    relatedMovies: ["sholay", "nayakan", "rrr"],
    relatedDecades: ["1970s"],
  },
  {
    slug: "parasite-plan",
    kind: "journal",
    title: "Parasite is a floor plan",
    kicker: "Journal",
    dek: "Before it is a metaphor, Bong Joon-ho’s film is a house.",
    date: "23 December 2026",
    updated: "23 December 2026",
    author: "Movies Archive desk",
    paragraphs: [
      "The metaphor is the easy part, and it has been done. Rich and poor, host and guest, the word parasite flipped until it points both ways. The film still works if you refuse the essay and watch the doors. The Kims live half below grade, where a drunk man urinates outside the window and the street is a gift when it is not a flood. The Parks live on a hill, in a house designed by a famous architect, with a lawn the rain crosses politely. Between those two drawings Bong Joon-ho puts a staircase, a tunnel, and a bunker the new occupants were not told about.",
      "Genre keeps changing because the house does. The opening is a con, and cons are comedies as long as everyone is competent. Competence is the Kims’ real pride. They are good at the jobs they lied to get. The turn — not described here, on purpose — is what the con has been standing on. After it, the film is a disaster picture about water, which is the one thing in Seoul that does not respect a floor plan.",
      "The Palme d’Or in 2019 and the four Oscars in 2020, including Best Picture, are facts. They do not make the film an ambassador. Bong’s line at the ceremony, that the Academy was honouring the specific work of a Korean film rather than a vague idea of world cinema, was a correction this archive is happy to repeat. Subtitles are not a lesser print. They are how most of the world met a movie that knew exactly where the kitchen was.",
    ],
    sources: [
      "Festival de Cannes, 2019 prize list.",
      "Academy of Motion Picture Arts and Sciences, 92nd Academy Awards.",
      "Interviews with production designer Lee Ha-jun on the house, which was built as a set.",
    ],
    relatedMovies: ["parasite", "the-godfather"],
    relatedDecades: ["2010s"],
  },
];

export const storiesBySlug = new Map(stories.map((story) => [story.slug, story]));

export function getStory(slug: string) {
  return storiesBySlug.get(slug);
}

export const historyStories = stories.filter((story) => story.kind === "history");
export const journalStories = stories.filter((story) => story.kind === "journal");

export const todayNotes: Record<string, TodayNote[]> = {
  "12-23": [
    {
      id: "haim",
      kind: "Birthday",
      title: "Corey Haim born, 1971",
      detail:
        "The Canadian actor was born in Toronto on 23 December 1971. He became widely known in The Lost Boys (1987) and died in 2010, aged 38. He does not yet have a film page in this archive.",
    },
    {
      id: "schoedsack",
      kind: "Remembrance",
      title: "Ernest B. Schoedsack died, 1979",
      detail:
        "The co-director of King Kong (1933), with Merian C. Cooper, died on 23 December 1979. King Kong is not yet a full entry here; the date is.",
    },
    {
      id: "benegal",
      kind: "Remembrance",
      title: "Shyam Benegal died, 2024",
      detail:
        "The Indian director of Ankur, Nishant, Manthan and Bhumika died on 23 December 2024, aged 90. He was central to the parallel cinema this archive’s history pages describe. A full Benegal entry is still to be written.",
    },
  ],
};

export function notesFor(month: number, day: number) {
  const key = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return todayNotes[key] ?? [];
}
