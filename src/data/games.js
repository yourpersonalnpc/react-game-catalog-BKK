/* co najmniej 10 gier w tablicy games,
uzupełnienie informacji o grach,
grafiki do gier,
taka sama struktura każdego obiektu (id, title, genre, price, year, description, image).
cena podana w złotych, data oraz cena uznajmy za stale na przestrzeni dni/tygodni
zdjecia pobrane z https://www.google.com/?hl=pl
rating ze strony https://www.metacritic.com/
*/


export const games = [
  {
    id: 1,
    title: "The Witcher 3: Wild Hunt - Remastered",
    genre: "RPG",
    price: 99.99,
    year: 2015,
    description:
      "Gra RPG z otwartym światem, w której wcielasz się w wiedźmina Geralta z Rivii.",
    image: "/images/wiedzmin.png",
    rating:99

  },
  {
    id: 2,
    title: "Portal 2",
    genre: "Logiczna",
    price: 39.99,
    year: 2011,
    description:
      "Gra logiczna, w której rozwiązujesz zagadki za pomocą portali.",
    image: "/images/portal.jpg",
    rating: 99
  },
  { 
    id:3,
    title: "Cyberpunk 2077",
    genre:" Action RPG" ,
    price: 209.99,
    year: 2020,
    description:"Fabularna gra akcji z otwartym światem, w której wcielasz się w najemnika V walczącego o przetrwanie w futurystycznej metropolii Night City.",
    image:"/images/cp2077.jpg",
    rating: 86

  },
   { 
    id:4,
    title: "Far Cry 5",
    genre:"FPS i akcja" ,
    price: 299.99,
    year: 2018,
    description:"Pierwszoosobowa strzelanka akcji z otwartym światem, w której wcielasz się w zastępcę szeryfa walczącego z fanatycznym kultem w amerykańskim stanie Montana.",
    image:"/images/far.jpg",
    rating: 81

  },
   { 
    id:5,
    title:"Grand Theft Auto V",
    genre:"Przygodowa gra akcji z otwartym światem" ,
    price: 95.99,
    year: 2013,
    description:"Przygodowa gra akcji z otwartym światem, w której wcielasz się w trzech przestępców planujących zuchwałe napady w słonecznej metropolii Los Santos.",
    image:"/images/gta.jpg",
    rating: 97

  },
   { 
    id:6,
    title: "GTA VI",
    genre:"Przygodowa gra akcji z elementami strzelanki i otwartego świata" ,
    price: 429.00,
    year: 2026,
    description:"Przygodowa gra akcji z otwartym światem, w której wcielasz się w parę przestępców — Lucię i Jasona — walczących o lepsze życie w skąpanym w słońcu stanie Leonida oraz neonowym Vice City.",
    image:"/images/gta6.jpg",
    rating: 99

  },
   { 
    id:7,
    title: "Ghost of Tsushima",
    genre:"Przygodowa gra akcji w otwartym świecie " ,
    price:169.99,
    year: 2020,
    description:"Przygodowa gra akcji z otwartym światem, w której wcielasz się w samuraja Jina Sakaia, walczącego o wolność swojego ludu w rozdartej wojną, malowniczej feudalnej Japonii na wyspie Cuszima.",
    image:"/images/ghost.jpg",
    rating: 83

  },
   { 
    id:8,
    title: "Dark Deception",
    genre:"Zręcznościowa gra arcade horror z widokiem z pierwszej osoby" ,
    price: 85.50  ,
    year: 2018,
    description:"Wcielasz się w uwięzionego w zaświatach Douga Housera, walczącego o drugą szansę na życie poprzez ucieczkę przed przerażającymi potworami i zbieranie odłamków dusz w mrocznych, koszmarnych labiryntach.",
    image:"/images/dark.jpg",
    rating: 72

  },
   { 
    id:9,
    title: "Path of Exile",
    genre:"Darmowa gra z gatunku fabularnych gier akcji (Action RPG / ARPG) typu hack'n'slash" ,
    price:0,
    year: 2013,
    description:"Wcielasz się w wygnańca wyrzuconego na brzeg przeklętego kontynentu Wraeclast, walczącego o przetrwanie i potęgę poprzez eksplorację pełnych potworów krain oraz rozwijanie postaci za pomocą rozbudowanego systemu umiejętności i łupów.",
    image:"/images/path.jpg",
    rating: 86

  },
   { 
    id:10,
    title: "Minecraft",
    genre:"Gra sandboksowa oraz survivalowa z otwartym światem, łącząca elementy przygodowe i konstrukcyjne" ,
    price: 80,
    year: 2009,
    description:"Wcielasz się w odkrywcę w nieskończonej, zbudowanej z sześciennych bloków krainie, walczącego o przetrwanie i realizującego własne wizje poprzez wydobywanie surowców, wznoszenie budowli oraz odpieranie nocnych potworów.",
    image:"/images/mine.jpg",
    rating: 93

  },

   { 
    id:11,
    title: "EA FC 27",
    genre:"Symulator piłki nożnej" ,
    price:309.99,
    year: 2026,
    description:"Symulator piłki nożnej, w którym wcielasz się w menedżera, zawodnika lub tworzysz własny zespół marzeń, walczącego o najwyższe trofea i sportową chwałę na najbardziej prestiżowych, licencjonowanych stadionach świata.",
    image:"/images/ea.jpg",
    rating: 74

  },
   { 
    id:12,
    title: "Counter-Strike 2",
    genre:"Wieloosobowa strzelanka pierwszoosobowa FPS oraz strzelanka taktyczna" ,
    price:0,
    year: 2023,
    description:"Taktyczna strzelanka pierwszoosobowa, w której wcielasz się w operatora elitarnych jednostek antyterrorystycznych lub terrorystów, walczącego o zwycięstwo w dynamicznych, drużynowych starciach opartych na precyzji, strategii i ekonomii na kultowych mapach całego świata.",
    image:"/images/cs.webp",
    rating: 82

  },
   { 
    id:13,
    title: "League of Legends",
    genre:"Multiplayer online battle arena, Fabularna gra akcji" ,
    price:0,
    year: 2009,
    description:"Wcielasz się w potężnego przywoływacza kontrolującego jednego z ponad stu unikalnych bohaterów, walczącego o dominację i zniszczenie wrogiego Nexusa w dynamicznych, drużynowych starciach w fantastycznym świecie Runeterry.",
    image:"/images/lol.jpg",
    rating: 78

  }, { 
    id:14,
    title: "Osu!",
    genre:"Gra rytmiczna oraz zręcznościowa" ,
    price:0,
    year: 2007,
    description:"Dynamiczna gra rytmiczna, w której wcielasz się w wirtuoza refleksu i precyzji, walczącego o najwyższe wyniki i perfekcyjną synchronizację z muzyką poprzez klikanie, przeciąganie i obracanie pojawiających się na ekranie elementów w rytm tysięcy utworów z całego świata.",
    image:"/images/osu.png",
    rating: 31

  },
   { 
    id:15,
    title: "Kerbal Space Program",
    genre:"Gra symulacyjna, sandbox,indie,strategia" ,
    price:42.37,
    year: 2013,
    description:"Symulator lotów kosmicznych, w którym wcielasz się w dyrektora programu kosmicznego uroczych Kerbali, walczącego o podbój gwiazd poprzez projektowanie, budowanie i pilotowanie rakiet oraz statków kosmicznych zgodnie z realistycznymi prawami fizyki i aerodynamiki w rozległym układzie planetarnym.",
    image:"/images/kerbal.png",
    rating: 88

  },
   { 
    id:16,
    title: "Resident Evil Village",
    genre:"Survival horror przygodowa gra akcji z elementami strzelanki i zagadek" ,
    price: 168.99,
    year: 2021,
    description:"Pierwszoosobowy survival horror, w którym wcielasz się w Ethana Wintersa, walczącego o uratowanie swojej porwanej córki z rąk przerażających mutantów i tajemniczych lordów w mrocznej, odizolowanej europejskiej wiosce.",
    image:"/images/re.webp",
    rating: 84

  },
   { 
    id:17,
    title: "Euro Truck Simulator 2",
    genre:"Gra symulacyjna symulator pojazdów" ,
    price:82.79,
    year: 2012,
    description:"Symulator jazdy ciężarówką, w którym wcielasz się w kierowcę i właściciela firmy transportowej, walczącego o rozwój własnego imperium logistycznego poprzez dostarczanie ładunków na czas i przemierzanie tysięcy kilometrów realistycznych dróg w kilkudziesięciu krajach Euro.",
    image:"/images/ets.jpg",
    rating: 79

  },
   { 
    id:18,
    title: "Roblox",
    genre:"Platforma do tworzenia gier (UGC / sandbox) oraz gra MMO " ,
    price:0,
    year: 2006,
    description:"Sandboksowa platforma gier online, na której wcielasz się w wirtualnego awatara, odkrywającego miliony stworzonych przez społeczność światów i walczącego o zwycięstwo lub dobrą zabawę w niezliczonych gatunkach rozgrywki — od wyścigów i strzelanek po symulatory życia oraz gry fabularne.",
    image:"/images/roblox.webp",
    rating: 14

  },
 { 
    id:19,
    title: "Voices of the Void",
    genre:"Horror i symulacja dla jednego gracza" ,
    price:29.99,
    year: 2022,
    description:"Wcielasz się w naukowca dr. Kela, walczącego o utrzymanie sprawności bazy badawczej oraz własnych zmysłów poprzez przechwytywanie sygnałów z kosmosu, naprawę radioteleskopów i przetrwanie niewyjaśnionych, paranormalnych zjawisk w odizolowanym szwajcarskim lesie Dunkeltaler.",
    image:"/images/votv.png",
    rating: 66

  },

   { 
    id:20,
    title: "Welcome to the Game",
    genre:"Symulator, gry logicznej oraz horroru psychologicznego" ,
    price:19.99,
    year: 2016,
    description:"Wcielasz się w reportera śledczego Clinta Edwardsa, walczącego o przetrwanie i odkrycie mrocznych tajemnic poprzez eksplorację fikcyjnego deep webu, łamanie zabezpieczeń sieciowych oraz unikanie czających się w mroku zabójców we własnym mieszkaniu.",
    image:"/images/wttg.jpg",
    rating: 70

  },

   { 
    id:21,
    title: "Overwatch",
    genre:"FPS,drużynowa strzelanka z bohaterami" ,
    price: 0,
    year: 2016,
    description:"Wcielasz się w jednego z kilkudziesięciu charyzmatycznych bohaterów o unikalnych umiejętnościach, walczącego o przejęcie kontroli i realizację celów w dynamicznych, taktycznych starciach osadzonych w barwnym, futurystycznym świecie przyszłości.",
    image:"/images/ow.jpg",
    rating: 91

  },

   { 
    id:22,
    title: "Dziedzictwo Hogwartu",
    genre:"Fabularna gra akcji (action RPG) z otwartym światem" ,
    price:139.99,
    year: 2023,
    description:"Wcielasz się w ucznia rozpoczynającego naukę na piątym roku w Szkole Magii i Czarodziejstwa, walczącego o ocalenie świata czarodziejów poprzez opanowywanie zaklęć, warzenie eliksirów i odkrywanie starożytnej magii w XIX-wiecznym Hogwarcie oraz jego malowniczych okolicach.",
    image:"/images/hl.jpg",
    rating: 84

  },
   { 
    id:23,
    title: "Star Wars Jedi: Upadły zakon",
    genre:"Jednoosobowa przygodowa gra akcji  z wyraźnymi elementami metroidvanii, platformówki i łamigłówek" ,
    price:218.99,
    year: 2019,
    description:"Wcielasz się w młodego padawana Cala Kestisa, walczącego o przetrwanie i odbudowę Zakonu Jedi poprzez opanowywanie mocy, fechtunek mieczem świetlnym oraz ucieczkę przed bezlitosnymi inkwizytorami Imperium na zróżnicowanych planetach odległej galaktyki.",
    image:"/images/jedi.jpg",
    rating: 79

  },
   { 
    id:24,
    title: "Elden Ring",
    genre:"Gra RPG akcji (action RPG) w konwencji dark fantasy z otwartym światem" ,
    price:248.99,
    year: 2022,
    description:"Wcielasz się w Zmatowiałego, walczącego o odzyskanie fragmentów Eldeńskiego Kręgu i zdobycie tytułu Eldeńskiego Władcy poprzez wymagające starcia z półbogami oraz eksplorację mrocznych, pełnych tajemnic Ziem Pomiędzy.",
    image:"/images/el.jpg",
    rating: 90

  },
   { 
    id:25,
    title: "Fortnite ",
    genre:"Strzelanka trzecioosobowa (TPP) i gra akcji z elementami battle royale, survivalu" ,
    price:0,
    year: 2017,
    description:"Wcielasz się w śmiałka zrzuconego na barwną wyspę, walczącego o przetrwanie i status ostatniego ocalałego poprzez zbieranie broni, budowanie fortyfikacji oraz dynamiczne starcia z setką innych graczy.",
    image:"/images/fn.jpg",
    rating: 79

  },
  {
    id:26,
    title: "Red Dead Redemption 2 ",
    genre:"Przygodowa gra akcji (action-adventure) z otwartym światem (sandbox)." ,
    price:258.99,
    year: 2018,
    description:"Wcielasz się w wyjętego spod prawa rewolwerowca Arthura Morgana, walczącego o przetrwanie swojego gangu i własną moralność podczas ucieczki przed stróżami prawa oraz łowcami nagród na surowym, schyłkowym Dzikim Zachodzie.",
    image:"/images/rdr2.webp",
    rating: 97
  },
  {
    id:27,
    title: "Plants vs. Zombies: Battle for Neighborville ",
    genre:"Trzecioosobowa strzelanka (TPS) z elementami gry akcji i strzelanki z bohaterami (hero shooter)." ,
    price:28.99,
    year: 2019,
    description:"Zwariowana, trzecioosobowa strzelanka drużynowa, w której wcielasz się w jedną z barwnych roślin lub szalonych zombie, walczących o dominację i terytorium poprzez chaotyczne, pełne humoru starcia z wykorzystaniem unikalnych mocy na zróżnicowanych przedmieściach miasteczka Neighborville.",
    image:"/images/pvz.jpg",
    rating:77
  }
];
