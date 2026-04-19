// ==== Local storage key ====
const STORAGE_KEY = "myDriveMusic_profiles";

// Element references
const bufferBar = document.getElementById('bufferBar');
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPause');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const repeatBtn = document.getElementById('repeat');
const shuffleBtn = document.getElementById('shuffle');
const seekBar = document.getElementById('seek-bar');
const currentTimeEl = document.getElementById('current-time');
const totalDurationEl = document.getElementById('total-duration');
const nowPlaying = document.getElementById('nowPlaying');
const volumeBar = document.getElementById('volume-bar');
const volumeIcon = document.getElementById('volumeIcon');
const searchToggle = document.getElementById('searchToggle');
const searchOverlay = document.getElementById('searchOverlay');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

const profilesSection = document.getElementById('profiles');
const playlistSection = document.getElementById('playlist');
const playlistTitle = document.getElementById('playlistTitle');
const songGrid = document.getElementById('songGrid');
const backToProfilesBtn = document.getElementById('backToProfiles');
const playerBar = document.getElementById('playerBar');
const profileGrid = document.getElementById('profileGrid');
const addProfileBtn = document.getElementById('addProfileBtn');
const mainFooter = document.getElementById('mainFooter');

const profileModal = document.getElementById('profileModal');
const profileNameInput = document.getElementById('profileNameInput');
const profileImageInput = document.getElementById('profileImageInput');
const profileImagePreview = document.getElementById('profileImagePreview');
const profileForm = document.getElementById('profileForm');
const cancelProfileBtn = document.getElementById('cancelProfileBtn');

const catalogueModal = document.getElementById('catalogueModal');
const catalogueList = document.getElementById('catalogueList');
const addSelectedSongsBtn = document.getElementById('addSelectedSongsBtn');
const cancelCatalogueBtn = document.getElementById('cancelCatalogueBtn');
const catalogueSearchInput = document.getElementById('catalogueSearchInput');

const openCatalogueBtn = document.getElementById('openCatalogueBtn');

const lyricsBtn = document.getElementById('lyricsBtn');
const lyricsModal = document.getElementById('lyricsModal');
const lyricsTitle = document.getElementById('lyricsTitle');
const lyricsText = document.getElementById('lyricsText');
const closeLyricsBtn = document.getElementById('closeLyricsBtn');

const DEFAULT_PROFILE_IMAGE = "images/blankprofile.webp";
let currentTrackIndex = -1;
let isRepeat = false;
let isShuffle = false;
let lastVolume = 0.8;
let songCards = [];
let shufflePool = [];
let currentProfileObj = null;
let editingProfileId = null;
let profiles = loadProfiles();

// Master song catalogue 
let catalogueSongs = [
  { title: "Show me love - WizTheMc", src: "music/Show Me Love (with Tyla).mp3", img: "images/show love.jpg" },
  { title: "Sahiba - Aditya Rikhari", src: "music/Sahiba Lyrics - Aditya Rikhari  saahiba, aaye ghar kaahe na.mp3", img: "images/Sahiba.jpg" },
  { title: "Mr.Kitty - After Dark", src: "music/Mr.Kitty - After Dark.mp3", img: "images/AD.jpg" },
  { title: "I like me Better - Lauv", src: "music/Lauv - I Like Me Better [Official Audio].mp3", img: "images/ab67616d0000b2739ed5fcf212f05d55b1e61eae.jpg" },
  { title: "Dusk Till Dawn - ZAYN & Sia", src: "music/ZAYN & Sia - Dusk Till Dawn (Lyrics).mp3", img: "images/ffff4a00334cf560c43f1880e53c01b6.jpg" },
  { title: "Halsey - Without Me", src: "music/Halsey - Without Me (Lyrics).mp3", img: "images/hq720.jpg" },
  { title: "Taylor Swift - August", src: "music/Taylor swift - August.mp3", img: "images/augest.jpg" },
  { title: "Chris Brown - Under The Influence", src: "music/Chris Brown - Under The Influence (Lyrics).mp3", img: "images/UTN.jpg" },
  { title: "The Weeknd - Cry For Me", src: "music/The Weeknd - Cry For Me (Lyrics).mp3", img: "images/CFM.jpg" },
  { title: "The Chainsmokers - Closer", src: "music/The Chainsmokers - Closer (Lyrics) ft. Halsey.mp3", img: "images/Closer_(featuring_Halsey)_(Official_Single_Cover)_by_The_Chainsmokers.png" },
  { title: "Post Malone - Sunflower", src: "music/Post Malone - Sunflower (Lyrics) ft. Swae Lee.mp3", img: "images/sunflower.jpg" },
  { title: "One Direction - Night Changes", src: "music/One Direction - Night Changes (Audio).mp3", img: "images/NC.jpg" },
  { title: "Russian Bandana - Dhanda Nyoliwala", src: "music/Dhanda Nyoliwala  Russian Bandana (Music Video)  Deepesh Goyal  VYRL Haryanvi.mp3", img: "images/russain badana.jpg" },
  { title: "Russian Bandana - (slowed)", src: "music/Russion Bandana ( Slowed  Reverb ) By Dhanda Nyoliwala  SF LOFI.mp3", img: "images/russain badana(slowed).jpg.png" },
  { title: "Die With A Smile", src: "music/Lady Gaga, Bruno Mars - Die With A Smile (Lyrics).mp3", img: "images/die with a smile.webp" },
  { title: "The Weeknd - DIE FOR YOU", src: "music/The Weeknd - DIE FOR YOU (Lyrics).mp3", img: "images/The_Weeknd_-_Die_for_You.png" },
  { title: "WILLOW - Wait A Minute!", src: "music/WILLOW - Wait A Minute! (Lyrics).mp3", img: "images/WAM.jpg" },
  { title: "Beach Weather - sex, drugs, etc.", src: "music/Beach Weather - sex, drugs, etc. (Lyrics).mp3", img: "images/SDE.jpg" },
  { title: "Sadi Gali - Ayushmann Khurrana", src: "music/Sadi Gali Full Song Nautanki Saala  Ayushmann Khurrana, Pooja Salvi.mp3", img: "images/Nautanki-Saala-2013-500x500.jpg" },
  { title: "Tera Hone Laga Hoon", src: "music/Tera Hone Laga Hoon Lyrics - Ajab Prem Ki Gazab Kahaani  Pritam, Atif Aslam, Alisha Chinai.mp3", img: "images/THLH.jpg" },
  { title: "Atif Aslam - Jeene Laga Hoon", src: "music/Atif Aslam - Jeene Laga Hoon (Ramaiya Vastavaiya) (Lyrics)   Pehle Se Zyada Tumpe Marne Laga.mp3", img: "images/JLH.jpg" },
  { title: "Maanu, Annural Khalid - Jhol", src: "music/Maanu, Annural Khalid - Jhol (Visualizer).mp3", img: "images/jhol.jpg" },
  { title: "Afusic - Pal Pal", src: "music/Afusic - Pal Pal (Official Music Video) Prod. @AliSoomroMusic.mp3", img: "images/pal pal.png" },
  { title: "DIA DELÍCIA", src: "music/DIA DELÍCIA.mp3", img: "images/delica.jpg" },
  { title: "Maroon 5 - Animals", src: "music/Maroon 5 - Animals (Lyrics).mp3", img: "images/animals.jpg" },
  { title: "Sabrina Carpenter - Espresso", src: "music/Sabrina Carpenter - Espresso.mp3", img: "images/espresso.jpg" },
  { title: "The Weeknd - One Of The Girls", src: "music/The Weeknd, JENNIE, Lily-Rose Depp - One Of The Girls (Lyrics).mp3", img: "images/OFTG.jpg" },
  { title: "One Of The Girls X Good For You", src: "music/One Of The Girls X Good For You - The Weeknd, JENNIE, Lily-Rose Depp & Selena Gómez  Mashup by Me.mp3", img: "images/OFTG.jpg" },
  { title: "NEFFEX - Best of Me", src: "music/NEFFEX - Best of Me  [Copyright Free] No.23.mp3", img: "images/Best of me.jpg" },
  { title: "Pani Da Rang - Ayushmann Khurrana", src: "music/Pani Da Rang - Lyrical Video  Vicky Donor  Ayushmann Khurrana  Yami Gautam  Rochak Kohli.mp3", img: "images/PDR.jpg" },
  { title: "Middle of the Night", src: "music/Elley Duhé - Middle of the Night (Lyrics).mp3", img: "images/MOFT.jpg" },
  { title: "Roop Tera Mastana - Shaan", src: "music/Roop Tera Mastana Remix Shaan, Style Bhai.mp3", img: "images/Roop tera mastana.png" },
  { title: "Pehle Bhi Main - Animal", src: "music/Pehle Bhi Main Animal 320 Kbps.mp3", img: "images/Pehle-Bhi-Main-ANIMAL-500-500.jpg" },
  { title: "Hua Main - Animal", src: "music/Hua Main Animal 320 Kbps.mp3", img: "images/hua-main-animal-500-500.jpg" },
  { title: "Lord Huron - The Night We Met", src: "music/Lord Huron - The Night We Met (Official Lyric Video) (320 kbps).mp3", img: "images/The night we met.jpg" },
  { title: "Intaha Ho Gai Intezar Ki - Sharaabi", src: "music/Intaha Ho Gai Intezar Ki Sharaabi 320 Kbps.mp3", img: "images/intaha-ho-gai-intezar-ki-sharaabi-500-500.jpg" },
  { title: "Labon Ko Bhool - Bhulaiyaa", src: "music/Labon Ko Bhool Bhulaiyaa 320 Kbps.mp3", img: "images/Labon-Ko-Bhool-Bhulaiyaa-500-500.jpg" },
  { title: "Kya Mujhe Pyaar Hai - K.K", src: "music/Kya Mujhe Pyaar Hai Woh Lamhe 320 Kbps.mp3", img: "images/Kya-Mujhe-Pyaar-Hai-Woh-Lamhe-500-500.jpg" },
  { title: "Guzarish - Ghajini", src: "music/Guzarish Ghajini 320 Kbps.mp3", img: "images/Guzarish-Ghajini-500-500.jpg" },
  { title: "Chaleya - Jawan", src: "music/Chaleya Jawan 320 Kbps.mp3", img: "images/chaleya-jawan-500-500.jpg" },
  { title: "Enna Sona - Ok Jaanu", src: "music/Enna Sona Ok Jaanu 320 Kbps.mp3", img: "images/Enna-Sona-OK-Jaanu-500-500.jpg" },
  { title: "Hawayein - Jab Harry Met Sejal", src: "music/Hawayein Jab Harry Met Sejal (original Motion Picturetrack) 320 Kbps.mp3", img: "images/Hawayein-Jab-Harry-Met-Sejal-(Original-Motion-Picture-Soundtrack)-500-500.jpg" },
  { title: "dhruv - double take", src: "music/dhruv  double take Official Audio_320kbps.mp3", img: "images/double take.jpg" },
  { title: "Kaisi Ye Lagdi Kamal", src: "music/Akhiyaan Gulaab (Lyrics)_ Shahid Kapoor, Kriti Sanon _ Mitraz _ Teri Baaton Mein Aisa Uljha Jiya.mp3", img: "images/kaisa ye lagadi kaamal.jpg" },
  { title: "Soch Na Sake - Airlift", src: "music/Soch Na Sake Airlift 320 Kbps.mp3", img: "images/Soch-Na-Sake-Airlift-500-500.jpg" },
  { title: "Jeena Jeena - Badlapur", src: "music/Jeena Jeena Badlapur 320 Kbps.mp3", img: "images/Jeena-Jeena-Badlapur-500-500.jpg" },
  { title: "Desi Kalakaar - Yo Yo Honey Singh", src: "music/Desi Kalakaar Yo Yo Honey Singh 320 Kbps.mp3", img: "images/Desi-Kalakaar-Yo-Yo-Honey-Singh-500-500.jpg" },
  { title: "Ghungroo - War", src: "music/Ghungroo War 320 Kbps.mp3", img: "images/Ghungroo-War-500-500.jpg" },
  { title: "Do You Know", src: "music/Do You Know.mp3", img: "images/Do-You-Know-1.jpg" },  
  { title: "Ishq", src: "music/Ishq (PenduJatt.Com.Se).mp3", img: "images/Ishq" },
  { title: "Libianca - People", src: "music/People - Libianca Mp3 Song Download(OyeDjSurendra.Com).mp3", img: "images/Libianca-People-Artwork.jpg" },
  { title: "Backbone - Harrdy Sandhu", src: "music/Backbone Harrdy Sandhu 320 Kbps.mp3", img: "images/Backbone-Harrdy-Sandhu-500-500.jpg" },
  { title: "Kya Baat Ay - Harrdy Sandhu", src: "music/Kya Baat Ay - DjPunjab.Com.Se.mp3", img: "images/kya bat hai.webp" },
  { title: "Pal", src: "music/Pal Jalebi 320 Kbps.mp3", img: "images/Pal-Jalebi-500-500.jpg" },
  { title: "Sapphire", src: "music/Sapphire (Mp3 Song)-(SambalpuriStar.In).mp3", img: "images/Sapphire.jpg" },
  { title: "Party On My Mind - Race 2", src: "music/Party On My Mind Race 2 320 Kbps.mp3", img: "images/Party-On-My-Mind-Race-2-500-500.jpg" },
  { title: "Dynamite - MV", src: "music/'Dynamite' Official MV.mp3", img: "images/Dynamite-English-2021-20211124055845-500x500.jpg" },
  { title: "Oliver Tree - Life Goes On", src: "music/Oliver Tree - Life Goes On - LatinHype (youtube).mp3", img: "images/BTS_-_Life_Goes_On_(Vinyl).png" },
  { title: "The Neighbourhood - Sweater Weather", src: "music/The Neighbourhood - Sweater Weather (Lyrics) - Dan Music (youtube).mp3", img: "images/sw.jpg" },
  { title: "The Neighbourhood - Softcore", src: "music/The Neighbourhood - Softcore (Official Audio) - TheNeighbourhoodVEVO (youtube).mp3", img: "images/sc.jpg" },
  { title: "sombr - back to friends", src: "music/sombr - back to friends (official video) - sombr (youtube) (2).mp3", img: "images/back to friends.jpeg" },
  { title: "Ravyn Lenae - Love Me Not", src: "music/Ravyn Lenae - Love Me Not (Official Music Video).mp3", img: "images/Love me not.jfif" },
  { title: "DJ Snake - Lean On (feat. MØ)", src: "music/Major Lazer & DJ Snake - Lean On (feat. MØ) [Official 4K Music Video] - (320 Kbps).mp3", img: "images/lean on.jpg" },
  { title: "Tame Impala, JENNIE - Dracula", src: "music/Tame Impala, JENNIE - Dracula (JENNIE Remix - Official Lyric Video).mp3", img: "images/dracula.jpg" },
  { title: "Tame Impala - Borderline", src: "music/Tame Impala - Borderline (Official Audio).mp3", img: "images/borderline.jpg" },
  { title: "Inner Circle - Bad Boys", src: "music/Inner Circle - Bad Boys (Lyrics edited by VAK) - (320 Kbps).mp3", img: "images/Bad-Boys-Theme-From-Cops-English-2014-500x500.jpg" },
  { title: "Unakkul Naane", src: "music/Pritt & Dilushselva - Unakkul Naane - (256 Kbps).mp3", img: "images/Unakkul-Naane-Tamil-2023-20241123133348-500x500.jpg" },
  { title: "Naal Nachna (From Dhurandhar)", src: "music/Shashwat Sachdev, Afsana Khan, Reble, and Irshad Kamil - Naal Nachna (From _Dhurandhar_) - (320 Kbps).mp3", img: "images/naal nachana.jpg" },
  { title: "Jaiye Sajana (From Dhurandhar The Revenge)", src: "music/Shashwat Sachdev, Jasmine Sandlas, & Satinder Sartaaj - Jaiye Sajana (From _Dhurandhar The Revenge_) - (320 Kbps).mp3", img: "images/jaiye sajana.jpg" },
  { title: "Paaro", src: "music/Aditya Rikhari - Paaro - (320 Kbps).mp3", img: "images/Paaro-Hindi-2024-20240402130143-500x500.jpg" },
  { title: "Nadaaniyan", src: "music/Akshath - nadaaniyan - (320 Kbps).mp3", img: "images/nadaaniyan.jpg" },
  { title: "Finding Her", src: "music/Kushagra, Bharath, & Saaheal - Finding Her - (320 Kbps).mp3", img: "images/Finding-Her.jpg" },
  { title: "Tadow", src: "music/Tadow - (320 Kbps).mp3", img: "images/Tadow.jpg" },
  { title: "Charlie Puth - Attention", src: "music/Charlie Puth - Attention - (320 Kbps).mp3", img: "images/Attention.jpg" },
  { title: "Britney Spears - Criminal", src: "music/Britney Spears - Criminal - (320 Kbps).mp3", img: "images/criminal.jpg" },
  { title: "Favorite", src: "music/Favorite - (320 Kbps).mp3", img: "images/favorite.jpg" },
  { title: "Unforgettable", src: "music/Unforgettable (Lyrics) ft. Swae Lee - (320 Kbps).mp3", img: "images/unforgettable.jpg" },
  { title: "Teenage Dream", src: "music/Teenage Dream (Lyric Video) - (320 Kbps).mp3", img: "images/teenage dream.jpg" },
  { title: "We Don't Talk Anymore", src: "music/Charlie Puth - We Don't Talk Anymore (Lyrics) ft. Selena Gomez - (320 Kbps).mp3", img: "images/we dont talk anymore.jpg" },
  { title: "Killshot (slowed)", src: "music/Killshot (slowed + reverb) (Official Audio) - (320 Kbps).mp3", img: "images/kill shot.jpg" },
  { title: "Moonlight", src: "music/Moonlight.mp3", img: "images/moonlight.jpg" },
  { title: "I Wanna Be Yours", src: "music/I Wanna Be Yours.mp3", img: "images/i wanna be yours.jpg" },
  { title: "Say Yes To Heaven", src: "music/Lana Del Rey - Say Yes To Heaven - (320 Kbps).mp3", img: "images/Say-Yes-To-Heaven.jpg" },
  { title: "Love Me Like You Do", src: "music/Love Me Like You Do.mp3", img: "images/love me like you do.jpg" },
  { title: "Co2", src: "music/Co2.mp3", img: "images/Co2.jpg" },
];

// === Lyrics DB ===
const lyricsDB = {
  "music/Show Me Love (with Tyla).mp3": `Show me love, don't need no money\n
Don’t need nobody\n
Just need your body, eh, eh\n
Show me love so sweet like honey\n
Don't need no talkin'\n
Just need your body, eh, eh\n
\n
Your lovin’ on me makes me feel special (Yeah, special, babe, mm)\n
No heaven on Earth if I can't be with you (I can't be with you, babe, oh)\n
Show me your eyes, oh, I can tell the truth (I can tell the truth), ooh\n
\n

I got so high, oh, I can't leave (I can't leave, no-no, no)\n
I got your body all over my mind (All on my, all on my mind)\n
I got so high, I'm off my feet (Off my feet, babe), uh\n
We up in the clouds with the sun in our eyes (In our eyes)\n
\n

Show me love, don't need no money (No money)\n
Don't need nobody (No one)\n
Just need your body (Just need your love), eh, eh (Ayy, ayy)\n
Show me love so sweet like honey (Eh, ayy, ayy)\n
Don’t need no talkin’\n
Just need your body, eh, eh\n
\n

Eh-eh, eh-eh, eh-eh, eh-eh\n
Eh-eh, eh-eh, eh-eh, eh\n
Eh-eh, eh-eh, eh-eh, eh-eh\n
Eh-eh, eh-eh, eh-eh, eh-eh\n
\n

Tellin' me, tellin’ me, tellin' me, tellin' me, tellin' me, tellin’ me you feel fine\n
Never leave, never leave, never leave, never leave, never leavin' your side, uh\n
Wanna keep you in my life, no need to move (Need to move)\n
Whenever you're here, I feel like I can't lose (I can't lose, babe)\n
Baby, I wanna ride with you, oh I, oh I\n
\n

I got so high, oh, I can't leave (I can't leave, I can't leave)\n
I got your body all over my mind (My mind, my mind)\n
I got so high, I'm off my feet (Off my feet, babe), uh\n
We up in the clouds with the sun in our eyes (In our eyes)\n
\n

Show me love, don't need no money (No money)\n
Don't need nobody (No one)\n
Just need your body (Just need your love), eh, eh (Ayy, ayy)\n
Show me love so sweet like honey (Eh, ayy, ayy)\n
Don't need no talkin'\n
Just need your body, eh, eh\n
\n

Show me love, show me love, show me love\n
Show me love, show me love, baby, show love\n
Show me love, show me love, show me love\n
Show me love, show me love, baby, show love\n
Show me love, show me love, show me love\n
Show me love, show me love, baby, show love\n
Show me love, show me love\n`,
  "music/Mr.Kitty - After Dark.mp3": `I see you\n
You see me\n
How pleasant\n
This feeling\n
The moment\n
You hold me\n
I missed you\n
I'm sorry\n
I've given\n
What I have\n
I showed you\n
I'm growing\n
The ashes\n
Fall slowly\n
As your voice\n
Consoles me\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
We're swaying\n
To drum beats\n
In motion\n
I'm feeling\n
My patience\n
Controlling\n
The question\n
I won't speak\n\
We're telling\n
The stories\n
Our laughter\n
He knows me\n
We're leaving\n
We're talking\n
You're closer\n
It's calming\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
The night will hold us close\n
And the stars will guide us home\n
I've been waiting for this moment\n
We're finally alone\n
I turn to ask the question\n
So anxious, my thoughts\n
Your lips were soft like winter\n
In your passion, I was lost\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n
As the hours pass\n
I will let you know\n
That I need to ask\n
Before I'm alone\n
How it feels to rest\n
On your patient lips\n
To eternal bliss\n
I'm so glad to know\n`,
  

"music/Sahiba Lyrics - Aditya Rikhari  saahiba, aaye ghar kaahe na.mp3": `Sahiba aaye ghar kaahe na, aise toh sataayein na\n  
Dekhun tujhko, chain aata hai  \n  
Sahiba neendein veendein aaye na, raatein kaati jaaye na \n   
Tera hi khayal din-rain aata hai  \n  
\n  
Sahiba, samandar meri aankhon mein reh gaye  \n  
Hum aate aate jaane teri yaadon mein reh gaye  \n  
Yeh palkein gawahi hai, hum raato mein reh gaye  \n  
Jo vaade kiye saare bas baaton mein reh gaye  \n  
\n  
Baaton baaton mein hi, khaabon khaabon mein hi  \n  
Mere kareeb hai tu  \n  
Teri talab mujhko, teri talab jaana  \n  
Ho tu kabhi rubru  \n  

Shor-sharaba jo seene mein hai, mere kaise bayaan main karun  \n  
Haal jo mera hai, main kisko bataun  \n  
Mere Sahiba, dil na kiraye ka thoda toh sambhalo na  \n  
Nazuk hai yeh, toot jaata hai  \n  

Sahiba neendein veendein aaye na, raatein kaati jaaye na  \n  
Tera hi khayal din-rain aata hai  \n  
Sahiba, tu hi mera aayina  \n  
Hathon mein bhi, mere haathon mein bhi  \n  
Tera hi naseeb aata hai  \n  
`,
"music/Lauv - I Like Me Better [Official Audio].mp3": `To be young and in love in New York City (In New York City)
To not know who I am, but still know that I'm good long as you're here with me
To be drunk and in love in New York City (In New York City) \n
Midnight into morning coffee\n
Burning through the hours talking\n
Damn, I like me better when I'm with you\n
I like me better when I'm with you\n
I knew from the first time\n
I'd stay for a long time 'cause\n
I like me better when\n
I like me better when I'm with you\n
I don't know what it is, but I got that feeling (got that feeling)\n
Wakin' up in this bed next to you\n
Swear the room, yeah, got no ceiling\n
If we lay, let the day just pass us by\n
I might get to too much talking\n
I might have to tell you somethin'\n
I like me better when I'm with you\n
I like me better when I'm with you\n
I knew from the first time\n
I'd stay for a long time 'cause\n
I like me better when\n
I like me better when I'm with you\n
Stay awhile, stay awhile\n
Stay here with me\n
Stay awhile, stay awhile, oh\n
Stay awhile, stay awhile\n
Stay here with me\n
Lay here with me\n
Eh-eh, eh-eh, oh\n
I like me better when I'm with you (yes I do, yes I do babe)\n
I like me better when I'm with you (oh no)\n
I knew from the first time\n
I'd stay for a long time 'cause\n
I like me better when\n
I like me better when I'm with you\n
I'm with you\n`,

"music/ZAYN & Sia - Dusk Till Dawn (Lyrics).mp3": `[Verse 1: ZAYN] \n
Not tryna be indie\n
Not tryna be cool\n
Just tryna be in this\n
Tell me, are you too?\n
Can you feel where the wind is?\n
Can you feel it through\n
All of the windows\n
Inside this room?\n
\n
[Refrain: ZAYN]\n
'Cause I wanna touch you, baby\n
And I wanna feel you too\n
I wanna see the sun rise on your sins\n
Just me and you\n
\n
[Pre-Chorus: ZAYN & Sia, Sia]\n
Light it up, on the run\n
Let's make love tonight\n
Make it up, fall in love, try\n
(Baby, I'm right here)\n
\n
[Chorus: ZAYN & Sia]\n
But you'll never be alone\n
I'll be with you from dusk till dawn\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
I'll hold you when things go wrong\n
I'll be with you from dusk till dawn\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
\n
[Post-Chorus: ZAYN & Sia]\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
\n
[Verse 2: ZAYN]\n
We were shut like a jacket\n
So do your zip\n
We would roll down the rapids\n
To find a wave that fits\n
Can you feel where the wind is?\n
Can you feel it through\n
All of the windows\n
Inside this room?\n
\n
[Refrain: ZAYN & Sia]\n
'Cause I wanna touch you, baby\n
I wanna feel you too\n
I wanna see the sun rise on your sins\n
Just me and you\n
\n
[Pre-Chorus: ZAYN & Sia, Sia]\n
Light it up, on the run\n
Let's make love tonight\n
Make it up, fall in love, try\n
(Baby, I'm right here)\n
\n

[Chorus: ZAYN & Sia]\n
But you'll never be alone\n
I'll be with you from dusk till dawn\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
I'll hold you when things go wrong\n
I'll be with you from dusk till dawn\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
\n
[Bridge: ZAYN & Sia, ZAYN]\n
Girl, give love to your body\n
It's only you that can stop it\n
Girl, give love to your body\n
It's only you that can stop it\n
Girl, give love to your body\n
It's only you that can stop it\n
Girl, give love to your body\n
Girl, give love to your body\n
\n
[Chorus: ZAYN & Sia]\n
But you'll never be alone\n
I'll be with you from dusk till dawn\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
I'll hold you when things go wrong\n
I'll be with you from dusk till dawn\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n
\n

[Post-Chorus: ZAYN & Sia]\n
I'll be with you from dusk till dawn\n
Baby, I'm right here\n`,

"music/Halsey - Without Me (Lyrics).mp3": `[Verse 1]\n
Found you when your heart was broke\n
I filled your cup until it overflowed\n
Took it so far to keep you close (Keep you close)\n
I was afraid to leave you on your own (Ooh)\n
\n
[Pre-Chorus]\n
I said I'd catch you if you fall (Fall)\n
And if they laugh, then fuck 'em all (All)\n
And then I got you off your knees\n
Put you right back on your feet\n
Just so you could take advantage of me\n
\n
[Chorus]\n
Tell me, how's it feel sittin' up there?\n
Feelin' so high, but too far away to hold me\n
You know I'm the one who put you up there\n
Name in the sky, does it ever get lonely?\n
Thinkin' you could live without me\n
Thinkin' you could live without me\n
Baby, I'm the one who put you up there\n
I don't know why (Yeah, I don't know why)\n
Thinkin' you could live without me\n
Live without me\n
Baby, I'm the one who put you up there\n
I don't know why (I don't know why, yeah, yeah)\n
See Halsey Live\n



[Verse 2] \n
Gave love 'bout a hundred tries (Hundred tries)\n
Just runnin' from the demons in your mind\n
Then I took yours and made 'em mine (Mine)\n
I didn't notice 'cause my love was blind\n
\n
[Pre-Chorus]\n
Said I'd catch you if you fall (Fall)\n
And if they laugh, then fuck 'em all (All)\n
And then I got you off your knees\n
Put you right back on your feet\n
Just so you could take advantage of me\n
\n
[Chorus]\n
Tell me, how's it feel sittin' up there?\n
Feelin' so high, but too far away to hold me\n
You know I'm the one who put you up there\n
Name in the sky, does it ever get lonely?\n
Thinkin' you could live without me\n
Thinkin' you could live without me\n
Baby, I'm the one who put you up there\n
I don't know why (Yeah, I don't know why)\n
Thinkin' you could live without me\n
Live without me\n
Baby, I'm the one who put you up there\n
I don't know why, yeah\n

\n
[Bridge]\n
You don't have to say just what you did (What you did)\n
I already know (I know)\n
I had to go and find out from them (Oh-woah)\n
So tell me, how's it feel? (Oh-woah)\n
\n
[Chorus]\n
Tell me, how's it feel sittin' up there?\n
Feelin' so high, but too far away to hold me\n
You know I'm the one who put you up there\n
Name in the sky, does it ever get lonely?\n
Thinkin' you could live without me\n
Thinkin' you could live without me\n
Baby, I'm the one who put you up there\n
I don't know why (Yeah, I don't know why)\n`,

"music/Taylor swift - August.mp3": `[Verse 1]\n
Salt air, and the rust on your door\n
I never needed anything more\n
Whispers of "Are you sure?"\n
"Never have I ever before"\n
\n
[Chorus]\n
But I can see us lost in the memory\n
August slipped away into a moment in time\n
'Cause it was never mine\n
And I can see us twisted in bedsheets\n
August sipped away like a bottle of wine\n
'Cause you were never mine\n
\n
[Verse 2]\n
Your back beneath the sun\n
Wishin' I could write my name on it\n
Will you call when you're back at school?\n
I remember thinkin' I had you\n
\n
[Chorus]\n
But I can see us lost in the memory\n
August slipped away into a moment in time\n
'Cause it was never mine\n
And I can see us twisted in bedsheets\n
August sipped away like a bottle of wine\n
'Cause you were never mine\n
\n
[Bridge]\n
Back when we were still changin' for the better\n
Wanting was enough\n
For me, it was enough\n
To live for the hope of it all\n
Cancel plans just in case you'd call\n
And say, "Meet me behind the mall"\n
So much for summer love and saying "us"\n
'Cause you weren't mine to lose\n
You weren't mine to lose, no\n
\n
[Chorus]\n
But I can see us lost in the memory\n
August slipped away into a moment in time\n
'Cause it was never mine\n
And I can see us twisted in bedsheets\n
August sipped away like a bottle of wine\n
'Cause you were never mine\n
\n
[Outro]\n
'Cause you were never mine\n
Never mine\n
But do you remember?\n
Remember when I pulled up and said "Get in the car"\n
And then canceled my plans just in case you'd call?\n
Back when I was livin' for the hope of it all, for the hope of it all\n
"Meet me behind the mall"\n
(Remember when I pulled up and said "Get in the car")\n
(And then canceled my plans just in case you'd call?)\n
(Back when I was livin' for the hope of it all, for the hope of it all)\n
("Meet me behind the mall")\n
Remember when I pulled up and said "Get in the car"\n
And then canceled my plans just in case you'd call?\n
Back when I was livin' for the hope of it all (For the hope of it all)\n
For the hope of it all, for the hope of it all\n
(For the hope of it all, for the hope of it all)\n`,

"music/Chris Brown - Under The Influence (Lyrics).mp3": `Kido, Kido \n
K-K-Kido on the beat, better run it back\n
\n
[Verse 1]\n
Fuckin' Robitussin\n
I don't know why this shit got me lazy right now, yeah\n
Can't do Percocets or Molly (Molly)\n
I'm turnin' one, tryna live it up here right, right, right\n
\n
[Pre-Chorus]\n
Baby, you can\n
Ride it, ooh, yeah\n
Bring it over to my place\n
And you be like\n
"Baby, who cares?"\n
But I know you care\n
Bring it over to my place\n
\n
[Chorus]\n
You don't know what you did, did to me\n
Your body lightweight, speaks to me\n
I don't know what you did, did to me\n
Your body lightweight, speaks to me\n
\n
[Post-Chorus]\n
('Cane on it)\n
Yeah\n
Yeah (Yeah)\n
\n
[Verse 2]\n
I can make it hurricane on it ('Cane on it)\n
Hunnid bands, make it rain on it (Rain on it)\n
Tie it up, put a chain on it (Chain on it)\n
Make you tattoo my name on it (Name on it), oh\n
Make you cry like a baby, yeah\n
Let's GoPro and make a video, yeah (Yeah)\n
Make you cry like a baby, yeah\n
Let's GoPro and make a video (Video)\n
Oh, yeah-yeah-yeah-yeah\n
\n
[Pre-Chorus]\n
Baby, you can\n
Ride it, ooh, yeah\n
Bring it over to my place\n
And you be like\n
"Baby, who cares?"\n
But I know you care\n
Bring it over to my place\n
\n
[Chorus]\n
You don't know what you did, did to me\n
Your body lightweight, speaks to me\n
I don't know what you did, did to me\n
Your body lightweight, speaks to me\n
\n

[Post-Chorus]\n
('Cane on it)\n
('Cane on it)\n
('Cane on it)\n
\n
[Outro]\n
Baby, you can\n
Ride it, ooh, yeah\n
(Molly, Molly)\n
And you be like\n
"Baby, who cares?"\n
But I know you care\n
(Molly, Molly)\n`,

"music/The Weeknd - Cry For Me (Lyrics).mp3": 
`I can feel it \n
Girl, pick up your phone, I can′t believe it\n
I can feel my spirit slowly leaving\n
I can see myself and I'm not breathing, ah\n
I′m not breathing (I'm not breathing), slowly bleeding (bleeding)\n
I wish that I told you all my feelings (feelings)\n
I hope that I live life for a reason (reason)\n
But at least you'll play this song when I′m gone\n\n
chorus\n
And I hope you cry for me like I cry for you\n
Every night for you\n
Take it easy on me, baby\n
′Cause I tried with you, saw my life with you\n
End of time with you\n
Now we're strangers\n
And I hope that you still cry for me like I cried for you\n
Every night for you\n
I′ve been living with this lie, now I can't hide the truth\n
I can′t hide the truth\n
Girl, I'll cry for you\n
Girl, I′ll cry for you, ooh, yeah\n\n
verse\n
I can't see clear, I wash my fears\n
With whiskey tears\n
I disappear, don't interfere\n
The end is near\n
The crowd will scream, I block my ears\n
To stop the cheers\n
′Cause this stage took a toll, been faded on the floor\n
In this penthouse prison, I′m alone\n\n
chorus\n
And I hope you'll cry for me like I cry for you\n
Every night for you\n
Take it easy on me, baby\n
′Cause I tried with you, saw my life with you\n
End of time with you\n
Now we're strangers\n
And I hope that you still cry for me like I cried for you\n
Every night for you\n
I′ve been living with this lie, now I can't hide the truth\n
I can′t hide the truth (hide the truth)\n
Girl, I'll cry for you\n
Girl, I'll cry for you, ooh, yeah\n\n
bridge\n
Every time I hit the road, it takes a little piece of me\n
Kills me slowly (slowly)\n
When I needed you the most, you always gave me sympathy\n
Now you′re over me (over me)\n
Now you′re better on your own, it ain't a fuckin′ mystery\n
You've been showing me\n
Now I′ve been burning up my home, baby\n
I've been burning up my home\n\n
chorus\n
And I hope you cry for me like I cry for you\n
Every night for you\n
Take it easy on me, baby\n
′Cause I tried with you, saw my life with you\n
End of time with you\n
Now we're strangers\n
And I hope that you still cry for me like I cried for you\n
Every night for you\n
I've been living with this lie, now I can′t hide the truth\n
I can′t hide the truth\n
Girl, I'll cry for you\n
Girl, I′ll cry for you, ooh, yeah\n\n
outro\n
(Ooh, yeah)\n`,

"music/The Chainsmokers - Closer (Lyrics) ft. Halsey.mp3": `Hey, I was doing just fine before I met you \n
I drink too much and that's an issue, but I'm okay\n
Hey, you tell your friends it was nice to meet them\n
But I hope I never see them again\n
\n
I know it breaks your heart\n
Moved to the city in a broke down car\n
And four years, no calls\n
Now you're lookin' pretty in a hotel bar\n
And I-I-I can't stop\n
No, I-I-I can't stop\n
\n
So, baby, pull me closer in the backseat of your Rover\n
That I know you can't afford\n
Bite that tattoo on your shoulder\n
Pull the sheets right off the corner\n
Of that mattress that you stole\n
From your roommate back in Boulder\n
We ain't ever getting older\n
\n
We ain't ever getting older\n
We ain't ever getting older\n
\n
You look as good as the day I met you\n
I forget just why I left you, I was insane\n
Stay and play that blink-182 song\n
That we beat to death in Tucson, okay?\n
\n
I know it breaks your heart\n
Moved to the city in a broke down car\n
And four years, no call\n
Now I'm lookin' pretty in a hotel bar\n
And I-I-I can't stop\n
No, I-I-I can't stop\n
\n
So, baby, pull me closer in the backseat of your Rover\n
That I know you can't afford\n
Bite that tattoo on your shoulder\n
Pull the sheets right off the corner\n
Of that mattress that you stole\n
From your roommate back in Boulder\n
We ain't ever getting older\n
\n
We ain't ever getting older\n
We ain't ever getting older\n
\n
So, baby, pull me closer in the backseat of your Rover\n
That I know you can't afford\n
Bite that tattoo on your shoulder\n
Pull the sheets right off the corner\n
Of that mattress that you stole\n
From your roommate back in Boulder\n
We ain't ever getting older\n
\n
We ain't ever getting older (no, we ain't ever getting older)\n
We ain't ever getting older (no, we ain't ever getting older)\n
We ain't ever getting older (we ain't ever getting older)\n
We ain't ever getting older (no, we ain't ever getting older)\n
\n
We ain't ever getting older\n
No, we ain't ever getting older\n`,

"music/Post Malone - Sunflower (Lyrics) ft. Swae Lee.mp3": `Ayy, ayy, ayy, ayy (ooh) \n
Ooh, ooh, ooh, ohh (ooh)\n
Ayy, ayy\n
Ooh, ooh, ooh, ooh\n
\n
Needless to say, I keep a check\n
She was all bad-bad, nevertheless (yeah)\n
Callin’ it quits now, baby, I’m a wreck (wreck)\n
Crash at my place, baby, you’re a wreck (wreck)\n
Needless to say, I’m keepin’ a check\n
She was all bad-bad, nevertheless\n
Callin’ it quits now, baby, I’m a wreck\n
Crash at my place, baby, you’re a wreck\n
Thinkin’ in a bad way, losin’ your grip\n
Screamin’ at my face, baby don’t trip\n
Someone took a big L, don’t know how that felt\n
Lookin’ at you sideways, party on tilt\n
Ooh-ooh, some things you just can’t refuse\n
She wanna ride me like a cruise\n
And I’m not tryna lose\n
\n
Then you’re left in the dust\n
Unless I stuck by ya\n
You’re a sunflower\n
I think your love would be too much\n
Or you’ll be left in the dust\n
Unless I stuck by ya\n
You’re the sunflower\n
You’re the sunflower\n
\n
Every time I’m leavin’ on ya\n
You don’t make it easy, no, no\n
Wish I could be there for ya\n
Give me a reason to go\n
Every time I’m walkin’ out\n
I can hear you tellin’ me to turn around\n
Fightin’ for my trust and you won’t back down\n
Even if we gotta race, get off right now, oh\n
I know you’re scared of the unknown (known)\n
You don’t wanna be alone (alone)\n
I know I always come and go (and go)\n
But it’s out of my control\n
\n
And you’ll be left in the dust\n
Unless I stuck by ya\n
You’re a sunflower\n
I think your love would be too much\n
Or you’ll be left in the dust\n
Unless I stuck by ya\n
You’re the sunflower\n
You’re the sunflower\n
Yeah\n`,

"music/One Direction - Night Changes (Audio).mp3": `Going out tonight, \n
changes into something red\n
His mother doesn’t like\n
that kind of dress\n
Everything he never had\n
He’s showing off\n

\n
Driving too fast,\n
moon is breaking through his hair\n
He said it was something\n
that he won’t forget\n
Having no regrets is all\n
that he really wants\n

\n
We're only getting older baby\n
And I’ve been thinking about you lately\n
Does it ever drive you crazy\n
Just how fast the night changes\n
Everything that you’ve ever dreamed of\n
Disappearing when you wake up\n
But there’s nothing to be afraid of\n
Even when the night changes\n
It will never change me and you\n

\n
Chasing his tonight, doubts\n
are running ‘round his head\n
She’s waiting,hides behind her cigarette\n
Heart is beating loud,\n
he doesn’t want it to stop\n
\n
Moving too fast, moon\n
is lighting up his skin\n
He’s falling, doesn’t even know it yet\n
Having no regrets is all\n
that he really wants\n
\n

We're only getting older baby\n
And I’ve been thinking about you lately\n
Does it ever drive you crazy\n
Just how fast the night changes\n
Everything that you’ve ever dreamed of\n
Disappearing when you wake up\n
But there’s nothing to be afraid of\n
Even when the night changes\n
\n
It will never change me and you\n
\n

Going out tonight, changes\n
into something red\n
His mother doesn’t like\n
that kind of dress\n
Reminds his of the missing\n
piece of innocence he lost\n
\n

We're only getting older baby\n
And I’ve been thinking about you lately\n
Does it ever drive you crazy\n
Just how fast the night changes\n`,

"music/Lauv - I Like Me Better [Official Audio].mp3": ``,

"music/Lauv - I Like Me Better [Official Audio].mp3": ``,

"music/Lauv - I Like Me Better [Official Audio].mp3": ``,

"music/Lauv - I Like Me Better [Official Audio].mp3": ``,
};


// Utility functions
function createUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random()*16|0, v= c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

function saveProfiles() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

function loadProfiles() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try { return JSON.parse(data); } catch {}
  }
  return [{ id: createUUID(), name: "MyMusic-User", img: DEFAULT_PROFILE_IMAGE, playlist: [] }];
}
// ==== Render Profiles ====
function renderProfiles() {
  // Hide search nav
  searchNavItem.classList.add('hidden');
  setTimeout(() => searchNavItem.classList.remove('hidden'), 3000);

  searchNavItem.style.display = 'none';
  document.body.classList.add('profile-view');
  document.body.classList.remove('playlist-view');
  profileGrid.innerHTML = '';
  profiles.forEach((profile, index) => {
    const imgSrc = profile.img || DEFAULT_PROFILE_IMAGE;
    const card = document.createElement('div');
    card.className = 'profile-card fade-in';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
  <img src="${imgSrc}" alt="${profile.name} Profile Picture" />
  <div class="profile-name">${profile.name}</div>
  <div class="edit-profile-pic" title="Edit Profile">✎</div>
  ${profiles.length > 1 ? `<button class="delete-profile-btn">Delete</button>` : ''}
`;


    card.onclick = e => {
      if (e.target.classList.contains('edit-profile-pic') || e.target.classList.contains('delete-profile-btn')) return;
      openPlaylist(profile.id);
    };
    card.querySelector('.edit-profile-pic').onclick = e => {
      e.stopPropagation();
      openProfileModal(true, profile.id);
    };
    const deleteBtn = card.querySelector('.delete-profile-btn');
    if (deleteBtn) deleteBtn.onclick = e => {
      e.stopPropagation();
      deleteProfile(profile.id);
    };
    
    profileGrid.appendChild(card);
  });
  mainFooter.classList.add('hidden');
}

// ==== Open Playlist for selected profile ====
function openPlaylist(id) {
  // Save current profile player state before switching
  if (currentProfileObj) {
    currentProfileObj.playerState = {
      trackIndex: currentTrackIndex,
      currentTime: audioPlayer.currentTime,
      isPlaying: !audioPlayer.paused
    };
    saveProfiles();
  }

  history.pushState({ page: 'playlist' }, 'Playlist');
  searchNavItem.style.display = 'block';
  const p = profiles.find(x => x.id === id);
  if (!p) return;

  currentProfileObj = p;
  playlistTitle.textContent = `${p.name}'s Playlist`;
  profilesSection.classList.remove('show-profiles');

  setTimeout(() => {
    profilesSection.style.display = 'none';
    playlistSection.style.display = 'block';
    playlistSection.classList.remove('show-playlist');
    setTimeout(() => playlistSection.classList.add('show-playlist'), 50);
    document.body.classList.remove('profile-view');
    document.body.classList.add('playlist-view');
    playerBar.classList.remove('hidden');
    mainFooter.classList.remove('hidden');

    if (p.playlist.length === 0) {
      openCatalogueModal();
    } else {
      renderPlaylist(p);
    }

    // Load this profile's saved playerState
    if (p.playerState && p.playerState.trackIndex >= 0 && p.playerState.trackIndex < p.playlist.length) {
      currentTrackIndex = p.playerState.trackIndex;
      loadTrack(currentTrackIndex, false); // load but do NOT auto-play
      audioPlayer.currentTime = p.playerState.currentTime || 0;
      if (p.playerState.isPlaying) {
        audioPlayer.play().catch(() => {});
      }
    } else {
      // No saved state → reset player
      audioPlayer.pause();
      audioPlayer.src = '';
      nowPlaying.textContent = 'Not Playing';
      document.getElementById('currentCoverArt').src = 'images/blankcover.jpg';
      document.getElementById('currentSongTitle').textContent = '';
      resetPlayerBar();
      currentTrackIndex = -1;
      highlightActiveCard();
    }
  }, 400);
}

// ==== Render Playlist ====
function renderPlaylist(p) {
  songGrid.innerHTML = '';
  p.playlist.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'song-card fade-in';
    card.style.position = 'relative';
    card.style.animationDelay = `${i * 0.08}s`;
    card.setAttribute('data-src', s.src);
    card.innerHTML = `
      <img src="${s.img}" alt="${s.title}" class="song-img">
      <div class="song-title">${s.title}</div>
      <button class="song-options"><i class="fa-solid fa-ellipsis-vertical"></i></button>
      <div class="song-options-menu">
        <button class="play-next">Play next</button>
        <button class="remove-song">Remove from list</button>
      </div>
    `;
    card.onclick = (e) => {
      if (e.target.closest('.song-options') || e.target.closest('.song-options-menu')) return;
      currentTrackIndex = i;
      loadTrack(i);
    };
    songGrid.appendChild(card);
  });

  songCards = document.querySelectorAll('.song-card');
  // Attach menu events
  songCards.forEach((card, index) => {
    const optionsBtn = card.querySelector('.song-options');
    const menu = card.querySelector('.song-options-menu');
    optionsBtn.onclick = e => {
      e.stopPropagation();
      document.querySelectorAll('.song-options-menu').forEach(m => m.style.display = 'none');
      menu.style.display = 'flex';
    };
    menu.querySelector('.play-next').onclick = e => {
      e.stopPropagation();
      const song = currentProfileObj.playlist.splice(index, 1)[0];
      currentProfileObj.playlist.splice(currentTrackIndex + 1, 0, song);
      saveProfiles();
      renderPlaylist(currentProfileObj);
    };
    menu.querySelector('.remove-song').onclick = e => {
      e.stopPropagation();
      currentProfileObj.playlist.splice(index, 1);
      saveProfiles();
      renderPlaylist(currentProfileObj);
    };
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.song-options-menu').forEach(m => m.style.display = 'none');
  });
  highlightActiveCard();
}

// Highlight the active song card
function highlightActiveCard() {
  songCards.forEach((card, index) => {
    const titleFooter = card.querySelector('.song-title');
    if (index === currentTrackIndex) {
      card.classList.add('active');
      if (titleFooter) {
        titleFooter.style.background = '#1DB954';
        titleFooter.style.color = '#ffffff';
        titleFooter.style.fontWeight = 'bold';
      }
    } else {
      card.classList.remove('active');
      if (titleFooter) {
        titleFooter.style.background = '#181818';
        titleFooter.style.color = '#ffffff';
        titleFooter.style.fontWeight = '500';
      }
    }
  });
}
// Catalogue open/close and rendering
let catalogueOpen = false;

function openCatalogueModal() {
  catalogueModal.classList.remove('hidden');
  // Use a small timeout to allow CSS transition to occur
  setTimeout(() => {
    catalogueModal.classList.add('active');
  }, 10);
  catalogueSearchInput.value = '';
  renderCatalogueList(catalogueSongs);
  catalogueOpen = true;
}

function closeCatalogueModal() {
  catalogueModal.classList.remove('active');
  // Wait for the CSS transition before hiding completely
  setTimeout(() => {
    catalogueModal.classList.add('hidden');
    catalogueModal.style.display = 'none';
  }, 300); // match the CSS transition duration
  catalogueOpen = false;
}


function renderCatalogueList(list) {
  catalogueList.innerHTML = ''; // Clear current list

  list.forEach(song => {
    const actualIndex = catalogueSongs.indexOf(song);
    const inPlaylist = currentProfileObj?.playlist.some(plSong => plSong.src === song.src);

    const item = document.createElement('label');
    item.style.display = 'flex';
    item.style.alignItems = 'center';
    item.style.padding = '8px 12px';
    item.style.cursor = 'pointer';
    item.style.gap = '12px';

    // Use real HTML tags here (unescaped)
    item.innerHTML = `
      <input type="checkbox" value="${actualIndex}" ${inPlaylist ? 'checked' : ''}>
      <img src="${song.img}" alt="${song.title}" style="width:40px;height:40px;border-radius:4px;object-fit:cover;">
      <span style="font-size:16px;color:#fff;">${song.title}</span>
    `;

    const checkbox = item.querySelector('input');
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        if (!currentProfileObj.playlist.some(plSong => plSong.src === song.src)) {
          currentProfileObj.playlist.push(song);
        }
      } else {
        currentProfileObj.playlist = currentProfileObj.playlist.filter(plSong => plSong.src !== song.src);
      }
      saveProfiles();
      renderPlaylist(currentProfileObj);
    });

    catalogueList.appendChild(item);
  });
}

// Event listeners for catalogue buttons and search input
document.addEventListener('DOMContentLoaded', () => {
  openCatalogueBtn?.addEventListener('click', () => {
    if (!currentProfileObj) {
      alert('Please select a profile first.');
      return;
    }
    if (catalogueModal.classList.contains('active')) {
      closeCatalogueModal();
    } else {
      openCatalogueModal();
    }
  });

  addSelectedSongsBtn?.addEventListener('click', () => {
    closeCatalogueModal();
  });

  cancelCatalogueBtn?.addEventListener('click', () => {
    closeCatalogueModal();
    if (currentProfileObj && currentProfileObj.playlist.length === 0) backToProfilesBtn.click();
  });

  catalogueSearchInput?.addEventListener('input', () => {
    const query = catalogueSearchInput.value.toLowerCase();
    const filteredSongs = catalogueSongs.filter(song => song.title.toLowerCase().includes(query));
    renderCatalogueList(filteredSongs);
  });
});
// === Profile modal logic ===
function deleteProfile(id) {
  if (confirm("Delete profile?")) {
    profiles = profiles.filter(p => p.id !== id);
    saveProfiles();
    renderProfiles();
  }
}

function openProfileModal(edit = false, id = null) {
  console.log(`openProfileModal called. edit=${edit} id=${id}`);
  editingProfileId = edit ? id : null;
  profileForm.reset();
  profileImagePreview.src = DEFAULT_PROFILE_IMAGE;
  if (edit) {
    const p = profiles.find(x => x.id === id);
    if (p) {
      console.log('Editing profile:', p);
      profileNameInput.value = p.name;
      profileImagePreview.src = p.img || DEFAULT_PROFILE_IMAGE;
    }
  }
  profileModal.classList.remove('hidden');
  profileModal.classList.add('active');
}

cancelProfileBtn.onclick = () => {
  profileModal.classList.add('hidden');
  profileModal.classList.remove('active');
};


profileImageInput.onchange = () => {
  const f = profileImageInput.files[0];
  if (f) {
    const r = new FileReader();
    r.onload = e => profileImagePreview.src = e.target.result;
    r.readAsDataURL(f);
  }
};

profileForm.onsubmit = e => {
  e.preventDefault();
  const name = profileNameInput.value.trim();
  let img = profileImagePreview.src || DEFAULT_PROFILE_IMAGE;

  if (img.includes('blank') || img.includes('default-profile.png')) {
    img = DEFAULT_PROFILE_IMAGE;
  }

  if (editingProfileId) {
    const prof = profiles.find(p => p.id === editingProfileId);
    if (prof) {
      prof.name = name;
      prof.img = img;
    }
  } else {
    profiles.push({
      id: createUUID(),
      name,
      img,
      playlist: []
    });
  }
  saveProfiles();
  renderProfiles();

  // CLOSE THE MODAL PROPERLY:
  profileModal.classList.add('hidden');
  profileModal.classList.remove('active');
};


addProfileBtn.onclick = () => openProfileModal();
// === Player controls ===
function resetPlayerBar() {
  seekBar.value = 0;
  currentTimeEl.textContent = "0:00";
  totalDurationEl.textContent = "0:00";
  seekBar.style.background = "linear-gradient(to right,#1DB954 0%,#404040 0%)";
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function loadTrack(index, auto = true) {
  const card = songCards[index];
  if (!card) return;
  currentTrackIndex = index;
  highlightActiveCard();

  const songSrc = card.getAttribute('data-src');
  const titleText = card.querySelector('.song-title').textContent;
  audioPlayer.src = songSrc;
  resetPlayerBar();
  if (auto) audioPlayer.play();

  lyricsTitle.textContent = titleText;
  lyricsText.textContent = lyricsDB[songSrc] || "No lyrics available.";

  // If lyrics modal is open, scroll to top for new song
  if (lyricsOpen) {
    lyricsText.scrollTop = 0;
  }

  const coverImg = card.querySelector('img');
  document.getElementById('currentCoverArt').src = coverImg ? coverImg.src : "images/blankcover.jpg";
  document.getElementById('currentSongTitle').textContent = titleText;

  // Update Media Session metadata
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: titleText,
      artist: currentProfileObj?.name || '',
      artwork: [{
        src: coverImg ? coverImg.src : 'images/blankcover.jpg',
        sizes: '512x512',
        type: 'image/jpeg'
      }]
    });
  }
}

audioPlayer.onloadedmetadata = () => totalDurationEl.textContent = formatTime(audioPlayer.duration);

playPauseBtn.onclick = () => audioPlayer.paused ? audioPlayer.play() : audioPlayer.pause();

audioPlayer.onplay = () => {
  const icon = playPauseBtn.querySelector('i');
  if (icon) {
    icon.classList.remove('fa-play');
    icon.classList.add('fa-pause');
  }
};

audioPlayer.onpause = () => {
  const icon = playPauseBtn.querySelector('i');
  if (icon) {
    icon.classList.remove('fa-pause');
    icon.classList.add('fa-play');
  }
};

nextBtn.onclick = () => {
  currentTrackIndex = isShuffle ?
    Math.floor(Math.random() * songCards.length) :
    (currentTrackIndex + 1) % songCards.length;
  loadTrack(currentTrackIndex);
};

prevBtn.onclick = () => {
  currentTrackIndex = isShuffle ?
    Math.floor(Math.random() * songCards.length) :
    (currentTrackIndex - 1 + songCards.length) % songCards.length;
  loadTrack(currentTrackIndex);
};

repeatBtn.onclick = () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle('active', isRepeat);
};

shuffleBtn.onclick = () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle('active', isShuffle);
};

audioPlayer.onended = () => {
  isRepeat ? loadTrack(currentTrackIndex) : nextBtn.click();
};

audioPlayer.ontimeupdate = () => {
  if (!audioPlayer.duration) return;
  const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  seekBar.value = pct;
  currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  totalDurationEl.textContent = formatTime(audioPlayer.duration);
  seekBar.style.background = `linear-gradient(to right,#1DB954 ${pct}%,#404040 ${pct}%)`;

  savePlayerState();
};

seekBar.oninput = () => {
  if (audioPlayer.duration) {
    audioPlayer.currentTime = (seekBar.value / 100) * audioPlayer.duration;
    seekBar.style.background = `linear-gradient(to right,#1DB954 ${seekBar.value}%,#404040 ${seekBar.value}%)`;
  }
};

volumeBar.oninput = () => {
  audioPlayer.volume = volumeBar.value / 100;
  volumeIcon.innerHTML = audioPlayer.volume === 0 ?
    '<i class="fa-solid fa-volume-xmark"></i>' :
    '<i class="fa-solid fa-volume-high"></i>';
  if (audioPlayer.volume > 0) lastVolume = audioPlayer.volume;
  volumeBar.style.background = `linear-gradient(to right,#1DB954 ${volumeBar.value}%,#404040 ${volumeBar.value}%)`;
};

volumeIcon.onclick = () => {
  if (audioPlayer.volume > 0) {
    lastVolume = audioPlayer.volume;
    audioPlayer.volume = 0;
    volumeBar.value = 0;
    volumeIcon.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
  } else {
    audioPlayer.volume = lastVolume || 0.8;
    volumeBar.value = Math.round(audioPlayer.volume * 100);
    volumeIcon.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
  }
  volumeBar.style.background = `linear-gradient(to right,#1DB954 ${volumeBar.value}%,#404040 ${volumeBar.value}%)`;
};
// === Bluetooth/Headset Media Button Support ===
if ('mediaSession' in navigator) {
  navigator.mediaSession.setActionHandler('play', () => { audioPlayer.play(); });
  navigator.mediaSession.setActionHandler('pause', () => { audioPlayer.pause(); });
  navigator.mediaSession.setActionHandler('previoustrack', () => { prevBtn.click(); });
  navigator.mediaSession.setActionHandler('nexttrack', () => { nextBtn.click(); });

  navigator.mediaSession.setActionHandler('previoustrack', () => {
    if (audioPlayer.currentTime > 3) {
      audioPlayer.currentTime = 0;
      audioPlayer.play();
    } else {
      prevBtn.click();
    }
  });

  // Stop handler - pauses and resets
  navigator.mediaSession.setActionHandler('stop', () => {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
  });

  navigator.mediaSession.setActionHandler('seekbackward', (details) => {
    audioPlayer.currentTime = Math.max(audioPlayer.currentTime - (details.seekOffset || 10), 0);
  });

  navigator.mediaSession.setActionHandler('seekforward', (details) => {
    audioPlayer.currentTime = Math.min(audioPlayer.currentTime + (details.seekOffset || 10), audioPlayer.duration);
  });
}

// === Lyrics modal toggle with Close Button & Transition ===
let lyricsOpen = false;

lyricsBtn.onclick = () => {
  lyricsOpen = !lyricsOpen;
  if (lyricsOpen) {
    lyricsModal.classList.add('active');
    lyricsModal.classList.remove('closing');
  } else {
    closeLyricsWithAnimation();
  }
};

if (closeLyricsBtn) {
  closeLyricsBtn.onclick = () => {
    if (lyricsOpen) closeLyricsWithAnimation();
  };
}

// Close lyrics modal on clicking outside content
window.addEventListener('click', e => {
  if (lyricsOpen && e.target === lyricsModal) {
    closeLyricsWithAnimation();
  }
});

function closeLyricsWithAnimation() {
  lyricsModal.classList.add('closing');
  setTimeout(() => {
    lyricsModal.classList.remove('active', 'closing');
    lyricsOpen = false;
  }, 400); // match CSS transition time
}

// === Search overlay toggle ===
searchToggle.onclick = e => {
  e.preventDefault();
  const isOpen = searchOverlay.style.display === 'block';
  searchOverlay.style.display = isOpen ? 'none' : 'block';
  if (!isOpen) {
    searchInput.focus();
  } else {
    searchInput.value = '';
    searchResults.innerHTML = '';
  }
};

document.addEventListener('click', e => {
  if (searchOverlay.style.display === 'block') {
    const isClickInside = searchOverlay.contains(e.target) || e.target === searchToggle;
    if (!isClickInside) {
      searchOverlay.style.display = 'none';
      searchInput.value = '';
      searchResults.innerHTML = '';
    }
  }
});

// Search input event - filter catalogue songs and show results
searchInput.oninput = () => {
  const query = searchInput.value.toLowerCase();
  searchResults.innerHTML = '';
  if (!query.trim() || playlistSection.style.display !== 'block') return;

  const matchingSongs = catalogueSongs.filter(song =>
    song.title.toLowerCase().includes(query)
  );

  matchingSongs.forEach(song => {
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.padding = '8px 12px';
    div.style.cursor = 'pointer';
    div.style.gap = '14px';

    const img = document.createElement('img');
    img.src = song.img;
    img.alt = song.title;
    img.style.width = '38px';
    img.style.height = '38px';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '5px';
    img.style.flexShrink = '0';

    const span = document.createElement('span');
    span.textContent = song.title;
    span.style.fontSize = '16px';
    span.style.color = '#fff';

    div.appendChild(img);
    div.appendChild(span);

    div.onclick = () => {
      let foundIndex = -1;
      songCards.forEach((card, idx) => {
        if (card.getAttribute('data-src') === song.src) {
          foundIndex = idx;
        }
      });

      if (foundIndex !== -1) {
        loadTrack(foundIndex);
        searchOverlay.style.display = 'none';
        searchInput.value = '';
        searchResults.innerHTML = '';
      } else {
        alert('This song is not in this playlist. Add it first!');
      }
    };

    searchResults.appendChild(div);
  });
};

// === Save and restore player state ===
function savePlayerState() {
  if (!currentProfileObj || currentTrackIndex < 0) return;
  const state = {
    profileId: currentProfileObj.id,
    trackIndex: currentTrackIndex,
    currentTime: audioPlayer.currentTime,
    isPlaying: !audioPlayer.paused
  };
  localStorage.setItem('lastPlayerState', JSON.stringify(state));
}

function restorePlayerState() {
  const saved = localStorage.getItem('lastPlayerState');
  if (!saved) return;

  const { profileId, trackIndex, currentTime, isPlaying } = JSON.parse(saved);

  const profile = profiles.find(p => p.id === profileId);
  if (!profile) return;

  currentProfileObj = profile;
  renderPlaylist(profile);

  loadTrack(trackIndex, false);
  audioPlayer.currentTime = currentTime || 0;

  if (isPlaying) {
    audioPlayer.play().catch(() => {});
  }
}

// Save player state on page unload
window.addEventListener("beforeunload", savePlayerState);
// Update the width of the buffer bar as the audio loads
function updateBufferBar() {
  if (!audioPlayer.duration) return;

  let bufferedEnd = 0;
  if (audioPlayer.buffered.length > 0) {
    bufferedEnd = audioPlayer.buffered.end(audioPlayer.buffered.length - 1);
  }

  const bufferedPercent = (bufferedEnd / audioPlayer.duration) * 100;

  if (bufferBar) {
    bufferBar.style.background = `linear-gradient(to right, #999 ${bufferedPercent}%, #404040 ${bufferedPercent}%)`;
  }
}

audioPlayer.addEventListener('progress', updateBufferBar);
audioPlayer.addEventListener('loadedmetadata', updateBufferBar);
audioPlayer.addEventListener('seeked', updateBufferBar);
setInterval(updateBufferBar, 500);  // Optional smooth updates

backToProfilesBtn.onclick = () => {
  playlistSection.classList.remove('show-playlist');
  setTimeout(() => {
    playlistSection.style.display = 'none';
    profilesSection.style.display = 'block';
    profilesSection.classList.remove('show-profiles');
    setTimeout(() => profilesSection.classList.add('show-profiles'), 50);
    playerBar.classList.add('hidden');
    mainFooter.classList.add('hidden');
    audioPlayer.pause();
    nowPlaying.textContent = 'Not Playing';
    renderProfiles();
    searchNavItem.classList.add('hidden');
  }, 400);
};

// Detect mobile user agent and adapt UI
function setMobileMode() {
  if (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    document.body.classList.add('force-mobile');
  } else {
    document.body.classList.remove('force-mobile');
  }
}

window.addEventListener('resize', setMobileMode);
window.addEventListener('orientationchange', setMobileMode);
setMobileMode();

// Keyboard shortcuts listener
window.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;

    switch (e.code) {
      case 'KeyM': // M key mute/unmute
        e.preventDefault();
        if (audioPlayer.volume > 0) {
          lastVolume = audioPlayer.volume;
          audioPlayer.volume = 0;
          volumeBar.value = 0;
          volumeIcon.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        } else {
          audioPlayer.volume = lastVolume || 0.8;
          volumeBar.value = Math.round(audioPlayer.volume * 100);
          volumeIcon.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        }
        volumeBar.style.background = `linear-gradient(to right,#1DB954 ${volumeBar.value}%,#404040 ${volumeBar.value}%)`;
        break;

      case 'KeyC': // C key toggle lyrics modal
        e.preventDefault();
        if (lyricsOpen) {
          lyricsModal.classList.add('closing');
          setTimeout(() => {
            lyricsModal.classList.remove('active', 'closing');
            lyricsOpen = false;
          }, 400);
        } else {
          lyricsModal.classList.add('active');
          lyricsModal.classList.remove('closing');
          lyricsOpen = true;
        }
        break;
    }
  });
});

// Initialize app and restore last player state
function initializeApp() {
  renderProfiles();
  playerBar.classList.add('hidden');
  mainFooter.classList.add('hidden');
  audioPlayer.volume = 0.8;
  volumeBar.value = 80;
  volumeBar.style.background = `linear-gradient(to right,#1DB954 ${volumeBar.value}%,#404040 ${volumeBar.value}%)`;
  document.body.classList.add('fade-init');
  window.addEventListener('load', () => {
    document.body.classList.add('fade-show');
    setTimeout(() => profilesSection.classList.add('show-profiles'), 20);
  });
  window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page === 'profiles') {
      playlistSection.classList.remove('show-playlist');
      setTimeout(() => {
        playlistSection.style.display = 'none';
        profilesSection.style.display = 'block';
        profilesSection.classList.remove('show-profiles');
        setTimeout(() => profilesSection.classList.add('show-profiles'), 50);
        playerBar.classList.add('hidden');
        mainFooter.classList.add('hidden');
        audioPlayer.pause();
        nowPlaying.textContent = 'Not Playing';
        renderProfiles();
        searchNavItem.classList.add('hidden');
      }, 400);
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  document.addEventListener('keydown', (e) => {
    // Ignore if typing in input or textarea
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;

    switch (e.code) {
      case 'Space': // Spacebar toggles play/pause
        e.preventDefault();
        if (audioPlayer.paused) {
          audioPlayer.play();
        } else {
          audioPlayer.pause();
        }
        break;

      case 'ArrowLeft': // Left arrow rewind 10s
        e.preventDefault();
        audioPlayer.currentTime = Math.max(audioPlayer.currentTime - 10, 0);
        break;

      case 'ArrowRight': // Right arrow forward 10s
        e.preventDefault();
        audioPlayer.currentTime = Math.min(audioPlayer.currentTime + 10, audioPlayer.duration);
        break;

      case 'ArrowUp': // Up arrow increase volume by 10%
        e.preventDefault();
        audioPlayer.volume = Math.min(audioPlayer.volume + 0.1, 1);
        volumeBar.value = Math.round(audioPlayer.volume * 100);
        volumeBar.style.background = `linear-gradient(to right,#1DB954 ${volumeBar.value}%,#404040 ${volumeBar.value}%)`;
        volumeIcon.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
        lastVolume = audioPlayer.volume;
        break;

      case 'ArrowDown': // Down arrow decrease volume by 10%
        e.preventDefault();
        audioPlayer.volume = Math.max(audioPlayer.volume - 0.1, 0);
        volumeBar.value = Math.round(audioPlayer.volume * 100);
        volumeBar.style.background = `linear-gradient(to right,#1DB954 ${volumeBar.value}%,#404040 ${volumeBar.value}%)`;
        if (audioPlayer.volume === 0) {
          volumeIcon.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
        } else {
          volumeIcon.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
          lastVolume = audioPlayer.volume;
        }
        break;

        case 'KeyM':
          e.preventDefault();
          console.log('Mute toggle triggered');
          // mute toggle logic...
          break;
        
        case 'KeyC':
          e.preventDefault();
          console.log('Lyrics toggle triggered');
          // lyrics toggle logic...
          break;
        

        case 'KeyC': // C key toggle lyrics modal
        e.preventDefault();
        if (lyricsOpen) {
          lyricsModal.classList.add('closing');
          setTimeout(() => {
            lyricsModal.classList.remove('active', 'closing');
            lyricsOpen = false;
          }, 400); // match your CSS transition duration
        } else {
          lyricsModal.classList.add('active');
          lyricsModal.classList.remove('closing');
          lyricsOpen = true;
        }
        break;

      // Add other shortcuts here if needed
    }
  });
});
function resetShufflePool() {
  if (!currentProfileObj || !currentProfileObj.playlist) return;
  shufflePool = [...Array(currentProfileObj.playlist.length).keys()];
  // Remove currentTrackIndex so the current song is not immediately repeated if 'next' is called
  if (currentTrackIndex !== -1) {
    shufflePool = shufflePool.filter(i => i !== currentTrackIndex);
  }
}
shuffleBtn.onclick = () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle('active', isShuffle);
  if (isShuffle) {
    resetShufflePool();
  }
};
if (isShuffle) {
  if (shufflePool.length === 0) resetShufflePool();
  if (shufflePool.length > 0) {
    const randomIdx = Math.floor(Math.random() * shufflePool.length);
    currentTrackIndex = shufflePool.splice(randomIdx, 1)[0];
  } else {
    // fallback: if pool is somehow still empty
    currentTrackIndex = Math.floor(Math.random() * songCards.length);
  }
} else {
  currentTrackIndex = (currentTrackIndex + 1) % songCards.length;
}


// Start the app & restore state
initializeApp();
restorePlayerState();
