"use strict";

// The same script supplies the page and its offline worker.
const RELEASE = "e191ddb8a8f8";

function startWorker(worker) {
  const scope = worker.registration.scope;
  const prefix = "dune-recall:" + scope + ":";
  const cacheKey = prefix + RELEASE;
  const url = name => new URL(name, scope).href;
  const shell = [
    "./", "style.css", "app.js", "manifest.json",
    "icon.svg", "dunes-192.png", "dunes-512.png", "icon-maskable-512.png", "dunes-apple-180.png"
  ].map(url);
  worker.addEventListener("install", event => {
    event.waitUntil((async () => {
      const cache = await caches.open(cacheKey);
      await cache.addAll(shell.map(address => new Request(address, {cache: "reload", credentials: "same-origin"})));
      await worker.skipWaiting();
    })());
  });
  worker.addEventListener("activate", event => {
    event.waitUntil((async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheKey).map(k => caches.delete(k)));
      await worker.clients.claim();
    })());
  });
  worker.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET") return;
    const address = new URL(request.url);
    address.search = ""; address.hash = "";
    const href = address.href;
    // The live host redirects index.html to the canonical launch URL.
    const asset = href === url("index.html") ? scope : href;
    if (shell.includes(asset)) {
      event.respondWith((async () => (await (await caches.open(cacheKey)).match(asset)) || fetch(request))());
    }
  });
}

const TITLES = {
  "01": "Paul Atreides",
  "02": "Lady Jessica",
  "03": "Duke Leto Atreides I",
  "04": "Alia Atreides",
  "05": "Duncan Idaho",
  "06": "Gurney Halleck",
  "07": "Thufir Hawat",
  "08": "Dr. Wellington Yueh",
  "09": "Stilgar",
  "10": "Chani",
  "11": "Liet-Kynes",
  "12": "Jamis",
  "13": "Shishakli",
  "14": "Shadout Mapes",
  "15": "Reverend Mother Ramallo",
  "16": "Baron Vladimir Harkonnen",
  "17": "Glossu Rabban",
  "18": "Feyd-Rautha Harkonnen",
  "19": "Piter de Vries",
  "20": "Emperor Shaddam IV",
  "21": "Princess Irulan",
  "22": "Gaius Helen Mohiam",
  "23": "Lady Margot Fenring",
  "24": "Valya Harkonnen",
  "25": "Tula Harkonnen",
  "26": "Raquella Berto-Anirul",
  "27": "Dorotea",
  "28": "Kasha Jinjo",
  "29": "Francesca",
  "30": "Theodosia",
  "31": "Lila",
  "32": "Jen",
  "33": "Emeline",
  "34": "Mikaela",
  "35": "Evgeny Harkonnen",
  "36": "Griffin Harkonnen",
  "37": "Harrow Harkonnen",
  "38": "Emperor Javicco Corrino",
  "39": "Empress Natalya",
  "40": "Princess Ynez",
  "41": "Constantine Corrino",
  "42": "Desmond Hart",
  "43": "Keiran Atreides",
  "44": "Orry Atreides",
  "45": "Pruwet Richese",
  "A": "The Deck",
  "B": "Family Trees",
  "C": "Glossary",
  "D": "Arrakis",
  "E": "The Great Houses",
  "F": "Tech & Creatures",
  "G": "The Bene Gesserit Plan",
  "H": "Minor Characters",
  "I": "Fremen Life",
  "J": "Dune: Part Three",
  "K": "From the Books"
};
const BANK = [
  ["e001", "easy", "Who chooses the Fremen name Muad'Dib?", "Paul Atreides", "Stilgar gives him the private sietch name Usul.", ["01"], "part2"],
  ["e002", "easy", "Who is Paul's mother?", "Lady Jessica", "She trains Paul in the Voice.", ["02"], "part1"],
  ["e003", "easy", "Which duke takes his family from Caladan to Arrakis?", "Duke Leto Atreides I", "The Emperor gives House Atreides control of the spice planet.", ["03"], "part1"],
  ["e004", "easy", "Who is Paul's unborn sister?", "Alia Atreides", "Her mind awakens when Jessica drinks the Water of Life.", ["04"], "part2"],
  ["e005", "easy", "Which Atreides swordmaster is played by Jason Momoa?", "Duncan Idaho", "Leto sends him to Arrakis to meet the Fremen.", ["05"], "part1"],
  ["e006", "medium", "Who teaches Paul to fight with a shield on Caladan?", "Gurney Halleck", "He serves as the Atreides warmaster.", ["06"], "part1"],
  ["e007", "medium", "Who is the Mentat for House Atreides?", "Thufir Hawat", "The Duke also trusts him to keep the family safe.", ["07"], "part1"],
  ["e008", "easy", "Which doctor betrays House Atreides?", "Wellington Yueh", "The Harkonnens hold his wife hostage.", ["08"], "part1"],
  ["e009", "easy", "Who leads Sietch Tabr?", "Stilgar", "He shelters Paul and Jessica in the desert.", ["09"], "part1"],
  ["e010", "easy", "Which Fremen warrior falls in love with Paul?", "Chani", "She fights alongside him while doubting the prophecy.", ["10"], "part2"],
  ["e011", "medium", "Who is the imperial ecologist on Arrakis?", "Liet-Kynes", "She oversees the transfer of the planet to House Atreides.", ["11"], "part1"],
  ["e012", "easy", "Who fights Paul in the desert duel in Part One?", "Jamis", "Paul fights as Jessica's champion.", ["12"], "part1"],
  ["e013", "difficult", "Which Fremen fighter is Chani's close friend?", "Shishakli", "They raid Harkonnen spice harvesters together.", ["13"], "part2"],
  ["e014", "medium", "Who gives Jessica a crysknife in Arrakeen?", "Shadout Mapes", "Mapes wants to see if Jessica knows how the blade fits into Fremen prophecy.", ["14"], "part1"],
  ["e015", "difficult", "Who is the elderly Reverend Mother of Sietch Tabr?", "Ramallo", "Jessica takes her place during the Water of Life ceremony.", ["15"], "part2"],
  ["e016", "easy", "Who heads House Harkonnen in Paul's time?", "Baron Vladimir Harkonnen", "Rabban and Feyd-Rautha are his nephews.", ["16"], "part1"],
  ["e017", "medium", "Which Harkonnen governor is called the Beast?", "Glossu Rabban", "He oversees spice production on Arrakis for his uncle.", ["17"], "part1"],
  ["e018", "easy", "Who fights Paul as the Emperor's champion?", "Feyd-Rautha Harkonnen", "Their knife duel takes place after the battle for Arrakeen.", ["18"], "part2"],
  ["e019", "medium", "Who is the Baron's Mentat?", "Piter de Vries", "He helps plan the Harkonnen return to Arrakis.", ["19"], "part1"],
  ["e020", "medium", "Who is the Emperor in Part Two?", "Shaddam IV", "His daughter is Princess Irulan.", ["20"], "part2"],
  ["e021", "easy", "Which princess agrees to marry Paul?", "Irulan", "She asks him to spare her father's life.", ["21"], "part2"],
  ["e022", "medium", "Who tests Paul with the gom jabbar?", "Gaius Helen Mohiam", "She is a Bene Gesserit Reverend Mother.", ["22"], "part1"],
  ["e023", "medium", "Which Bene Gesserit agent seduces Feyd-Rautha?", "Lady Margot Fenring", "The Sisterhood wants her to have a child with Feyd.", ["23"], "part2"],
  ["e024", "easy", "Who leads the Sisterhood in the main Prophecy storyline?", "Valya Harkonnen", "She serves as Mother Superior after Raquella.", ["24"], "prophecy"],
  ["e025", "easy", "Who is Valya Harkonnen's younger sister?", "Tula Harkonnen", "Tula oversees the acolytes at the Sisterhood's school.", ["25"], "prophecy"],
  ["e026", "difficult", "Who founded the Sisterhood?", "Raquella Berto-Anirul", "She was its first Mother Superior.", ["26"], "prophecy"],
  ["e027", "medium", "Which Sister clashes with Valya when they are young?", "Dorotea", "They disagree about what to do with the breeding index.", ["27"], "prophecy"],
  ["e028", "medium", "Who serves as Javicco's Truthsayer at the start of Prophecy?", "Kasha Jinjo", "Kasha tells Valya that Princess Ynez should not marry Pruwet Richese.", ["28"], "prophecy"],
  ["e029", "medium", "Who is Constantine Corrino's mother?", "Sister Francesca", "Emperor Javicco is Constantine's father.", ["29"], "prophecy"],
  ["e030", "medium", "Which acolyte can change her face?", "Theodosia", "She can copy a person's voice as well as their face.", ["30"], "prophecy"],
  ["e031", "medium", "Which young acolyte tries to reach Raquella through the Agony?", "Lila", "Lila is Raquella's great-great-granddaughter. The Agony gives her a way to reach Raquella's memories.", ["31"], "prophecy"],
  ["e032", "difficult", "Which acolyte warns Lila against the Agony?", "Jen", "Jen is afraid Lila could die.", ["32"], "prophecy"],
  ["e033", "difficult", "Which acolyte comes from a family of martyrs?", "Emeline", "Her ancestors fought in the war against the thinking machines.", ["33"], "prophecy"],
  ["e034", "medium", "Which Fremen bartender secretly serves the Sisterhood?", "Mikaela", "She works in the imperial capital on Salusa Secundus.", ["34"], "prophecy"],
  ["e035", "difficult", "Who is Valya and Tula's uncle?", "Evgeny Harkonnen", "He is the head of the Harkonnen family in exile.", ["35"], "prophecy"],
  ["e036", "medium", "What is the name of Valya and Tula's dead brother?", "Griffin", "After he dies, the Harkonnens hate the Atreides even more.", ["36"], "prophecy"],
  ["e037", "medium", "Which nephew of Valya and Tula enters imperial politics?", "Harrow", "With Valya's help, Harrow wins a seat on the High Council.", ["37"], "prophecy"],
  ["e038", "easy", "Who is the Emperor in Prophecy season one?", "Javicco Corrino", "Ynez and Constantine are his children.", ["38"], "prophecy"],
  ["e039", "medium", "Who is Princess Ynez's mother?", "Empress Natalya", "She opposes her daughter's planned marriage to Pruwet.", ["39"], "prophecy"],
  ["e040", "easy", "Who is Javicco's daughter and heir?", "Princess Ynez", "The Sisterhood expects her to study on Wallach IX.", ["40", "C"], "prophecy"],
  ["e041", "medium", "Who is Ynez's half-brother?", "Constantine Corrino", "They share a father, Emperor Javicco.", ["41"], "prophecy"],
  ["e042", "easy", "Which soldier burns people from within?", "Desmond Hart", "Emperor Javicco makes Desmond a Bashar in the imperial army.", ["42"], "prophecy"],
  ["e043", "medium", "Who teaches Princess Ynez to fight with a sword?", "Keiran Atreides", "He is the imperial swordmaster.", ["43"], "prophecy"],
  ["e044", "medium", "Which young Atreides falls in love with Tula?", "Orry Atreides", "Orry welcomes Tula into his family without knowing she is a Harkonnen.", ["44", "25"], "prophecy"],
  ["e045", "medium", "Which young lord is Ynez supposed to marry?", "Pruwet Richese", "Their fathers arrange the marriage.", ["45"], "prophecy"],
  ["e046", "easy", "On which planet is spice found?", "Arrakis", "The desert planet is also called Dune.", ["C"], "part1"],
  ["e047", "easy", "What is another name for spice?", "Melange", "It helps people live longer and sense more of the world around them.", ["C"], "part1"],
  ["e048", "easy", "What do the Fremen call a giant sandworm?", "Shai-Hulud", "The worms live in the open sands of Arrakis.", ["C"], "part1"],
  ["e049", "easy", "What suit recycles a wearer's water?", "A stillsuit", "It helps the Fremen survive in the desert.", ["C"], "part1"],
  ["e050", "easy", "What is a Fremen cave community called?", "A sietch", "Stilgar leads the community of Sietch Tabr.", ["C"], "part1"],
  ["e051", "easy", "What is a crysknife made from?", "A sandworm's tooth", "The Fremen treat the blade as sacred.", ["C"], "part1"],
  ["e052", "easy", "What is the capital city of Arrakis?", "Arrakeen", "The governor's palace is there.", ["C", "D"], "part1"],
  ["e053", "easy", "What is the ocean world of House Atreides?", "Caladan", "The family lives there before moving to Arrakis.", ["C"], "part1"],
  ["e054", "medium", "What is the industrial homeworld of the Harkonnens?", "Giedi Prime", "The Baron rules his House from there.", ["C"], "part1"],
  ["e055", "medium", "What aircraft has fast-beating, insect-like wings?", "An ornithopter", "Paul and Jessica fly one into a storm.", ["C", "F"], "part1"],
  ["e056", "easy", "What device calls a sandworm by tapping the sand?", "A thumper", "The worm feels the steady beat through the sand.", ["C"], "part1"],
  ["e057", "easy", "Who are the Emperor's elite soldiers in Paul's time?", "The Sardaukar", "They fight alongside the Harkonnens against House Atreides.", ["C", "20"], "part1"],
  ["e058", "easy", "What is a human trained to calculate like a computer called?", "A Mentat", "Thufir Hawat serves House Atreides in this role.", ["C", "07"], "part1"],
  ["e059", "easy", "What skill lets a Sister make someone obey by speaking?", "The Voice", "Jessica teaches Paul to use it.", ["C", "02"], "part1"],
  ["e060", "medium", "What is the council of the Great Houses called?", "The Landsraad", "Griffin Harkonnen hopes to ask it for a better trade deal for his family.", ["C", "36"], "prophecy"],
  ["e061", "medium", "What natural barrier shelters Arrakeen?", "The Shield Wall", "The mountain range protects the city from storms and sandworms.", ["D"], "part1"],
  ["e062", "easy", "What small animal gives Paul his war name?", "A desert mouse", "The Fremen call the mouse Muad'Dib and admire how little water it needs.", ["F"], "part2"],
  ["e063", "easy", "What colour do the eyes of long-term spice users turn?", "Deep blue", "Even the whites of the eyes turn blue after years of exposure to spice.", ["I"], "part1"],
  ["e064", "easy", "What sign of respect does Stilgar offer at Leto's table?", "He spits on the table.", "Giving up some of his own water honours his host.", ["I"], "part1"],
  ["e065", "medium", "Which House rules the Empire at the start of both stories?", "House Corrino", "Its rulers include Javicco and, much later, Shaddam IV.", ["E"], "other"],
  ["e066", "easy", "Which order seeks to breed the Kwisatz Haderach?", "The Bene Gesserit", "Its breeding programme spans generations.", ["C"], "part1"],
  ["e067", "medium", "Which organisation controls travel between the stars?", "The Spacing Guild", "Its Navigators use spice to chart safe routes.", ["C"], "part1"],
  ["e068", "medium", "What is a Fremen sietch leader called?", "A naib", "Stilgar holds this position at Sietch Tabr.", ["C"], "other"],
  ["e069", "easy", "Which novel does Part Three adapt?", "Dune Messiah", "It is Frank Herbert's second Dune novel.", ["J"], "other"],
  ["e070", "medium", "In the first novel, is Liet-Kynes a man or a woman?", "A man", "In the novel, Kynes is also Chani's father.", ["K"], "other"],
  ["e071", "easy", "Who plays Paul Atreides in the films?", "Timothée Chalamet", "Paul begins the story as Duke Leto's heir.", ["01"], "part1"],
  ["e072", "easy", "Who plays Chani in the films?", "Zendaya", "Chani belongs to the Fremen of Sietch Tabr.", ["10"], "part1"],
  ["e073", "easy", "Who plays Duke Leto I?", "Oscar Isaac", "Leto hopes to win the Fremen as allies.", ["03"], "part1"],
  ["e074", "easy", "Who plays Feyd-Rautha in Part Two?", "Austin Butler", "Feyd is the Baron's chosen heir.", ["18"], "part2"],
  ["e075", "easy", "Who plays Stilgar in the films?", "Javier Bardem", "Stilgar comes to believe that Paul is the Lisan al-Gaib.", ["09"], "part2"],
  ["m001", "medium", "What private sietch name does Stilgar give Paul?", "Usul", "Paul chooses Muad'Dib as his public war name.", ["01"], "part2"],
  ["m002", "easy", "Who keeps attacking the Harkonnen spice harvesters?", "Paul's Fremen fighters", "Chani fights alongside Paul in the raids on Harkonnen harvesters.", ["01", "10"], "part2"],
  ["m003", "easy", "What does Paul drink before he accepts the prophecy?", "The Water of Life", "After he survives, he can see the future more clearly.", ["01"], "part2"],
  ["m004", "easy", "What had the Sisterhood told Jessica to do before Paul was born?", "To give Leto a daughter", "She chose to have a son even though the Sisterhood wanted a girl.", ["02"], "part1"],
  ["m005", "medium", "Which Fremen leader does Jessica beat in a fight in the desert?", "Stilgar", "Her skill helps earn the Fremen's respect.", ["02"], "part1"],
  ["m006", "easy", "What role does Jessica take over from Ramallo?", "Fremen Reverend Mother", "Jessica is pregnant when she takes Ramallo's place.", ["02"], "part2"],
  ["m007", "easy", "Why does Leto leave the spice behind when a harvester is in danger?", "To rescue its crew from a sandworm", "Liet-Kynes takes Leto and Paul to see the harvest.", ["03", "11"], "part1"],
  ["m008", "medium", "Who gives Leto the tooth filled with poison gas?", "Dr. Yueh", "Yueh hopes Leto will use it against the Baron.", ["03"], "part1"],
  ["m009", "easy", "Why does Leto send Duncan ahead to Arrakis?", "To win the Fremen as allies", "Leto knows that the Emperor's offer of Arrakis may be a trap.", ["03"], "part1"],
  ["m010", "medium", "How does Alia appear to Paul before her birth?", "As a young woman in a vision", "From the womb, Alia can already share her mother's thoughts.", ["04"], "part2"],
  ["m011", "easy", "What awakens Alia's mind in the womb?", "Jessica drinking the Water of Life", "Alia can remember things her mother's ancestors lived through.", ["04"], "part2"],
  ["m012", "medium", "Through which parent is Alia related to the Baron?", "Lady Jessica", "The Baron is Jessica's father.", ["04"], "part2"],
  ["m013", "medium", "Who does Duncan fight to give Paul and Jessica time to escape?", "The Sardaukar", "He holds the soldiers back at Liet-Kynes's station.", ["05"], "part1"],
  ["m014", "medium", "Where does Duncan take Paul and Jessica after the attack?", "Liet-Kynes's ecological station", "Kynes shelters them in the desert.", ["05"], "part1"],
  ["m015", "medium", "What does Duncan discover about the Fremen population?", "It is much larger than the Empire believes.", "Leto sent Duncan ahead to meet the Fremen and earn their trust.", ["05"], "part1"],
  ["m016", "medium", "Who shelters Gurney after the fall of House Atreides?", "Spice smugglers", "Paul finds him during a raid on their harvester.", ["06"], "part2"],
  ["m017", "easy", "What hidden stockpile does Gurney show Paul?", "The Atreides family atomics", "Paul later uses them in the battle for Arrakeen.", ["06"], "part2"],
  ["m018", "medium", "Which Harkonnen does Gurney kill at Arrakeen?", "Glossu Rabban", "They fight during the final attack on the city.", ["06"], "part2"],
  ["m019", "medium", "Which attack on Paul gets past Thufir's guards?", "The hunter-seeker attack", "Thufir takes the blame for failing to protect Paul in Arrakeen.", ["07"], "part1"],
  ["m020", "medium", "What happens to Thufir after the attack in the films?", "The films do not say.", "Thufir is in charge of Leto's safety. He never discovers who plans to betray the Duke.", ["07"], "part1"],
  ["m021", "medium", "Who serves the Harkonnens the way Thufir serves the Atreides?", "Piter de Vries", "Both serve their Houses as Mentats.", ["07"], "part1"],
  ["m022", "medium", "What does Yueh switch off before the palace attack?", "The palace shields", "This lets the Harkonnens and Sardaukar attack.", ["08"], "part1"],
  ["m023", "difficult", "What training is supposed to prevent Yueh from harming patients?", "Suk Imperial conditioning", "The Harkonnens hold Yueh's wife hostage to force him to betray Leto.", ["08"], "other"],
  ["m024", "medium", "Who kills Yueh after the betrayal?", "Baron Harkonnen", "Yueh has just asked to see his wife.", ["08"], "part1"],
  ["m025", "easy", "What prophetic title does Stilgar use for Paul?", "Lisan al-Gaib", "Stilgar believes Paul is the promised outworlder.", ["09"], "part2"],
  ["m026", "easy", "What does Stilgar mean when he spits on Leto's table?", "He is showing respect.", "Stilgar gives up some of his own water to honour his host.", ["09", "I"], "part1"],
  ["m027", "easy", "Who does Stilgar lead into the holy war?", "The Fremen", "He rallies them behind Paul during the journey south.", ["09"], "part2"],
  ["m028", "medium", "What is Chani's secret Fremen name?", "Sihaya", "The name means desert spring.", ["10", "I"], "part2"],
  ["m029", "medium", "Why does Chani distrust the Lisan al-Gaib prophecy?", "She sees it as a way for outsiders to control the Fremen.", "She loves Paul while resisting the belief that he should rule her people.", ["10"], "part2"],
  ["m030", "easy", "What does Chani call after leaving Paul?", "A sandworm", "She leaves after Paul claims the throne and says he will marry Irulan.", ["10"], "part2"],
  ["m031", "difficult", "What is Kynes's official title when Arrakis changes hands?", "Judge of the Change", "The Emperor sends her to oversee the transfer to House Atreides.", ["11"], "part1"],
  ["m032", "medium", "What future does Kynes imagine for Arrakis?", "A greener planet", "The Fremen store water in hidden reservoirs in the hope of one day making their planet green.", ["11", "I"], "part1"],
  ["m033", "easy", "What does Kynes summon when the Sardaukar corner her?", "A sandworm", "The worm swallows her along with her attackers.", ["11"], "part1"],
  ["m034", "medium", "Whose champion is Paul when he fights Jamis?", "Jessica's", "Fremen law lets Jamis challenge Jessica.", ["12"], "part1"],
  ["m035", "easy", "What does Paul do for the first time in his duel with Jamis?", "He kills someone.", "Jamis challenges Jessica, and Paul fights as her champion.", ["12", "I"], "part1"],
  ["m036", "easy", "How does Jamis appear to Paul outside their duel?", "In visions", "Paul sees him both before and after the fight.", ["12"], "part2"],
  ["m037", "medium", "Where does Shishakli stay when the others leave?", "Sietch Tabr", "She remains behind as Feyd-Rautha's forces attack.", ["13"], "part2"],
  ["m038", "medium", "Who executes Shishakli after her capture?", "Feyd-Rautha", "She refuses to betray the other Fremen.", ["13"], "part2"],
  ["m039", "medium", "What do Shishakli and Chani attack to disrupt the spice harvest?", "Spice harvesters", "Their raids weaken Harkonnen control of Arrakis.", ["13"], "part2"],
  ["m040", "medium", "What is Mapes's job in the Duke's palace?", "Head housekeeper", "She serves Jessica in Arrakeen and carries a sacred crysknife.", ["14"], "part1"],
  ["m041", "medium", "Why does Mapes test Jessica with a crysknife?", "To learn if she is the woman of prophecy", "When they meet in Arrakeen, Mapes watches for a sign that Jessica recognises the sacred blade.", ["14"], "part1"],
  ["m042", "difficult", "Who kills Mapes on the night Arrakeen falls?", "Dr. Yueh", "Yueh kills Mapes just before he lets the Harkonnens into the palace.", ["14", "08"], "part1"],
  ["m043", "medium", "What passes from Ramallo to Jessica as Ramallo dies?", "Her memories and those of earlier Reverend Mothers", "Jessica takes over as spiritual guide of the tribe.", ["15"], "part2"],
  ["m044", "medium", "What is the source of the Fremen Water of Life?", "A young sandworm", "Jessica changes the poison inside her body so it cannot kill her.", ["15", "H", "02"], "part2"],
  ["m045", "medium", "What is happening to Ramallo when Jessica arrives?", "She is dying.", "The community needs a new Reverend Mother.", ["15"], "part2"],
  ["m046", "medium", "What lets Baron Harkonnen float?", "Suspensors", "These devices lift his weight against the pull of gravity.", ["16"], "part1"],
  ["m047", "easy", "Who is revealed to be the Baron's daughter?", "Lady Jessica", "Paul and Alia are therefore his grandchildren.", ["16"], "part2"],
  ["m048", "easy", "Who kills the Baron in Part Two?", "Paul Atreides", "Paul is the Baron's grandson through his mother, Jessica.", ["16", "02"], "part2"],
  ["m049", "easy", "Who replaces Rabban as governor of Arrakis?", "His younger brother, Feyd-Rautha", "The change follows repeated losses to the Fremen.", ["17"], "part2"],
  ["m050", "easy", "What does the Baron send Rabban to collect on Arrakis?", "Spice", "Muad'Dib's raids cost him harvester after harvester.", ["17"], "part2"],
  ["m051", "easy", "How is Rabban related to the Baron?", "He is the Baron's nephew.", "His brother Feyd-Rautha is the Baron's chosen successor.", ["17"], "part2"],
  ["m052", "medium", "What does the title na-Baron mean?", "The Baron's heir", "Feyd-Rautha holds this title on Giedi Prime.", ["18"], "part2"],
  ["m053", "medium", "Who does Feyd fight at his birthday games?", "Atreides prisoners", "He fights them in the arena on Giedi Prime.", ["18"], "part2"],
  ["m054", "medium", "Which sietch does Feyd attack after replacing Rabban?", "Sietch Tabr", "The assault drives the surviving Fremen from their home.", ["18"], "part2"],
  ["m055", "difficult", "Where does Piter go to get Sardaukar troops?", "Salusa Secundus", "He is preparing the attack on House Atreides.", ["19"], "part1"],
  ["m056", "medium", "What kills Piter de Vries?", "Gas from Duke Leto's poison tooth", "Leto meant to kill the Baron, who survives.", ["19"], "part1"],
  ["m057", "medium", "Which House employs Piter as a strategist?", "House Harkonnen", "He plots its return to Arrakis with the Baron.", ["19"], "part1"],
  ["m058", "medium", "Why does Shaddam fear Duke Leto?", "More and more of the Great Houses support Leto.", "Shaddam secretly lends troops to the Harkonnens.", ["20"], "part1"],
  ["m059", "medium", "Why does Shaddam go to Arrakis himself?", "A challenge from Paul", "He faces Paul's Fremen at Arrakeen.", ["20"], "part2"],
  ["m060", "difficult", "What is the imperial capital in Shaddam's time?", "Kaitain", "The earlier Corrino court in Prophecy is on Salusa Secundus.", ["20", "C"], "other"],
  ["m061", "medium", "How does Irulan keep track of events in Part Two?", "She keeps a private journal.", "Irulan's notes open Part Two.", ["21"], "part2"],
  ["m062", "medium", "Who teaches Irulan in the Bene Gesserit tradition?", "Gaius Helen Mohiam", "Mohiam trains Irulan at court and serves her father as Truthsayer.", ["21", "22"], "part2"],
  ["m063", "medium", "What does Irulan ask Paul to do before she agrees to marry him?", "Let her father live.", "The marriage is a political deal.", ["21"], "part2"],
  ["m064", "easy", "Which object causes pain during Mohiam's test?", "The box of pain", "Paul puts his hand in the box while Mohiam holds the poisoned needle to his neck.", ["22"], "part1"],
  ["m065", "medium", "What is Mohiam's job at Shaddam's court?", "She serves as his Truthsayer.", "She also protects the Sisterhood's breeding plans.", ["22"], "part2"],
  ["m066", "medium", "Which agent does Mohiam send to test Feyd?", "Margot Fenring", "The Sisterhood wants to preserve his bloodline.", ["22"], "part2"],
  ["m067", "medium", "Where does Margot attend Feyd's birthday games?", "Giedi Prime", "Mohiam wants to know if Feyd could take Paul's place in the breeding plan.", ["23", "22"], "part2"],
  ["m068", "medium", "What does Margot report after testing Feyd?", "Feyd's family line will continue.", "Margot is carrying Feyd's daughter.", ["23", "B"], "part2"],
  ["m069", "medium", "Who does Margot think Feyd might become?", "The Kwisatz Haderach", "The Sisterhood considers him as another option in its breeding plan.", ["23"], "part2"],
  ["m070", "easy", "How does young Valya kill Dorotea?", "She uses the Voice to make Dorotea kill herself.", "With her rival dead, Valya can take control of the Sisterhood.", ["24"], "prophecy"],
  ["m071", "easy", "Which soldier resists Valya's Voice?", "Desmond Hart", "Valya starts to lose her influence over the Emperor when Desmond arrives.", ["24"], "prophecy"],
  ["m072", "medium", "Where does Valya flee at the end of season one?", "Arrakis", "Ynez and Keiran escape with her.", ["24"], "prophecy"],
  ["m073", "medium", "Who is the father of Tula's son?", "Orry Atreides", "Tula keeps it secret that she is a Harkonnen.", ["25"], "prophecy"],
  ["m074", "medium", "How does Tula hide the birth of her son?", "She tells people her son died at birth.", "She sends him away from the Sisterhood.", ["25"], "prophecy"],
  ["m075", "medium", "Who secretly keeps Lila alive after the Agony?", "Tula", "She uses forbidden machines at the school.", ["25"], "prophecy"],
  ["m076", "difficult", "What forbidden machine runs Raquella's breeding index?", "Anirul", "The index records the Great Houses' bloodlines.", ["26"], "prophecy"],
  ["m077", "medium", "Who does Raquella choose as her assistant?", "Valya Harkonnen", "Raquella's granddaughter Dorotea had expected to lead the order.", ["26"], "prophecy"],
  ["m078", "difficult", "What name does Raquella give the disaster she sees coming?", "Tiran-Arafel", "Before she dies, Raquella warns Valya. Years later, Tula asks Lila to look for answers in Raquella's memories.", ["26", "31"], "prophecy"],
  ["m079", "medium", "What does Dorotea want to destroy?", "The forbidden breeding index", "She believes the Sisterhood should stop relying on a machine.", ["27"], "prophecy"],
  ["m080", "medium", "Whose body does Dorotea take over years after her death?", "Lila", "Lila first reaches her grandmother Dorotea through the Agony.", ["27"], "prophecy"],
  ["m081", "medium", "Who was expected to lead the Sisterhood before Valya took power?", "Dorotea", "Many Sisters were loyal to Raquella's granddaughter.", ["27"], "prophecy"],
  ["m082", "medium", "Which planned marriage does Kasha warn Valya about?", "The marriage between Ynez and Pruwet Richese", "What Kasha sees in her visions makes her think the wedding is a mistake.", ["28"], "prophecy"],
  ["m083", "medium", "Who dies at the same time as Kasha?", "Pruwet Richese", "Desmond uses his power on the boy at court.", ["28"], "prophecy"],
  ["m084", "medium", "Which princess does Kasha love like a daughter?", "Ynez", "Kasha's visions lead her to warn Valya against Ynez's marriage to Pruwet.", ["28"], "prophecy"],
  ["m085", "medium", "What does Valya give Francesca to use on Javicco?", "A poisoned needle", "Valya orders Francesca to kill the Emperor with the needle.", ["29"], "prophecy"],
  ["m086", "medium", "Who kills Francesca with the poisoned needle?", "Empress Natalya", "Francesca has shown Javicco the needle instead of using it.", ["29"], "prophecy"],
  ["m087", "difficult", "What is Francesca's speciality within the Sisterhood?", "Imprinting", "She can make powerful men loyal to the Sisterhood by making them feel close to her.", ["29"], "prophecy"],
  ["m088", "medium", "Whose face does Theodosia copy for Valya?", "Griffin Harkonnen's", "The disguise lets Valya see her dead brother again.", ["30"], "prophecy"],
  ["m089", "difficult", "What did Theodosia escape before joining the Sisterhood?", "Tleilaxu experiments", "Valya gives her a safe place to stay.", ["30"], "prophecy"],
  ["m090", "medium", "Which princess is Theodosia asked to make friends with?", "Ynez", "Theodosia later takes Ynez's place to help the princess escape.", ["30"], "prophecy"],
  ["m091", "medium", "Why does Tula put Lila through the Agony early?", "To reach Raquella's memories", "The Sisters hope Raquella's memories will help them understand her warning.", ["31"], "prophecy"],
  ["m092", "medium", "What does Lila find when she studies Kasha's death?", "A virus", "The virus links Kasha's death to Desmond's power.", ["31"], "prophecy"],
  ["m093", "medium", "Where was Lila raised?", "The Sisterhood's school on Wallach IX", "The Sisters have cared for her since she was a baby.", ["31"], "prophecy"],
  ["m094", "difficult", "Who stops Emeline from hurting herself while sleepwalking?", "Jen", "Jen does not have the nightmare the other acolytes share.", ["32"], "prophecy"],
  ["m095", "difficult", "Who does Jen call for when Dorotea reveals the graves?", "Tula", "Dorotea is speaking through Lila.", ["32"], "prophecy"],
  ["m096", "medium", "What strange thing happens to the acolytes in their sleep?", "The acolytes share the same nightmare.", "Jen escapes the nightmare herself but catches Emeline sleepwalking.", ["32"], "prophecy"],
  ["m097", "difficult", "At which battle did Emeline's ancestors die?", "The Battle of Corrin", "They are remembered as martyrs in the war against the machines.", ["33"], "prophecy"],
  ["m098", "difficult", "What does Emeline tell Lila is the greatest gift she can give?", "Giving her life for the order", "Emeline wants faith to play a bigger part in the Sisterhood.", ["33"], "prophecy"],
  ["m099", "medium", "Who does Emeline choose to follow at the end of season one?", "Dorotea", "She recognises Dorotea in Lila.", ["33"], "prophecy"],
  ["m100", "difficult", "Which rebel group does Mikaela spy on?", "Keiran and Horace's group", "She reports on the rebels to Valya.", ["34"], "prophecy"],
  ["m101", "difficult", "Where does Mikaela set off explosions aimed at Desmond?", "Division", "Desmond survives the attack.", ["34"], "prophecy"],
  ["m102", "difficult", "On which planet does Valya offer Mikaela a safe house?", "Arrakis", "Valya offers to send her there after her work in the capital.", ["34"], "prophecy"],
  ["m103", "difficult", "On which ice world did the Harkonnens live in exile?", "Lankiveil", "Their family fell from favour after the machine war.", ["35"], "prophecy"],
  ["m104", "difficult", "What does Valya keep from Evgeny as he struggles to breathe?", "His respirator", "Valya makes sure no one gives her dying uncle the device.", ["35"], "prophecy"],
  ["m105", "difficult", "Where does Valya visit her uncle Evgeny in Javicco's time?", "Salusa Secundus", "Valya visits her uncle after losing influence at Javicco's court.", ["35"], "prophecy"],
  ["m106", "difficult", "Who is blamed for Griffin's death?", "Vorian Atreides", "Tula takes revenge on Orry's family because she blames the Atreides.", ["36"], "prophecy"],
  ["m107", "difficult", "What kind of deal does Griffin want for his family?", "Better trade terms", "He plans to ask the Landsraad for it.", ["36"], "prophecy"],
  ["m108", "medium", "Which sister attacks Orry's family to take revenge for Griffin's death?", "Tula", "Tula hides her Harkonnen name to get close to Orry's family.", ["36", "25"], "prophecy"],
  ["m109", "medium", "Who does Harrow keep asking Valya to send to his House?", "A Truthsayer", "He wants his own adviser who can tell when someone is lying.", ["37"], "prophecy"],
  ["m110", "medium", "Which group does Harrow join with Valya's help?", "The High Council", "His seat gives House Harkonnen a voice at court.", ["37"], "prophecy"],
  ["m111", "difficult", "What does Harrow try to sell to make his family wealthy again?", "Goods from House Harkonnen", "He tries to interest the Emperor in buying them.", ["37"], "prophecy"],
  ["m112", "medium", "What military title does Javicco give Desmond?", "Bashar", "Javicco puts him in charge of a group of elite soldiers.", ["38", "42"], "prophecy"],
  ["m113", "medium", "How does Javicco die in the season finale?", "He stabs himself.", "He has just learned how much of his life the Sisterhood planned.", ["38"], "prophecy"],
  ["m114", "medium", "Who are Javicco's two children in the deck?", "Ynez and Constantine", "Natalya is Ynez's mother. Francesca is Constantine's.", ["38", "39", "29"], "prophecy"],
  ["m115", "easy", "Which daughter does Natalya have arrested?", "Ynez", "The Empress opposes her daughter's alliance with Keiran.", ["39"], "prophecy"],
  ["m116", "medium", "Whose death does Natalya announce in the finale?", "Emperor Javicco's", "She has also killed Francesca.", ["39"], "prophecy"],
  ["m117", "medium", "Which soldier grows close to Natalya?", "Desmond Hart", "She wants Javicco to make use of Desmond's power.", ["39"], "prophecy"],
  ["m118", "easy", "What skill does Ynez learn from Keiran?", "Sword fighting", "Her teacher is also her lover.", ["40"], "prophecy"],
  ["m119", "medium", "Who was Ynez going to marry before he died?", "Pruwet Richese", "Their marriage would bring House Corrino and House Richese together.", ["40"], "prophecy"],
  ["m120", "medium", "Which two people escape to Arrakis with Ynez?", "Valya and Keiran", "Ynez's mother had ordered her guards to lock Ynez up.", ["40"], "prophecy"],
  ["m121", "medium", "Whose palace map does Constantine discover?", "Keiran Atreides's", "He betrays the swordmaster to Desmond.", ["41"], "prophecy"],
  ["m122", "medium", "What does Constantine get to command?", "A fleet on its way to Arrakis", "He has long wanted his father's approval.", ["41"], "prophecy"],
  ["m123", "difficult", "Which member of House Richese has an affair with Constantine?", "Shannon Richese", "Constantine learns from Shannon that Desmond played a part in Pruwet's death.", ["41"], "prophecy"],
  ["m124", "easy", "What does Desmond claim swallowed him on Arrakis?", "A sandworm", "Desmond says he lost an eye in the encounter and gained the power to burn people from within.", ["42"], "prophecy"],
  ["m125", "medium", "Which two people die when Desmond first uses his power at court?", "Pruwet and Kasha", "Their deaths happen at the same time.", ["42"], "prophecy"],
  ["m126", "medium", "What emotion does the virus linked to Desmond feed on?", "Fear", "A thinking-machine implant inside Desmond triggers the virus.", ["42", "F"], "prophecy"],
  ["m127", "medium", "What does Keiran copy for the rebels?", "The imperial palace layout", "The map later gives him away.", ["43"], "prophecy"],
  ["m128", "difficult", "What device do Keiran and Horace plan to use against Javicco?", "An Ixian bomb", "Keiran also copies the palace layout for the rebels. That map later gives him away.", ["43"], "prophecy"],
  ["m129", "medium", "Which imperial officer secretly helps the rebels?", "Keiran Atreides", "His position as swordmaster gives him access to the palace.", ["43"], "prophecy"],
  ["m130", "medium", "Which planet is home to Orry's family?", "Caladan", "Paul and his family live on the same ocean world many years later.", ["44"], "prophecy"],
  ["m131", "medium", "What does Tula promise Orry before he dies?", "To marry him", "He does not know she is a Harkonnen.", ["44"], "prophecy"],
  ["m132", "medium", "What links Orry's death to Griffin's?", "Tula kills Orry to get revenge for Griffin's death.", "Orry had welcomed her into his family.", ["44"], "prophecy"],
  ["m133", "easy", "What forbidden toy does Pruwet bring to court?", "A mechanical lizard", "People at court are shocked because thinking machines are forbidden.", ["45"], "prophecy"],
  ["m134", "difficult", "How old is Pruwet when his father arranges his marriage to Ynez?", "Nine years old", "He is the heir of House Richese.", ["45"], "prophecy"],
  ["m135", "difficult", "Who is Pruwet's sister?", "Shannon Richese", "Their parents are Duke Ferdinand and Duchess Orla.", ["45"], "prophecy"],
  ["m136", "medium", "What does a hunter-seeker operator guide from a distance?", "A tiny flying needle", "Someone uses one to attack Paul in his room.", ["C", "F"], "part1"],
  ["m137", "medium", "What are the memories unlocked by the Agony called?", "Other Memory", "The Sisters gain access to memories of female ancestors.", ["C"], "prophecy"],
  ["m138", "easy", "Which weapons open a path through the Shield Wall?", "Atreides atomics", "The blast opens a gap in the mountains during the final battle.", ["D"], "part2"],
  ["m139", "easy", "Where on Arrakis is belief in the prophecy strongest?", "The South", "Many Fremen there believe Paul is their promised leader and join him.", ["D"], "part2"],
  ["m140", "medium", "Which Great House is known for its technology in Prophecy?", "House Richese", "People at court are shocked when Pruwet Richese shows them his mechanical lizard.", ["E", "F"], "prophecy"],
  ["m141", "medium", "What opens a worm's ring segments during a ride?", "Maker hooks", "A rider uses them to climb the worm and steer it.", ["F"], "part2"],
  ["m142", "medium", "Where does Valya hope to place a Sister?", "The imperial throne", "The Sisterhood arranges marriages to influence who will rule next.", ["E", "G"], "prophecy"],
  ["m143", "difficult", "Which Atreides officer dies in Feyd's arena?", "Lieutenant Lanville", "He was captured on Arrakis.", ["H"], "part2"],
  ["m144", "difficult", "Who brings the Emperor's orders to Caladan?", "The Herald of the Change", "The Emperor gives House Atreides control of Arrakis.", ["H"], "part1"],
  ["m145", "difficult", "Who looks after the young worm used for the Water of Life?", "The Maker Keeper", "The Fremen use liquid from the young worm in the ceremony that makes Jessica a Reverend Mother.", ["H", "15"], "part2"],
  ["m146", "medium", "When a Fremen dies, who gets their water?", "The tribe", "The Fremen recover it from their dead.", ["I"], "part2"],
  ["m147", "easy", "What is the Fremen dream behind the sietch reservoirs?", "A green Arrakis", "The communities save water drop by drop.", ["I"], "part2"],
  ["m148", "difficult", "What is the name of the Duncan ghola in the trailers?", "Hayt", "He is a living copy grown from Duncan Idaho's cells.", ["J"], "other"],
  ["m149", "medium", "Who kills the Baron in the first novel?", "Alia", "Alia is still a young child when she kills the Baron with a gom jabbar.", ["K"], "other"],
  ["m150", "medium", "Who is Chani's father in the first novel?", "Liet-Kynes", "In the films, Kynes is a woman and Chani's parents are never identified.", ["K", "10"], "other"],
  ["d001", "difficult", "Which two grandfathers connect Paul to rival Great Houses?", "Duke Paulus Atreides and Baron Vladimir Harkonnen.", "Paulus is Leto's father. The Baron is Jessica's father, making Paul his grandson.", ["01", "B"], "part2"],
  ["d002", "easy", "Which unborn child inherits memories from the Reverend Mothers?", "Alia.", "When Jessica drinks the Water of Life, her unborn daughter shares in the memories that pass to her.", ["02", "04"], "part2"],
  ["d003", "medium", "Who dies in the Baron's place when Leto uses the poison tooth?", "Piter de Vries.", "Piter helped plan Yueh's betrayal. The gas kills him, but the Baron survives.", ["03", "19"], "part1"],
  ["d004", "medium", "How old is Alia when the Baron dies in Part Two and in the novel?", "She is unborn in Part Two and a small child in the novel.", "Paul kills the Baron in the film. In the book, Alia kills him herself.", ["04", "K"], "other"],
  ["d005", "medium", "In the trailers, whose cells were used to grow Scytale's gift for Paul?", "Duncan Idaho's.", "Scytale sends Paul a ghola named Hayt. Paul asks Hayt to protect the Atreides family.", ["05", "J"], "other"],
  ["d006", "medium", "How do Gurney and Paul meet again after the invasion?", "A Fremen raid on the smugglers' harvester.", "Gurney has been working with spice smugglers since losing contact with the Atreides.", ["06"], "part2"],
  ["d007", "medium", "Which Atreides security chief is forced to serve his enemy in the novel?", "Thufir Hawat.", "He survives the attack and serves the Baron. The films leave his fate unknown.", ["07", "K"], "other"],
  ["d008", "difficult", "In the novel, what is the name of Yueh's wife?", "Wanna.", "The Harkonnens hold her hostage to make him betray the Atreides.", ["08", "H"], "other"],
  ["d009", "medium", "Who chooses each of Paul's Fremen names, and when is each name used?", "Stilgar gives Paul the private name Usul. Paul chooses Muad'Dib as his war name.", "Usul means “the strength at the base of the pillar”. Muad'Dib is the Fremen name for the desert mouse.", ["09", "I"], "part2"],
  ["d010", "medium", "In the novel, how does Chani react to Paul's plan to marry Irulan?", "She accepts the political marriage and stays with Paul.", "In Part Two, Chani walks away after Paul says he will marry Irulan.", ["10", "K"], "other"],
  ["d011", "medium", "What does Kynes notice about the way Paul wears his stillsuit?", "He fits it the way the Fremen do.", "The suit recycles water. Kynes sees that Paul already knows how to wear it properly.", ["11", "F"], "part1"],
  ["d012", "difficult", "In the novel, whose family must Paul care for after his duel with Jamis?", "Harah's.", "Harah was Jamis's wife. Fremen custom makes Paul responsible for her after he kills Jamis.", ["12", "K"], "other"],
  ["d013", "medium", "What does Shishakli refuse to do after she is captured at Sietch Tabr?", "Betray the other Fremen.", "She stays behind while the others leave. Feyd-Rautha kills her.", ["13"], "part2"],
  ["d014", "easy", "Which two people does Yueh help escape even as he betrays their House?", "Paul and Jessica.", "Yueh also gives Leto a chance to take revenge on the Baron.", ["08"], "part1"],
  ["d015", "difficult", "Which Reverend Mother's memories reach Alia through Jessica?", "Ramallo's.", "Ramallo passes her memories and those of earlier Reverend Mothers to Jessica while Alia is in the womb.", ["15", "04"], "part2"],
  ["d016", "medium", "How are Feyd-Rautha and Paul each related to the Baron?", "Feyd is his nephew. Paul is his grandson.", "The Baron's daughter Jessica is Paul's mother. Feyd and his brother Rabban are the Baron's nephews.", ["16", "18", "B"], "part2"],
  ["d017", "medium", "Which Harkonnen brother does Gurney kill, and which does Paul kill?", "Gurney kills Rabban. Paul kills Feyd-Rautha.", "Feyd takes Rabban's place as governor before he fights Paul as the Emperor's champion.", ["17", "18"], "part2"],
  ["d018", "difficult", "Where is Lieutenant Lanville captured, and where does he die?", "Captured on Arrakis, killed on Giedi Prime.", "Feyd-Rautha kills the Atreides officer in the arena.", ["18", "H"], "part2"],
  ["d019", "difficult", "Where does Piter get troops, and what was that planet in Javicco's time?", "Salusa Secundus, Javicco's imperial capital.", "Piter goes there for Sardaukar soldiers to help attack House Atreides.", ["19", "C"], "other"],
  ["d020", "medium", "What two things does Shaddam agree to so Paul will let him live?", "He surrenders and agrees to Paul's marriage to Irulan.", "Irulan agrees to marry Paul if he lets her father live.", ["20", "21"], "part2"],
  ["d021", "medium", "Who asks Paul to spare her father in Part Two and hears Scytale's plan in the trailers?", "Princess Irulan.", "Scytale tells her he wants a new ruler and has a secret weapon.", ["21", "J"], "other"],
  ["d022", "medium", "Which two men does Mohiam test, one herself and one with Margot's help?", "Paul Atreides and Feyd-Rautha Harkonnen.", "She tests Paul on Caladan. Margot tests Feyd to see if he could take Paul's place.", ["22", "G"], "part2"],
  ["d023", "medium", "How is Margot's unborn daughter related to Rabban?", "His niece.", "The baby's father is Rabban's brother, Feyd-Rautha. The Sisterhood wants his family line to continue.", ["23", "B"], "part2"],
  ["d024", "difficult", "Who watches Valya use the Voice to kill Dorotea?", "Tula, Kasha and Francesca.", "Dorotea had challenged the use of the forbidden breeding index.", ["24", "27"], "prophecy"],
  ["d025", "medium", "Who arrests Tula after she saves him from Valya?", "Desmond Hart, her son.", "Tula kept her son safe from Valya by saying he had died at birth and sending him away.", ["25", "42"], "prophecy"],
  ["d026", "medium", "Why does Raquella's own granddaughter turn against her work?", "Dorotea wants to destroy the forbidden breeding index.", "Raquella uses Anirul, a hidden thinking machine, to keep records of the Great Houses' bloodlines.", ["26", "27"], "prophecy"],
  ["d027", "difficult", "How is Raquella related to Lila through Dorotea?", "Raquella is Lila's great-great-grandmother.", "Dorotea is Raquella's granddaughter. Lila is Dorotea's granddaughter.", ["27", "B"], "prophecy"],
  ["d028", "medium", "How are Kasha and Pruwet each connected to Ynez?", "Kasha is like a mother to Ynez. Pruwet is the boy Ynez is supposed to marry.", "Desmond kills Pruwet and Kasha at the same moment.", ["28", "45"], "prophecy"],
  ["d029", "medium", "How does the poison needle meant for Javicco kill Francesca?", "Francesca shows it to Javicco. Natalya uses it to kill Francesca.", "Valya had given Francesca the poisoned needle to kill the Emperor.", ["29", "39"], "prophecy"],
  ["d030", "difficult", "What does Theodosia ask the Sisterhood to promise when she joins?", "That no one will ask her to change her shape.", "Later, she takes Griffin's form for Valya and copies Ynez's face during the escape.", ["30"], "prophecy"],
  ["d031", "difficult", "Which machine saves Lila, and which one does Dorotea destroy?", "Life support keeps Lila alive. Dorotea destroys Anirul.", "Tula secretly keeps Lila alive after the Agony. Dorotea later takes over Lila's body and destroys the machine that holds the breeding index.", ["31", "F"], "prophecy"],
  ["d032", "difficult", "What different advice do Jen and Emeline give Lila about the Agony?", "Jen warns her against it. Emeline says dying for the order would be a gift.", "Jen later protects Emeline during the nightmare, while Emeline recognises and follows Dorotea.", ["32", "33"], "prophecy"],
  ["d033", "difficult", "Which acolyte recognises Dorotea in Lila and shares her beliefs?", "Emeline.", "Her ancestors died fighting the machines at Corrin. She wants faith to play a bigger part in the Sisterhood.", ["33", "F"], "prophecy"],
  ["d034", "difficult", "What does Mikaela pass to Valya from inside the rebellion?", "A list of rebels the Sisterhood secretly backs.", "Mikaela works in a nightclub in the imperial capital. She tells Valya what Keiran and Horace's rebel group is doing.", ["34"], "prophecy"],
  ["d035", "difficult", "Which two men lead House Harkonnen in Prophecy, and in what order?", "Evgeny, then Harrow.", "Evgeny is Valya's uncle. Her nephew Harrow later wins a seat on the High Council.", ["35", "37", "E"], "prophecy"],
  ["d036", "medium", "How does Valya see Griffin again decades after his death?", "Theodosia takes his form.", "Griffin is Valya's brother. Theodosia can copy both a person's face and their voice.", ["36", "30"], "prophecy"],
  ["d037", "difficult", "What do the Sisters reveal just before Harrow joins the High Council?", "That Pruwet was murdered.", "Harrow has been trying to win back influence for House Harkonnen at court.", ["37"], "prophecy"],
  ["d038", "medium", "Who tells Javicco to use Pruwet's killer to help the Empire?", "Empress Natalya.", "She urges him to use Desmond's power. Javicco eventually makes Desmond a Bashar.", ["38", "39"], "prophecy"],
  ["d039", "difficult", "Who passes the truth about Pruwet's murder to the Great Houses?", "Natalya.", "The Empress also urges Javicco to spare Desmond, the man responsible.", ["39"], "prophecy"],
  ["d040", "difficult", "Who takes Ynez's place during the escape, and who does she pretend to be next?", "Theodosia replaces Ynez, then disguises herself as a guard.", "She stabs Desmond during the escape.", ["40", "30"], "prophecy"],
  ["d041", "medium", "How does Desmond learn that Keiran works for the rebels?", "Constantine finds Keiran's palace map and betrays him.", "After Constantine hands Keiran over, Desmond's soldiers beat the swordmaster.", ["41", "43"], "prophecy"],
  ["d042", "medium", "Who was Desmond's uncle on his mother's side?", "Griffin.", "Tula, Griffin's sister, is Desmond's mother. His father is Orry Atreides.", ["42", "44", "B"], "prophecy"],
  ["d043", "difficult", "How is Keiran related to the man the Harkonnens blame for Griffin's death?", "Keiran is a descendant of Vorian Atreides.", "Vorian fought in the war against the thinking machines.", ["43", "H"], "prophecy"],
  ["d044", "difficult", "Who is the only member of Orry's family to survive Tula's attack?", "Albert.", "Tula attacks Orry's family to get revenge for her brother Griffin's death.", ["44", "H"], "prophecy"],
  ["d045", "difficult", "Which member of House Richese does Desmond burn for threatening the Emperor?", "Duke Ferdinand, Pruwet's father.", "Ferdinand turns against Javicco after Desmond kills his son.", ["45", "H"], "prophecy"],
  ["d046", "difficult", "On a family tree, what does an italic name in a dashed box mean?", "It marks a brother or sister who has no card of their own.", "Dashed boxes mark siblings. Italics identify people without their own numbered card.", ["A"], "other"],
  ["d047", "medium", "How does a family tree show a partner and a descendant?", "A double line marks a partner. Descendants appear below.", "Parents and earlier ancestors appear above the person the card is about.", ["A"], "other"],
  ["d048", "medium", "Who are the mothers of Javicco's two children?", "Natalya is Ynez's mother. Francesca is Constantine's.", "Ynez and Constantine have the same father, Emperor Javicco.", ["B"], "prophecy"],
  ["d049", "difficult", "Who are Desmond's grandparents on his mother's side?", "Vergyl and Sonia Harkonnen.", "Their daughter Tula is Desmond's mother. His father is Orry Atreides.", ["B", "H"], "prophecy"],
  ["d050", "difficult", "What do the early Sisters and Jessica use to reach their ancestors' memories?", "The early Sisters use Rossak poison. Jessica uses the Water of Life.", "The early Sisterhood uses Rossak poison in the Agony. Jessica transforms the Water of Life on Arrakis.", ["C", "G"], "other"],
  ["d051", "difficult", "On which planet did the Sisterhood begin, and where is its school?", "It began on Rossak. Its school is on Wallach IX.", "Rossak is a jungle world. Wallach IX is where the Sisterhood trains its acolytes.", ["C"], "prophecy"],
  ["d052", "difficult", "How does the Corrino imperial capital change between the two eras?", "Salusa Secundus in Prophecy, Kaitain in Paul's time.", "House Corrino holds the throne at the start of both stories.", ["C", "E"], "other"],
  ["d053", "medium", "Why does the Spacing Guild need spice from Arrakis?", "Its Navigators use spice to find safe routes between the stars.", "Spice, also called melange, is found only on Arrakis.", ["C"], "part1"],
  ["d054", "easy", "Which city do the Atreides move to in Part One and the Fremen take in Part Two?", "Arrakeen.", "Arrakeen is the capital. The nearby Shield Wall shelters the city from storms and sandworms.", ["D"], "part2"],
  ["d055", "medium", "Where does Duncan take Paul and Jessica before the Sardaukar find them?", "Liet-Kynes's ecological station.", "They go there after Arrakeen falls. Duncan dies giving Paul and Jessica time to escape.", ["D", "05"], "part1"],
  ["d056", "medium", "Which Fremen agent serves the order based on Wallach IX during Prophecy?", "Mikaela.", "She works in the imperial capital while secretly reporting to the Sisterhood.", ["E", "34"], "prophecy"],
  ["d057", "medium", "What does the Sisterhood want in Valya's time and later in Paul's?", "Valya wants a Sister on the throne. In Paul's time, the order wants the Kwisatz Haderach to be born.", "The Sisters influence the Great Houses by arranging marriages and sending Truthsayers to advise them.", ["E", "G"], "other"],
  ["d058", "medium", "Why does the Empire use Mentats to do the work computers once did?", "Thinking machines were banned after humanity's war against them.", "Mentats train to do complex calculations in their heads.", ["F", "C"], "other"],
  ["d059", "easy", "Which ban do Pruwet and the Sisterhood both break?", "Both break the ban on thinking machines.", "Pruwet's toy is a mechanical lizard. The Sisterhood uses Anirul to keep its breeding records.", ["F", "G"], "prophecy"],
  ["d060", "difficult", "Which two Fremen titles mean “voice from the outer world” and “the one who will lead us to paradise”?", "Lisan al-Gaib means “voice from the outer world”. Mahdi means “the one who will lead us to paradise”.", "Stilgar sees Paul as the promised leader, while Chani questions the prophecy.", ["I", "09", "10"], "part2"],
  ["d061", "easy", "What power helps Paul and Jessica escape but fails when Valya uses it on Desmond?", "The Voice.", "Paul and Jessica use it on the people holding them. Desmond can resist Valya's command.", ["G", "42"], "other"],
  ["d062", "difficult", "Which of Dorotea's followers survives and later serves Valya?", "Sister Avila.", "She later helps both Valya and Tula.", ["H"], "prophecy"],
  ["d063", "difficult", "Which Suk doctor studies the virus in Prophecy?", "Sister Nazir.", "Nazir trained with the Sisterhood before becoming a Suk doctor.", ["H"], "prophecy"],
  ["d064", "difficult", "Which of Valya's parents does she use the Voice on after the Agony?", "Her mother, Sonia.", "Sonia and Vergyl are the parents of Valya, Tula and Griffin.", ["H"], "prophecy"],
  ["d065", "easy", "Why do the Fremen avoid a steady beat when walking but use one with a thumper?", "The sandwalk avoids attracting worms. A thumper calls one closer.", "Once the worm is close, a rider can climb onto it with maker hooks.", ["I"], "part2"],
  ["d066", "difficult", "Which two Fremen names mean “desert spring” and “the strength at the base of the pillar”?", "Sihaya means “desert spring”. Usul means “the strength at the base of the pillar”.", "Sihaya is Chani's secret name. Usul is Paul's private sietch name.", ["I", "10"], "part2"],
  ["d067", "difficult", "How much water does a good stillsuit lose in a day?", "Just enough to fill a thimble.", "The suit saves water by recycling it. The Fremen even recover water from their dead.", ["I"], "part1"],
  ["d068", "difficult", "Which two names do Paul and Chani discuss in the Part Three trailers?", "Leto and Ghanima.", "The trailers also show Chani challenging Paul's rule. The order of those scenes is unclear.", ["J"], "other"],
  ["d069", "difficult", "In the trailers, what does Jessica say Paul did that his father never did?", "Started a war.", "Paul is now Emperor and his war has spread to other worlds.", ["J"], "other"],
  ["d070", "difficult", "Which Face Dancer appears in the Part Three trailers, and which appears in Prophecy?", "Scytale and Theodosia.", "Scytale brings a ghola to Paul's court. Theodosia uses her gift to help Valya.", ["J", "30"], "other"],
  ["d071", "difficult", "What stains the lips of some Mentats in the novels?", "Sapho juice.", "Sapho is a stimulant. It leaves a red stain on the lips of Mentats who drink it.", ["K"], "other"],
  ["d072", "difficult", "Who do Paul and Chani lose in a Sardaukar raid in the first novel?", "Their baby son, Leto.", "In the novel, roughly two years pass while Paul lives with the Fremen.", ["K"], "other"],
  ["d073", "difficult", "In the novels, which machine general is Vorian Atreides's father?", "Agamemnon.", "Vorian lives for centuries in the novels. Prophecy mentions him in connection with Griffin's death.", ["K", "H"], "other"],
  ["d074", "difficult", "Which two Prophecy characters does the deck say were created for the TV series?", "Desmond Hart and Theodosia.", "The series also draws on novels by Brian Herbert and Kevin J. Anderson.", ["K"], "other"],
  ["d075", "difficult", "Which friend of the Emperor refuses to fight Paul after Feyd dies in the novel?", "Count Fenring.", "Fenring is both Margot's husband and Shaddam's friend.", ["K"], "other"]
];
const HOUR = 3600000;
const STATUS = {all: "All", incorrect: "Incorrect", correct: "Correct", unanswered: "Unanswered"};
const LEVEL = {easy: "Easy", medium: "Medium", difficult: "Hard"};
const SOURCE = {part1: "Dune (2021)", part2: "Dune: Part Two", prophecy: "Dune: Prophecy", other: "Other"};
const GROUPS = {sources: Object.keys(SOURCE), levels: Object.keys(LEVEL)};
const DECK = BANK.map(([id, level, prompt, answer, detail, refs, source]) => ({id, level, prompt, answer, detail, refs, source}));
const BY_ID = new Map(DECK.map(q => [q.id, q]));
function shuffle(items) {
  const order = [...items];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}
function restore(value) {
  const raw = value && typeof value === "object" ? value : {};
  let order = Array.isArray(raw.order) ? [...new Set(raw.order.filter(id => BY_ID.has(id)))] : [];
  const known = new Set(order);
  order = order.concat(shuffle(DECK.map(q => q.id).filter(id => !known.has(id))));
  const records = {};
  for (const id of order) {
    const r = raw.records?.[id];
    if (!r || typeof r !== "object") continue;
    const status = ["correct", "incorrect"].includes(r.status) ? r.status : "unanswered";
    records[id] = {status, seen: Number.isFinite(r.seen) ? r.seen : 0, graded: Number.isFinite(r.graded) ? r.graded : 0};
  }
  function selection(name, fallback) {
    const saved = raw[name];
    return Array.isArray(saved) ? GROUPS[name].filter(k => saved.includes(k)) : fallback;
  }
  return {
    order, records,
    reviewQueue: Array.isArray(raw.reviewQueue)
      ? [...new Set(raw.reviewQueue.filter(id => records[id]?.status === "incorrect"))] : [],
    freshBeforeReview: Number.isInteger(raw.freshBeforeReview) && raw.freshBeforeReview >= 0 && raw.freshBeforeReview <= 3
      ? raw.freshBeforeReview : Number(records[raw.current]?.status === "incorrect"),
    levels: selection("levels", Object.hasOwn(LEVEL,raw.level) ? [raw.level] : [...GROUPS.levels]),
    sources: selection("sources", [...GROUPS.sources]),
    current: BY_ID.has(raw.current) ? raw.current : null,
    lastSkipped: BY_ID.has(raw.lastSkipped) ? raw.lastSkipped : null
  };
}
function pool(state, filters = state) {
  return state.order.filter(id => {
    const q = BY_ID.get(id);
    return filters.levels.includes(q.level) && filters.sources.includes(q.source);
  });
}
function statusOf(state, id) { return state.records[id]?.status || "unanswered"; }
function eligible(state, id, now) {
  const r = state.records[id];
  return !r || r.status === "unanswered" || (r.status === "incorrect" && now >= r.graded + HOUR);
}
function drawReview(state, due) {
  const eligibleIds = new Set(due);
  state.reviewQueue = state.reviewQueue.filter(id => eligibleIds.has(id));
  if (!state.reviewQueue.length) {
    const byMissTime = due.slice().sort((a,b) => state.records[a].graded - state.records[b].graded);
    const batch = shuffle(byMissTime);
    // Even a chance shuffle back into the original miss order should feel like a new round.
    if (batch.length > 1 && batch.every((id,i) => id === byMissTime[i])) {
      const j = 1 + Math.floor(Math.random() * (batch.length - 1));
      [batch[0], batch[j]] = [batch[j], batch[0]];
    }
    state.reviewQueue = batch;
  }
  state.freshBeforeReview = 1 + Math.floor(Math.random() * 3);
  return state.reviewQueue.shift();
}
function choose(state, now) {
  const ids = pool(state).filter(id => id !== state.lastSkipped);
  const due = ids.filter(id => statusOf(state,id) === "incorrect" && eligible(state,id,now));
  const unanswered = ids.filter(id => statusOf(state,id) === "unanswered");
  if (due.length && (!unanswered.length || state.freshBeforeReview === 0)) return drawReview(state, due);
  if (!unanswered.length) return null;
  state.freshBeforeReview = Math.max(0, state.freshBeforeReview - 1);
  return unanswered.find(id => !state.records[id]?.seen) || unanswered[0];
}
function seen(state, id, now) {
  const record = state.records[id] ||= {status:"unanswered", seen:0, graded:0};
  // Keep last-appearance order stable even when two cards open in one millisecond.
  record.seen = Math.max(now, 1 + Math.max(0,...Object.values(state.records).map(r => r.seen)));
}
function grade(state, id, result, now) {
  const r = state.records[id] ||= {seen: now};
  state.reviewQueue = state.reviewQueue.filter(queued => queued !== id);
  r.status = result;
  r.graded = now;
  if (state.current === id) state.current = null;
}
function skip(state, id, now) {
  seen(state, id, now);
  grade(state, id, "unanswered", 0);
  state.order = state.order.filter(item => item !== id);
  state.order.push(id);
  state.lastSkipped = id;
}
function listed(state, filter) {
  return pool(state).filter(id => filter === "all" || filter === statusOf(state,id))
    .sort((a,b) => (state.records[b]?.seen || 0) - (state.records[a]?.seen || 0));
}
function startPage() {
  const $ = id => document.getElementById(id);
  const key = "dune-recall/v1";
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(key)); } catch { /* A fresh or unavailable store starts a new deck. */ }
  let state = restore(raw);
  let route = "", shown = null, flipped = false, timer = 0, savedScroll = 0, lastIndexFocus = null;
  let filter = "all";
  const card = $("card-area");
  // Header height changes when source badges wrap or Skip is hidden.
  if (typeof ResizeObserver !== "undefined") {
    const headerObserver = new ResizeObserver(([entry]) => {
      card.style.setProperty("--card-head-height", entry.contentRect.height + "px");
    });
    headerObserver.observe(card.querySelector(".card-head"));
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let turnTimer = 0;
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); }
    catch { $("storage-warning").hidden = false; }
  };
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  function icon(symbol) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    use.setAttribute("href", "#" + symbol);
    svg.append(use);
    return svg;
  }
  function makeBadge(group, value) {
    if (group === "sources") return make("span", SOURCE[value], "badge source-badge");
    const badge = make("span", undefined, "badge");
    badge.dataset.level = value;
    badge.append(icon("level-" + value), document.createTextNode(LEVEL[value]));
    return badge;
  }
  function questionBadges(q) {
    return [makeBadge("levels", q.level), makeBadge("sources", q.source)];
  }
  function syncFilters() {
    const active = Object.keys(GROUPS).some(key => state[key].length !== GROUPS[key].length);
    const toggle = $("open-study-filters");
    toggle.textContent = active ? "Filters (" + pool(state).length + ")" : "Filters";
    toggle.dataset.active = String(active);
    toggle.setAttribute("aria-label", active ? "Filters, " + pool(state).length + " matching questions" : "Filters");
  }
  function readChoices() {
    return Object.fromEntries(Object.entries(GROUPS).map(([key, values]) =>
      [key, values.filter(value => choiceButtons[value].getAttribute("aria-pressed") === "true")]));
  }
  function countChoices() {
    const n = pool(state, readChoices()).length;
    $("filter-total").textContent = n + (n === 1 ? " question" : " questions");
  }
  function showChoices(filters) {
    for (const [group, values] of Object.entries(GROUPS)) {
      for (const value of values) choiceButtons[value].setAttribute("aria-pressed", String(filters[group].includes(value)));
    }
    countChoices();
  }
  function go(value) {
    if (location.hash.slice(1) === value) renderRoute();
    else location.hash = value;
  }
  function openIndex(status) {
    filter = Object.hasOwn(STATUS,status) ? status : "all";
    go("index/" + filter);
  }
  function progress() {
    const ids = pool(state);
    const count = {correct:0, incorrect:0, unanswered:0};
    ids.forEach(id => count[statusOf(state,id)]++);
    for (const [s,n] of Object.entries(count)) $(s+"-n").textContent = n;
    const answered = count.correct + count.incorrect;
    $("progress-label").textContent = answered + " of " + ids.length + " answered";
    $("meter").hidden = !ids.length;
    $("meter").setAttribute("aria-valuemin","0");
    $("meter").setAttribute("aria-valuemax", ids.length);
    $("meter").setAttribute("aria-valuenow", answered);
    for (const s of ["correct","incorrect"]) $(s+"-bar").style.width = (ids.length ? 100 * count[s] / ids.length : 0) + "%";
  }
  function showFace() {
    const q = BY_ID.get(shown);
    if (!q) return;
    $("card-area").dataset.side = flipped ? "answer" : "question";
    $("flashcard").scrollTop = 0;
    $("reveal").inert = flipped;
    $("grading").inert = !flipped;
    const label = flipped
      ? [SOURCE[q.source], LEVEL[q.level], q.answer, q.detail, ...q.refs.map(ref => "Card " + ref + ", " + TITLES[ref]), "Show question"]
      : [SOURCE[q.source], LEVEL[q.level], q.prompt, "Reveal answer"];
    $("flashcard").setAttribute("aria-label", label.join(". "));
  }
  function displayCard(id) {
    endTurn();
    $("card-area").hidden = !id;
    $("empty-practice").hidden = Boolean(id);
    $("skip").hidden = route !== "practice" || !id;
    $("resume-skipped").hidden = true;
    shown = id;
    flipped = false;
    if (id) {
      const q = BY_ID.get(id);
      $("prompt").textContent = q.prompt;
      $("answer").textContent = q.answer;
      $("explanation").textContent = q.detail;
      $("badge").replaceChildren(...questionBadges(q));
      $("refs").replaceChildren(...q.refs.map(ref => {
        const line = make("span", undefined, "citation");
        line.append(make("b", "Card " + ref), document.createTextNode(" (" + TITLES[ref] + ")"));
        return line;
      }));
      seen(state, id, Date.now());
      save();
      showFace();
      return;
    }
    const ids = pool(state);
    if (!ids.length) {
      $("empty-title").textContent = "No matching questions";
      $("empty-note").textContent = "Change the source or difficulty filters to continue.";
      return;
    }
    const next = Math.min(...ids.filter(i => statusOf(state,i) === "incorrect").map(i => state.records[i].graded + HOUR));
    const skipped = ids.includes(state.lastSkipped) && statusOf(state,state.lastSkipped) === "unanswered";
    if (skipped) {
      $("resume-skipped").hidden = false;
      $("empty-title").textContent = "Last available question skipped";
      $("empty-note").textContent = "It’s still in Unanswered. You can return to it now.";
    } else if (Number.isFinite(next)) {
      const mins = Math.max(1, Math.ceil((next-Date.now())/60000));
      $("empty-title").textContent = "Caught up for now";
      $("empty-note").textContent = "Your next missed question returns in "+mins+(mins===1?" minute.":" minutes.");
    } else {
      $("empty-title").textContent = "Every answer correct";
      $("empty-note").textContent = "You’ve recalled every question in this selection. Revisit any of them in the index.";
    }
    if (Number.isFinite(next)) timer = setTimeout(renderRoute, Math.min(60000,Math.max(100,next-Date.now())));
  }
  function renderIndex() {
    const ids = listed(state,filter);
    const controls = $("filters");
    controls.replaceChildren();
    for (const [key,label] of Object.entries(STATUS)) {
      const b=make("button",label);
      b.type="button"; b.dataset.filter=key; b.setAttribute("aria-pressed",String(key===filter)); controls.append(b);
    }
    $("list-count").textContent=ids.length+" question"+(ids.length===1?"":"s");
    const rows=document.createDocumentFragment();
    for (const id of ids) {
      const q=BY_ID.get(id), s=statusOf(state,id), li=make("li"), b=make("button",undefined,"question-row");
      b.type="button"; b.dataset.id=id;
      const meta=make("span",undefined,"row-meta");
      const status = make("span", STATUS[s], "row-status");
      meta.append(...questionBadges(q), status);
      if (!state.records[id]?.seen) meta.append(make("span", "Never seen"));
      b.append(make("span",q.prompt,"row-title"),meta);
      li.append(b); rows.append(li);
    }
    $("questions").replaceChildren(rows);
    $("empty-list").hidden=!!ids.length;
    $("empty-list").textContent = filter === "all" || !pool(state).length
      ? "No questions match the selected sources and difficulty levels."
      : "No " + STATUS[filter].toLowerCase() + " questions match these filters.";
  }
  function renderRoute() {
    clearTimeout(timer);
    const parts=location.hash.slice(1).split("/");
    const detail=parts[0]==="card" && BY_ID.has(parts[1]);
    const index=parts[0]==="index";
    const previous=route;
    route=detail?"detail":index?"index":"practice";
    if (previous==="index" && detail) savedScroll=$("page-scroll").scrollTop;
    if (index) filter=Object.hasOwn(STATUS,parts[1])?parts[1]:"all";
    syncFilters();
    for (const [tab,active] of [["practice",route==="practice"],["library",route!=="practice"]]) {
      if (active) $("nav-"+tab).setAttribute("aria-current","page"); else $("nav-"+tab).removeAttribute("aria-current");
    }
    $("page-title").textContent=detail?"Review question":index?"Question index":"Current question";
    $("library").hidden=!index; $("practice").hidden=index;
    $("open-study-filters").hidden=detail; $("back-index").hidden=!detail; $("progress").hidden=detail;
    if (index) {
      endTurn(); shown=null; flipped=false;
      renderIndex();
    } else {
      if (!detail && (!state.current || !pool(state).includes(state.current) || !eligible(state,state.current,Date.now()))) state.current=choose(state,Date.now());
      if (!detail && state.current) state.lastSkipped = null;
      const id = detail ? parts[1] : state.current;
      if (!id || id !== shown || previous !== route) displayCard(id);
      if (!detail && !id) save();
      progress();
    }
    if (previous && previous!==route) {
      if (index && previous==="detail") {
        const row=$("questions").querySelector('[data-id="'+lastIndexFocus+'"]');
        (row || $("page-title")).focus({preventScroll:true});
        $("page-scroll").scrollTop=savedScroll;
      } else { $("page-scroll").scrollTop=0; $("page-title").focus({preventScroll:true}); }
    }
  }
  function score(result) {
    if (!shown || !flipped || card.dataset.turn) return;
    const r=route;
    grade(state,shown,result,Date.now());
    $("announce").textContent=result==="correct"?"Marked correct.":"Marked incorrect. Due again in one hour.";
    if (r==="detail") { save(); openIndex(filter); return; }
    renderRoute();
    (shown?$("flashcard"):$("browse")).focus({preventScroll:true});
  }
  function endTurn() {
    clearTimeout(turnTimer);
    delete card.dataset.turn;
  }
  function startTurnPhase(phase) {
    clearTimeout(turnTimer);
    card.dataset.turn = phase;
    // Stylesheets or system settings can suppress an animation and its end event.
    turnTimer = setTimeout(advanceTurn, 220);
  }
  function advanceTurn() {
    if (card.dataset.turn === "out") {
      flipped = !flipped;
      showFace();
      if (!reducedMotion.matches) {
        startTurnPhase("in");
        return;
      }
    }
    endTurn();
  }
  function flipCard() {
    if (!shown || card.dataset.turn) return;
    if (reducedMotion.matches) {
      flipped = !flipped;
      showFace();
    } else {
      startTurnPhase("out");
    }
  }
  card.addEventListener("animationend", event => {
    if (event.target === card && event.animationName === "turn-" + card.dataset.turn) advanceTurn();
  });
  reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches && card.dataset.turn) advanceTurn();
  });
  $("flashcard").addEventListener("click", flipCard);
  $("card-area").addEventListener("click", event => {
    if (!event.target.closest("button")) flipCard();
  });
  $("reveal").addEventListener("click", () => {
    if (!shown || flipped || card.dataset.turn) return;
    $("flashcard").focus({preventScroll: true});
    flipCard();
  });
  $("skip").addEventListener("click", () => {
    if (route !== "practice" || !shown || card.dataset.turn) return;
    skip(state, shown, Date.now());
    $("announce").textContent = "Skipped. Question marked unanswered.";
    renderRoute();
    (shown ? $("flashcard") : $("resume-skipped")).focus({preventScroll:true});
  });
  $("resume-skipped").addEventListener("click", () => {
    if (!state.lastSkipped) return;
    state.current = state.lastSkipped;
    state.lastSkipped = null;
    renderRoute();
    $("flashcard").focus({preventScroll:true});
  });
  $("wrong").addEventListener("click",()=>score("incorrect"));
  $("right").addEventListener("click",()=>score("correct"));
  $("nav-practice").addEventListener("click",()=>{ if (route!=="practice") go("practice"); });
  $("nav-library").addEventListener("click",()=>openIndex(filter));
  $("browse").addEventListener("click",()=>openIndex("all"));
  $("back-index").addEventListener("click",()=>openIndex(filter));
  $("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]"); if(b)openIndex(b.dataset.filter);});
  $("progress").addEventListener("click",e=>{const b=e.target.closest("[data-status]"); if(b)openIndex(b.dataset.status);});
  $("questions").addEventListener("click",e=>{
    const b=e.target.closest("[data-id]");
    if (b) { lastIndexFocus=b.dataset.id; go("card/"+b.dataset.id); }
  });
  const choiceButtons = {};
  for (const [group, values] of Object.entries(GROUPS)) {
    const container = $("choices-" + group);
    container.replaceChildren(...values.map(value => {
      const button = make("button", undefined, "badge-choice");
      button.append(makeBadge(group, value));
      button.type = "button";
      button.value = value;
      button.addEventListener("click", () => {
        const selected = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!selected));
        countChoices();
      });
      choiceButtons[value] = button;
      return button;
    }));
  }
  const filterDialog = $("study-filters");
  $("open-study-filters").addEventListener("click", () => {
    showChoices(state);
    filterDialog.showModal();
  });
  $("reset-filters").addEventListener("click", () => showChoices(GROUPS));
  $("close-filters").addEventListener("click", () => filterDialog.close());
  $("apply-filters").addEventListener("click", () => {
    Object.assign(state, readChoices());
    filterDialog.close();
    save();
    renderRoute();
  });
  window.addEventListener("hashchange",renderRoute);
  window.addEventListener("storage",e=>{
    if (e.key!==key) return;
    try { state=restore(JSON.parse(e.newValue)); } catch {return;}
    // Updating history alone must not ping-pong writes between open tabs.
    if (route==="index") renderIndex();
    if (route==="practice") {
      if (!shown || state.current !== shown || !pool(state).includes(shown) || !eligible(state,shown,Date.now())) renderRoute();
      else progress();
    }
    syncFilters();
  });
  document.addEventListener("visibilitychange",()=>{if (!document.hidden && route==="practice" && !shown) renderRoute();});
  $("open-help").addEventListener("click",()=>$("about").showModal());
  $("close-help").addEventListener("click",()=>$("about").close());
  $("about").addEventListener("click",e=>{ if (e.target===$("about")) {
    const r=$("about").getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) $("about").close();
  }});
  const assetBase=new URL("./",document.baseURI).href;
  const standalone = window.matchMedia("(display-mode: standalone)");
  const embedded = window.top !== window.self;
  let installedHere = Boolean(navigator.standalone);
  function pwaStatus() {
    const installed = installedHere || standalone.matches;
    $("open-browser").hidden = !embedded || installed;
    let note = "Open your browser menu and choose Install app or Add to Home screen, if available.";
    if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
      note = "In Safari, tap Share, then Add to Home Screen. If shown, turn on Open as Web App and tap Add.";
    }
    if (embedded) note = "Open Dune Quiz in its own browser tab to install it.";
    if (installed) note = "Dune Quiz is installed.";
    $("install-note").textContent = note;
  }
  window.addEventListener("appinstalled", () => {
    installedHere = true;
    pwaStatus();
  });
  standalone.addEventListener?.("change", pwaStatus);
  pwaStatus();
  $("offline-note").textContent = "Preparing the deck for offline use…";
  if ("serviceWorker" in navigator && window.isSecureContext) {
    const workers = navigator.serviceWorker;
    const script = new URL("app.js", assetBase);
    const controlled = () => {
      if (workers.controller?.scriptURL === script.href) {
        $("offline-note").textContent = "Ready offline. This device has a copy of all 300 questions.";
      }
    };
    const failed = () => {
      if (!workers.controller) $("offline-note").textContent = "Offline setup could not finish. Reopen the site online to try again.";
    };
    workers.addEventListener("controllerchange", controlled);
    workers.register(script, {scope: assetBase, updateViaCache: "none"}).then(registration => {
      const watch = () => {
        const worker = registration.installing;
        if (!worker) return;
        const check = () => { if (worker.state === "redundant") failed(); };
        worker.addEventListener("statechange", check);
        check();
      };
      registration.addEventListener("updatefound", watch);
      watch();
      return workers.ready.then(controlled);
    }).catch(failed);
    controlled();
  } else {
    $("offline-note").textContent = "For offline use and installation, open the site over HTTPS or localhost in a browser that supports service workers.";
  }
  save();
  renderRoute();
}
if (typeof document !== "undefined") startPage();
else if (typeof ServiceWorkerGlobalScope !== "undefined" && self instanceof ServiceWorkerGlobalScope) startWorker(self);
