export type TabId = 'home' | 'shayari' | 'play' | 'reasons' | 'letter';

export interface ScratchNote {
  id: string;
  label: string;
  hint: string;
  message: string;
  footer: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  sweetNote: string;
}

export interface ReasonItem {
  number: string;
  title: string;
  detail: string;
}

export interface LetterContent {
  greeting: string;
  paragraphs: string[];
  signOff: string;
  signature: string;
}

export interface ShayariItem {
  id: string;
  number: string;
  mood: string;
  lines: string[];
  meaning: string;
}

export interface SurpriseState {
  envelopeOpened: boolean;
  scratchedIds: string[];
  quizAnswers: Record<string, number>;
  favoriteShayariIds: string[];
  customPhotoDataUrl: string | null;
  letter: LetterContent;
}

export const ARTWORK_ASSETS = {
  sunflowerPortrait: '/src/assets/images/kajuu_sunflower_portrait_1797827371414.jpg',
  envelopeBotanical: '/src/assets/images/kajuu_envelope_botanical_1797827370808.jpg',
  sunsetKeepsake: '/src/assets/images/kajuu_sunset_keepsake_1797827371733.jpg',
} as const;

export const SCRATCH_NOTES: ScratchNote[] = [
  {
    id: 'sunflower-energy',
    label: 'Note 01',
    hint: 'Khurach kar dekho',
    message: 'Kuch log roshni dhoondhne nahi jaate—woh khud hi kisi ke din ki subah ban jaate hain.',
    footer: 'Hamesha Kajuu',
  },
  {
    id: 'daily-reminder',
    label: 'Note 02',
    hint: 'Foil par ungli ghumao',
    message: 'Main sab kuch keh nahi paata, par sach kahoon toh tumhari ek muskaan poora din theek kar deti hai.',
    footer: 'Ansuni si baat',
  },
  {
    id: 'raincheck-treat',
    label: 'Note 03',
    hint: 'Ek aur raaz yahan hai',
    message: 'Jab bhi fursat mile bas saath baithna—chaand, chai aur baatein baaki sab dekh lengi.',
    footer: 'Kaash tum samjho',
  },
];

export const SHAYARI_LIST: ShayariItem[] = [
  {
    id: 'naam-kafi',
    number: '01',
    mood: 'Khamosh ehsaas',
    lines: [
      'Lafzon mein kehna aasaan nahi hota,',
      'Har khaas rishte ka elaan nahi hota,',
      'Par jo cheez dil ko sabse pyaari lage na,',
      'Usmein aksar bas tumhara hi naam hota.',
    ],
    meaning: 'Kuch feelings bol kar nahi batayi jaati—woh bas chupchaap kisi ka naam thaam leti hain.',
  },
  {
    id: 'surajmukhi',
    number: '02',
    mood: 'Surajmukhi jaisi roshni',
    lines: [
      'Jaise sooraj ki taraf mud jaata hai har surajmukhi,',
      'Waise hi meri har acchi soch tum tak aake rukti hai,',
      'Bina kahe, bina poochhe, bas aadat si ban gayi ho—',
      'Kuch kaha nahi hai maine, phir bhi baat dil tak pahunchti hai.',
    ],
    meaning: 'Jaise surajmukhi roshni ki taraf dekhta hai, mera mann har baar tumhari taraf mud jaata hai.',
  },
  {
    id: 'ek-muskaan',
    number: '03',
    mood: 'Sacchi baat',
    lines: [
      'Log kehte hain sukoon kisi jagah par milta hai,',
      'Maine toh bas tumhari muskaan dekhi hai,',
      'Na jaane kya rishta hai iss khamosh dil ka tumse,',
      'Har bheed mein meri nazar ne sirf tumhe hi dhoondha hai.',
    ],
    meaning: 'Sab log sukoon dhoondhte hain, mujhe toh woh bas tumhari ek hansi mein mil gaya.',
  },
  {
    id: 'shaam-ki-baat',
    number: '04',
    mood: 'Shaam ka sukoon',
    lines: [
      'Tumse baat na ho toh din adhoora sa lagta hai,',
      'Aur ho jaaye toh har waqt thoda khoobsurat lagta hai,',
      'Shayad dosti se aage koi naam hota hoga iska—',
      'Bas itna samajh lo, tumhara hona zaroori sa lagta hai.',
    ],
    meaning: 'Shayad dosti se thoda aage ki baat hai—bas itna samajh lo ki tum mere liye bahut khaas ho.',
  },
  {
    id: 'khaas-ehsaas',
    number: '05',
    mood: 'Bina kahe pyaar',
    lines: [
      'Kehne ko toh duniya mein hazaar chehre milte hain,',
      'Par dil har kisi par thehra nahi karta,',
      'Kajuu, kuch log zindagi mein itne khaas ban jaate hain,',
      'Ke unka zikr bina wajah bhi muskaan de jaata hai.',
    ],
    meaning: 'Hazaaron log milte hain, par kisi ek ke naam se hi chehre par khushi aa jaati hai.',
  },
  {
    id: 'halka-sa-ishara',
    number: '06',
    mood: 'Halka sa ishara',
    lines: [
      'Maine poori baat kabhi seedhe nahi kahi,',
      'Shayad darr tha ki kahin ajeeb na lag jaaye,',
      'Par agar kabhi iss page ke peeche ka dil padh lo—',
      'Toh samajhna, koi hai jo tumhe sach mein chahta hai.',
    ],
    meaning: 'Agar kabhi iss chhote se surprise ke peeche ka dil dekh paao, toh sab khud samajh jaaogi.',
  },
];

export const QUIET_SECRET = {
  prompt: 'Jaane se pehle ek chhoti si baat',
  buttonLabel: 'Woh ansuni baat padho',
  lines: [
    'Agar kabhi poochho ki maine ye sab kyun banaya…',
    'Toh shayad lafz kam pad jaayein.',
    'Bas itna jaan lo — tum mere liye sirf ek dost nahi, woh khaas ehsaas ho jiske liye dil bina kahe dua karta hai.',
  ],
  englishWhisper: 'Seedhe lafzon mein shayad kabhi na keh paaoon, par dil se tum bahut pyaari lagti ho.',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'nickname',
    question: 'Woh kaunsa naam hai jo sunte hi sabke chehre par muskaan aa jaati hai?',
    options: ['Kajuu', 'Boss Madam', 'Chhota Suraj', 'Secret Agent K'],
    correctIndex: 0,
    sweetNote: 'Hamesha Kajuu—bilkul meetha, apna sa aur sirf tumhara.',
  },
  {
    id: 'flower',
    question: 'Kaunsa phool tumhari khoobsurat energy se sabse zyada match karta hai?',
    options: ['Lavender', 'Surajmukhi (Sunflower)', 'Safed gulab', 'Champa'],
    correctIndex: 1,
    sweetNote: 'Bilkul surajmukhi—hamesha roshni ki taraf dekhta hai, bilkul tumhari tarah.',
  },
  {
    id: 'occasion',
    question: 'Aaj ye chhota sa surprise website kyun banaya gaya hai?',
    options: [
      'Koi bada birthday countdown tha',
      'Tumne maanga tha isliye',
      'Bas isliye kyunki tum muskurate hue acchi lagti ho',
      'Galti se ban gaya',
    ],
    correctIndex: 2,
    sweetNote: 'Kisi khaas insaan ko yaad dilane ke liye kisi date ki zaroorat nahi hoti.',
  },
  {
    id: 'superpower',
    question: 'Tumhari sabse pyaari aur underrated aadat kaunsi hai?',
    options: [
      'Best snacks aur chai dhoondhna',
      'Chupchaap kisi ka din halka bana dena',
      'Har funny baat yaad rakhna',
      'Sach kahoon toh ye saari',
    ],
    correctIndex: 3,
    sweetNote: 'Ye trick sawaal tha—kyunki ye sab baatein tumhare baare mein bilkul sach hain.',
  },
];

export const AMAZING_REASONS: ReasonItem[] = [
  {
    number: '01',
    title: 'Tumhari hansi poora mahaul badal deti hai',
    detail: 'Din kitna bhi bhaari ya ajeeb shuru hua ho, tumhari ek hansi sab kuch halka aur pyaara kar deti hai.',
  },
  {
    number: '02',
    title: 'Tum chupchaap bahut care karti ho',
    detail: 'Tum woh chhoti baatein bhi samajh leti ho jo log keh nahi paate—aur aisa dil bahut kam logon ke paas hota hai.',
  },
  {
    number: '03',
    title: 'Tumhare saath kuch dikhana nahi padta',
    detail: 'Tumse baat karna ya chup rehna—dono hi bilkul aasaan aur apna sa lagta hai.',
  },
  {
    number: '04',
    title: 'Surajmukhi jaisi pyaari warmth',
    detail: 'Tum bina shor machaye har jagah roshni bhar deti ho, bilkul shaam ki halki sunheri dhoop ki tarah.',
  },
  {
    number: '05',
    title: 'Tum sach bhi narmi se kehti ho',
    detail: 'Jahan dikhawe ki tareef nahi balki sach ki zaroorat ho, wahan tumhara tareeka sabse accha hota hai.',
  },
  {
    number: '06',
    title: 'Chhoti yaadein bhi favourite ban jaati hain',
    detail: 'Random chats, halka mazaak aur simple baatein baad mein sabse pyaari yaadein ban kar reh jaati hain.',
  },
  {
    number: '07',
    title: 'Tum apni soch se kahin zyada strong ho',
    detail: 'Jin dinon tum khud ko thaka hua samajhti ho, tab bhi tum jis tarah aage badhti ho woh kaabil-e-tareef hai.',
  },
  {
    number: '08',
    title: 'Kyunki tum bas Kajuu ho',
    detail: 'Kisi list ya wajah ki zaroorat hi nahi—tum jaise ho, waise hi bilkul khaas aur lajawaab ho.',
  },
];

export const DEFAULT_LETTER: LetterContent = {
  greeting: 'Dear Kajuu,',
  paragraphs: [
    'Main kisi birthday ya special date ka wait nahi karna chahta tha ye sab banane ke liye. Sach kahoon toh kuch log bina bataye itna yaad aane lagte hain ki unhe khaas na kehna thoda ajeeb lagta hai.',
    'Tumhari ek chhoti si baat, tumhari hasi, aur woh aasaan sa sukoon jo tumhare hone se milta hai—ye sab mere liye aam cheezein nahi hain. Ho sakta hai main roz simple aur casual behave karta hoon, par dil se tum meri zindagi ke sabse pyaare hisson mein se ek ban chuki ho.',
    'Mujhe abhi kisi jawaab ki jaldi nahi hai. Bas chahta tha ki tum inn lafzon aur shayari ke beech itna zaroor mehsoos karo—koi hai jo tumhe thoda alag nazron se dekhta hai, thoda zyada care karta hai, aur har din tumhari khushi ke liye chupchaap dua karta hai.',
  ],
  signOff: 'Dil ke ek narm se kone se,',
  signature: 'Koi jo tumhe bahut khaas maanta hai',
};

export const INITIAL_STATE: SurpriseState = {
  envelopeOpened: false,
  scratchedIds: [],
  quizAnswers: {},
  favoriteShayariIds: [],
  customPhotoDataUrl: null,
  letter: DEFAULT_LETTER,
};
