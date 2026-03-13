export type Book = {
  id: string;
  title: string;
  tagline: string;
  characters: string;
  blurb: string;
  buyLink?: string;
  coverPlaceholderLabel: string;
  coverImage?: string;
};

export type Series = {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  aesthetic: string;
  accentColor: string;
  accentColorDim: string;
  setting: string;
  books: Book[];
};

export const allSeries: Series[] = [
  {
    id: 'ash',
    name: 'The Ash Series',
    shortName: 'Ash',
    tagline: 'Love built on secrets. Trust earned in ruins.',
    aesthetic: 'Architectural noir — rain-slicked glass, obsidian steel, amber lamplight.',
    accentColor: '#c9a84c',
    accentColorDim: '#9a7d35',
    setting: 'The City of Glass',
    books: [
      {
        id: 'ash-1',
        title: 'The Architect of Ruin',
        tagline: 'He built empires. She came to burn his down.',
        characters: 'Elias Vane & Clara Thorne',
        blurb:
          'Clara Thorne takes a job at the firm she blames for her father\'s death. She\'s looking for evidence. Elias Vane hired her knowing exactly who she is. What starts as an investigation turns into something neither of them can control.',
        buyLink: 'https://www.amazon.com/dp/B0GRX7ZYJV',
        coverPlaceholderLabel: 'I',
        coverImage: '/covers/ash-1.png',
      },
      {
        id: 'ash-2',
        title: 'The Blueprint of Blood',
        tagline: 'The investigation that started with revenge just became a race against concrete.',
        characters: 'Elias Vane & Clara Thorne',
        blurb:
          'Clara found proof that a financier is still cutting pile depths — eighty units in Harrow Quarter, families moving in above compromised foundations. The investigation goes deeper than revenge, and the danger is no longer theoretical.',
        buyLink: 'https://www.amazon.com/dp/B0GRW33DR8',
        coverPlaceholderLabel: 'II',
        coverImage: '/covers/ash-2.jpg',
      },
      {
        id: 'ash-3',
        title: 'The Foundation of Forever',
        tagline: 'She survived the investigation. She survived the trial. She\'s not sure she\'ll survive what comes after.',
        characters: 'Elias Vane & Clara Thorne',
        blurb:
          'Two years after the inquiry, Clara and Elias are building something real — a house on the eastern cliff, a second child on the way, a national safety panel. Then journalist Raines resurfaces, and the past refuses to stay buried.',
        buyLink: 'https://www.amazon.com/dp/B0GRW2PHNZ',
        coverPlaceholderLabel: 'III',
        coverImage: '/covers/ash-3.jpg',
      },
    ],
  },
  {
    id: 'anatomy',
    name: 'The Anatomy Series',
    shortName: 'Anatomy',
    tagline: 'He dismantled her. She dissected him back.',
    aesthetic: 'Medical noir — Victorian gothic architecture, sterile white and arterial red, the hum of machinery.',
    accentColor: '#b87333',
    accentColorDim: '#8a5624',
    setting: 'St. Jude\'s Institute of Advanced Neurosurgery',
    books: [
      {
        id: 'anatomy-1',
        title: 'The Incision',
        tagline: 'To him, she was a variable. She made herself the equation.',
        characters: 'Dr. Silas Vance & Dr. Elena Rostova',
        blurb:
          'Silas Vance sees every person as a system to be optimized. Elena Rostova is brought into Theater One as a subject in his Vance Protocol — a procedure that has never failed. She is the first variable he cannot predict.',
        coverPlaceholderLabel: 'I',
      },
      {
        id: 'anatomy-2',
        title: 'The Dissection',
        tagline: 'She turned his logic against him. He was never prepared for that.',
        characters: 'Dr. Silas Vance & Dr. Elena Rostova',
        blurb:
          'Isolated in The Vault, Elena begins to dismantle Silas as methodically as he dismantled her. Vulnerability meets exposure. The line between surgeon and subject dissolves permanently, and what remains is raw, irreducible, and impossible to deny.',
        coverPlaceholderLabel: 'II',
      },
      {
        id: 'anatomy-3',
        title: 'The Suture',
        tagline: 'Love isn\'t a protocol. It\'s the thing that survives without one.',
        characters: 'Dr. Silas Vance & Dr. Elena Rostova',
        blurb:
          'The medical community closes in. Elena refuses the role of victim. Silas must prove that love is more powerful than his need for control — and together they suture every fractured edge of what they\'ve become.',
        coverPlaceholderLabel: 'III',
      },
    ],
  },
  {
    id: 'alter',
    name: 'The Alter Series',
    shortName: 'Alter',
    tagline: 'Three hundred years of silence. One woman who ended it.',
    aesthetic: 'Paranormal noir — gothic estate, flickering gold, the weight of centuries, cedar and aged parchment.',
    accentColor: '#9a9ab0',
    accentColorDim: '#6e6e85',
    setting: 'The Vane Estate',
    books: [
      {
        id: 'alter-1',
        title: 'The Stain of Eternity',
        tagline: 'He hadn\'t felt warmth in three centuries. She carried it like a torch.',
        characters: 'Victor Vane & Elena Thorne',
        blurb:
          'Victor Vane has been indifferent to the world for three hundred years. Then he catches Elena\'s scent — heat and life and something he cannot categorize. He tells himself it\'s scientific curiosity. He brings her to the estate. He is wrong about what it is.',
        coverPlaceholderLabel: 'I',
      },
      {
        id: 'alter-2',
        title: 'The Weight of Forever',
        tagline: 'She was running out of time. He was drowning in it.',
        characters: 'Victor Vane & Elena Thorne',
        blurb:
          'Elena\'s mortality becomes impossible to ignore. Victor faces the one horror his immortality cannot outlast — losing her. Elena demands the right to choose her own ending. Together, they sacrifice what they were to become something new.',
        coverPlaceholderLabel: 'II',
      },
      {
        id: 'alter-3',
        title: 'The Mark of the End',
        tagline: 'What they became together, no one had a name for.',
        characters: 'Victor Vane & Elena Thorne',
        blurb:
          'Rival immortals call their union an abomination. The final soul-binding draws every darkness toward them. Victor and Elena transcend into something singular — divine, destructive, and utterly permanent.',
        coverPlaceholderLabel: 'III',
      },
    ],
  },
];
