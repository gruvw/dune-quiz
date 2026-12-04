"use strict";

// The same script supplies the page and its offline worker.
const MARK_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><rect width=\"32\" height=\"32\" rx=\"8\" fill=\"#0B57D0\"/><path d=\"M9 7h6.5a9 9 0 0 1 0 18H9zm4.5 4v10h2a5 5 0 0 0 0-10z\" fill=\"#fff\" fill-rule=\"evenodd\"/></svg>";
const ICONS = {
  "192": "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAAA8FBMVEX////+/v78/f76+/75+/33+f31+P3z9vzt8/vp7/vf6fjR3/bI2fTE1vPA0/K90fK4zvGtx++mwe2fveyStOqMsOiJreiDqed5ouVnluFekOBUid1Gf9tBfNo4dtgwcNcnatUiZ9QdY9MZYNITXNESXNEQWtEPWtANWNALV9ALV88KVs8LVcsKVcwLVcoLVMoKVMsLVMkLU8cKU8gKUsYKUcQKUcIKUcEKUMAKUL8KT70JT70KTrsJTbkJTLUJSa8JSK0JR6sJR6oJR6kJRqkJRqcJRaYJRaQIRKIIQ6AIQ58IQp8IQp4IQp0IQZ0IQZxaR4RXAAAEoUlEQVR42u2dbVvaSBSGx9oWUavW4hsCVXzjLIWgIG+CCFIqAsn//zeL7l7d1jrJ6AYy99U+X0lCbiZkZs6ceY4SQ13cusPu1bnMXOWr7r3bM/4iZXRUa9ItyFxV6LvNsACc8U1eIlChO3JCAGh6VYlMda/xPwGqXlkiVSXo9/MFcLyKRK6KV3wtwKAtVqj99VUA9TuxRne1lwN8q4lFqg1eCFCc5MUq5d0vLwFodcQ6dZrmAP2GWKh6zxRgVBArVRqaAXhirTwTAFcslhsI8NdYrNY4CMDy+//1Bp8A3Iv1cv0APAHI0wOMCPcv+aEOoF9CAEj55nmAdkMgqjefA3A6glGn+AzAWEAa/wpwJyh9ewpQu2QBXFafAMAaQGT4M8BAcBr8CFC+5gFcX/wA4AlQ3n8AjQoRoFL/DuCKYJvgAaBRZgKUq/8CeCLcJpgCODUqwJXzCDAWrEaPAH0uQP8BoJ3nAhRaU4CJgDWZAvTJAANR5yUyQKmobgWtnnpdL6YM9WYpvrKR2El+PptVX6buZwrwXe9Wt1LHs+gJVGc+AI8Q63vZsAFuVGt+AA+P1Hoy3Ha4VqW5AkwV3z4Mc3KvZN4ASi1uHoQGcB4FgFJvP4XWCtEAKBXbOWMDKLWShgOoN4kTNsC0ET7DAVQsCQdQC4kcG0Cpj6dwAPXhCA6gVrNwALV6BAdQa6dwALVJB1BbdICFJBxAvc/AAdTKKRxAJWwB+Om4k8N0cnsjZjS6TtsI8I9yqUTc4CE6sxbggWF/LZBg12aAqVIfgmYHWbsBRJIBD9In2wHkaNM/2nJgO4DI7mLIY6J5A0hqyS/8e2g/gGTiofZm8weQtE8bLB0DACT1Vn/2HgFA9vRnryMARP82XcwiALLLoY0nogGQfe3pGwwAWdd2BccMgMyC7vwUA0DfBFsQAO2/YA0CkNO9iGI5BoBs6S6QgQCkdRfYhwDk3msusAMBkLVQJpYRAmyH0hdHCJDUxYcoABnNBZYpAAe6WRkF4EjXk1EATnSLHX8A/jxCv8mfGP8axXdk+KEEfTCHH07jJzT0KSV+Uo8Pq9ADW/jQ4gY8uEsPr+MXOOhLTPRFPvoyK32hm55qQE/2gKfb0BOe4ClngUl/72xO+jNJu9wRWwHOsImvx9kDXuoxPvn7N02/p2+AwG9BoW8Com/Dom+Eo29FpG8GpW/HhW+Ipm9Jp5sCwG0Z6MYYcGuS2C7aHAZuzxOuQRLeogpvEoa3acMb5c3UqnBhKb48a6tCvFkk3q4Tb5jKt6zFmwbjbZv5xtl463K8eTzfvh9fQIFfwgJfRIRfxgVfSIdfyohfTApfzotfUI1f0g5fVJBf1pFfWJNf2pRfXJZf3pdfYBlf4lr4Rcb5Zd6nPZqVfXK9J6YA0rJwXNRpijmAFCeWRUzz7hd5CcB0wG1VvK6mnfPq14nrFk1x7vS/pt9C96Btx+23v/p86LtS73gWRLwqXlFeCyBS9cpR337V/4DAXIlm0BVm+ur3Anskg2QPZ3wTyTu10B05wUeZZau0Jt05Dy8KfbdpdKBxus3FrTvsti/PZz7hvWx3792e8ff8DTonBEJWpm/EAAAAAElFTkSuQmCC",
  "512": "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"
};
const RELEASE = "abdf8774fb60";
function manifest(scope) {
  return {
    id: scope, name: "Dune Quiz", short_name: "Dune Quiz",
    description: "Offline practice with 300 questions from the Dune flashcard deck.",
    lang: "en", start_url: scope, scope, display: "standalone",
    background_color: "#ffffff", theme_color: "#ffffff",
    icons: [{src: new URL("icon.svg", scope).href, sizes: "any", type: "image/svg+xml", purpose: "any"}, ...[192, 512].map(size => ({
      src: new URL("icon-" + size + ".png", scope).href,
      sizes: size + "x" + size, type: "image/png", purpose: "any maskable"
    }))]
  };
}

function startWorker(worker) {
  const scope = worker.registration.scope;
  const prefix = "dune-recall:" + scope + ":";
  const cacheKey = prefix + RELEASE;
  const url = name => new URL(name, scope).href;
  const shell = ["index.html", "style.css", "app.js"].map(url);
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
    if (href === url("manifest.webmanifest")) {
      event.respondWith(new Response(JSON.stringify(manifest(scope)), {headers: {"Content-Type": "application/manifest+json"}}));
      return;
    }
    if (href === url("icon.svg")) {
      event.respondWith(new Response(MARK_SVG, {headers: {"Content-Type": "image/svg+xml"}}));
      return;
    }
    for (const size of [192, 512]) {
      if (href === url("icon-" + size + ".png")) {
        const bytes = Uint8Array.from(atob(ICONS[size]), ch => ch.charCodeAt(0));
        event.respondWith(new Response(bytes, {headers: {"Content-Type": "image/png"}}));
        return;
      }
    }
    // Only own the three app files and the directory's start URL.
    const asset = href === scope ? shell[0] : href;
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
  ["e001", "easy", "Who chooses the Fremen name Muad'Dib?", "Paul Atreides", "Stilgar gives him the private sietch name Usul.", ["01"]],
  ["e002", "easy", "Who is Paul's mother?", "Lady Jessica", "She trains Paul in the Voice.", ["02"]],
  ["e003", "easy", "Which duke takes his family from Caladan to Arrakis?", "Duke Leto Atreides I", "The Emperor gives House Atreides control of the spice planet.", ["03"]],
  ["e004", "easy", "Who is Paul's unborn sister?", "Alia Atreides", "Her mind awakens when Jessica drinks the Water of Life.", ["04"]],
  ["e005", "easy", "Which Atreides swordmaster is played by Jason Momoa?", "Duncan Idaho", "Leto sends him to Arrakis to meet the Fremen.", ["05"]],
  ["e006", "easy", "Who drills Paul in shield fighting on Caladan?", "Gurney Halleck", "He serves as the Atreides warmaster.", ["06"]],
  ["e007", "easy", "Who is House Atreides's Mentat?", "Thufir Hawat", "The Duke also trusts him with household security.", ["07"]],
  ["e008", "easy", "Which doctor betrays House Atreides?", "Wellington Yueh", "The Harkonnens hold his wife hostage.", ["08"]],
  ["e009", "easy", "Who leads Sietch Tabr?", "Stilgar", "He shelters Paul and Jessica in the desert.", ["09"]],
  ["e010", "easy", "Which Fremen warrior falls in love with Paul?", "Chani", "She fights alongside him while doubting the prophecy.", ["10"]],
  ["e011", "easy", "Who is the imperial ecologist on Arrakis?", "Liet-Kynes", "She oversees the transfer of the planet to House Atreides.", ["11"]],
  ["e012", "easy", "Who fights Paul in the desert duel in Part One?", "Jamis", "Paul fights as Jessica's champion.", ["12"]],
  ["e013", "easy", "Which Fremen fighter is Chani's close friend?", "Shishakli", "They raid Harkonnen spice harvesters together.", ["13"]],
  ["e014", "easy", "Who gives Jessica a crysknife in Arrakeen?", "Shadout Mapes", "The Fremen housekeeper tests Jessica's knowledge of prophecy.", ["14"]],
  ["e015", "easy", "Who is the elderly Reverend Mother of Sietch Tabr?", "Ramallo", "Jessica succeeds her during the Water of Life ceremony.", ["15"]],
  ["e016", "easy", "Who heads House Harkonnen in Paul's time?", "Baron Vladimir Harkonnen", "Rabban and Feyd-Rautha are his nephews.", ["16"]],
  ["e017", "easy", "Which Harkonnen governor is called the Beast?", "Glossu Rabban", "He oversees spice production on Arrakis for his uncle.", ["17"]],
  ["e018", "easy", "Who fights Paul as the Emperor's champion?", "Feyd-Rautha Harkonnen", "Their knife duel takes place after the battle for Arrakeen.", ["18"]],
  ["e019", "easy", "Who is the Baron's Mentat?", "Piter de Vries", "He helps plan the Harkonnen return to Arrakis.", ["19"]],
  ["e020", "easy", "Who is the Emperor in Part Two?", "Shaddam IV", "His daughter is Princess Irulan.", ["20"]],
  ["e021", "easy", "Which princess agrees to marry Paul?", "Irulan", "She asks him to spare her father's life.", ["21"]],
  ["e022", "easy", "Who tests Paul with the gom jabbar?", "Gaius Helen Mohiam", "She is a Bene Gesserit Reverend Mother.", ["22"]],
  ["e023", "easy", "Which Bene Gesserit agent seduces Feyd-Rautha?", "Lady Margot Fenring", "Her mission preserves his bloodline for the Sisterhood.", ["23"]],
  ["e024", "easy", "Who leads the Sisterhood in the main Prophecy storyline?", "Valya Harkonnen", "She serves as Mother Superior after Raquella.", ["24"]],
  ["e025", "easy", "Who is Valya Harkonnen's younger sister?", "Tula Harkonnen", "Tula oversees the acolytes at the Sisterhood's school.", ["25"]],
  ["e026", "easy", "Who founded the Sisterhood?", "Raquella Berto-Anirul", "She was its first Mother Superior.", ["26"]],
  ["e027", "easy", "Which devout Sister is Valya's early rival?", "Dorotea", "They disagree over the future of the breeding index.", ["27"]],
  ["e028", "easy", "Who serves as Javicco's Truthsayer at the start of Prophecy?", "Kasha Jinjo", "She has a close bond with Princess Ynez.", ["28"]],
  ["e029", "easy", "Who is Constantine Corrino's mother?", "Sister Francesca", "The Emperor is her former lover.", ["29"]],
  ["e030", "easy", "Which acolyte can change her face?", "Theodosia", "She can imitate voices as well as appearances.", ["30"]],
  ["e031", "easy", "Which young acolyte undergoes the Agony to contact Raquella?", "Lila", "She can reach Raquella through her ancestry.", ["31"]],
  ["e032", "easy", "Which acolyte warns Lila against the Agony?", "Jen", "She questions the risks of undergoing the trial so young.", ["32"]],
  ["e033", "easy", "Which acolyte comes from a family of martyrs?", "Emeline", "Her ancestors fought in the war against the thinking machines.", ["33"]],
  ["e034", "easy", "Which Fremen bartender secretly serves the Sisterhood?", "Mikaela", "She works in the imperial capital on Salusa Secundus.", ["34"]],
  ["e035", "easy", "Who is Valya and Tula's uncle?", "Evgeny Harkonnen", "He is the patriarch of their exiled family.", ["35"]],
  ["e036", "easy", "What is the name of Valya and Tula's dead brother?", "Griffin", "His death deepens their family's feud with the Atreides.", ["36"]],
  ["e037", "easy", "Which nephew of Valya and Tula enters imperial politics?", "Harrow", "His aunt Valya helps promote his political career.", ["37"]],
  ["e038", "easy", "Who is the Emperor in Prophecy season one?", "Javicco Corrino", "Ynez and Constantine are his children.", ["38"]],
  ["e039", "easy", "Who is Princess Ynez's mother?", "Empress Natalya", "She opposes her daughter's planned marriage to Pruwet.", ["39"]],
  ["e040", "easy", "Who is Javicco's daughter and heir?", "Princess Ynez", "The Sisterhood expects her to study on Wallach IX.", ["40", "C"]],
  ["e041", "easy", "Who is Ynez's half-brother?", "Constantine Corrino", "They share a father, Emperor Javicco.", ["41"]],
  ["e042", "easy", "Which soldier burns people from within?", "Desmond Hart", "His power earns him a position close to the Emperor.", ["42"]],
  ["e043", "easy", "Who teaches Princess Ynez swordplay?", "Keiran Atreides", "He is the imperial swordmaster.", ["43"]],
  ["e044", "easy", "Which young Atreides falls in love with Tula?", "Orry Atreides", "They meet in the flashback storyline.", ["44"]],
  ["e045", "easy", "Which young lord is betrothed to Ynez?", "Pruwet Richese", "Their fathers arrange the match.", ["45"]],
  ["e046", "easy", "On which planet is spice found?", "Arrakis", "The desert planet is also called Dune.", ["C"]],
  ["e047", "easy", "What is another name for spice?", "Melange", "It extends life and expands awareness.", ["C"]],
  ["e048", "easy", "What do the Fremen call a giant sandworm?", "Shai-Hulud", "The worms live in the open sands of Arrakis.", ["C"]],
  ["e049", "easy", "What suit recycles a wearer's water?", "A stillsuit", "It helps the Fremen survive in the desert.", ["C"]],
  ["e050", "easy", "What is a Fremen cave community called?", "A sietch", "Stilgar leads the community of Sietch Tabr.", ["C"]],
  ["e051", "easy", "What is a crysknife made from?", "A sandworm's tooth", "The Fremen treat the blade as sacred.", ["C"]],
  ["e052", "easy", "What is the capital city of Arrakis?", "Arrakeen", "The governor's palace is there.", ["C", "D"]],
  ["e053", "easy", "What is the ocean world of House Atreides?", "Caladan", "The family lives there before moving to Arrakis.", ["C"]],
  ["e054", "easy", "What is the industrial homeworld of the Harkonnens?", "Giedi Prime", "It is the seat of the Baron's House.", ["C"]],
  ["e055", "easy", "What aircraft has fast-beating, insect-like wings?", "An ornithopter", "Paul and Jessica fly one into a storm.", ["C", "F"]],
  ["e056", "easy", "What stake calls a sandworm by beating the sand?", "A thumper", "Its rhythmic vibration draws the worm.", ["C"]],
  ["e057", "easy", "Who are the Emperor's elite soldiers in Paul's time?", "The Sardaukar", "They fight alongside the Harkonnens against House Atreides.", ["C", "20"]],
  ["e058", "easy", "What is a human trained to calculate like a computer called?", "A Mentat", "Thufir Hawat serves House Atreides in this role.", ["C", "07"]],
  ["e059", "easy", "What skill lets a Sister compel someone to obey?", "The Voice", "Jessica teaches Paul to use it.", ["C", "02"]],
  ["e060", "easy", "What is the assembly of the Great Houses called?", "The Landsraad", "It brings the Houses together in imperial politics.", ["C"]],
  ["e061", "easy", "What natural barrier shelters Arrakeen?", "The Shield Wall", "The mountain range protects the city from storms and sandworms.", ["D"]],
  ["e062", "easy", "What small animal gives Paul his war name?", "A desert mouse", "Muad'Dib survives on very little water.", ["F"]],
  ["e063", "easy", "What colour do the eyes of long-term spice users turn?", "Deep blue", "Spice affects the whole eye.", ["I"]],
  ["e064", "easy", "What sign of respect does Stilgar offer at Leto's table?", "He spits on the table.", "Giving up some of his own water honours his host.", ["I"]],
  ["e065", "easy", "Which House occupies the imperial throne at the start of both eras?", "House Corrino", "Its rulers include Javicco and, much later, Shaddam IV.", ["E"]],
  ["e066", "easy", "Which order seeks to breed the Kwisatz Haderach?", "The Bene Gesserit", "Its breeding programme spans generations.", ["C"]],
  ["e067", "easy", "Which organisation controls interstellar travel?", "The Spacing Guild", "Its Navigators use spice to chart safe routes.", ["C"]],
  ["e068", "easy", "What is a Fremen sietch leader called?", "A naib", "Stilgar holds this position at Sietch Tabr.", ["C"]],
  ["e069", "easy", "Which novel does Part Three adapt?", "Dune Messiah", "It is Frank Herbert's second Dune novel.", ["J"]],
  ["e070", "easy", "In the first novel, is Liet-Kynes a man or a woman?", "A man", "In the novel, Kynes is also Chani's father.", ["K"]],
  ["e071", "easy", "Who plays Paul Atreides in the films?", "Timothée Chalamet", "Paul begins the story as Duke Leto's heir.", ["01"]],
  ["e072", "easy", "Who plays Chani in the films?", "Zendaya", "Chani belongs to the Fremen of Sietch Tabr.", ["10"]],
  ["e073", "easy", "Who plays Duke Leto I?", "Oscar Isaac", "Leto hopes to win the Fremen as allies.", ["03"]],
  ["e074", "easy", "Who plays Feyd-Rautha in Part Two?", "Austin Butler", "Feyd is the Baron's chosen heir.", ["18"]],
  ["e075", "easy", "Who plays Stilgar in the films?", "Javier Bardem", "Stilgar becomes a committed believer in Paul's role as prophet.", ["09"]],
  ["m001", "medium", "What private sietch name does Stilgar give Paul?", "Usul", "Paul chooses Muad'Dib as his public war name.", ["01"]],
  ["m002", "medium", "Whose raids cripple the Harkonnen spice harvest?", "Paul's Fremen fighters", "The raids grow as Paul learns to live in the desert.", ["01"]],
  ["m003", "medium", "What does Paul drink before embracing the prophecy?", "The Water of Life", "His prescience deepens after he survives it.", ["01"]],
  ["m004", "medium", "What order did Jessica defy when Paul was born?", "To give Leto a daughter", "She chose to bear him a son despite the Sisterhood's breeding plan.", ["02"]],
  ["m005", "medium", "Which Fremen leader does Jessica best in the desert?", "Stilgar", "Her skill helps earn the Fremen's respect.", ["02"]],
  ["m006", "medium", "What role does Jessica inherit from Ramallo?", "Fremen Reverend Mother", "The succession takes place while Jessica is pregnant.", ["02"]],
  ["m007", "medium", "Why does Leto abandon a harvester's spice cargo?", "To rescue its crew from a sandworm", "Liet-Kynes takes Leto and Paul to see the harvest.", ["03", "11"]],
  ["m008", "medium", "Who gives Leto the tooth filled with poison gas?", "Dr. Yueh", "Yueh hopes Leto will use it against the Baron.", ["03"]],
  ["m009", "medium", "Why does Leto send Duncan ahead to Arrakis?", "To win the Fremen as allies", "Leto knows that the Emperor's offer of Arrakis may be a trap.", ["03"]],
  ["m010", "medium", "How does Alia appear to Paul before her birth?", "As a young woman in a vision", "In the present, she is still in Jessica's womb.", ["04"]],
  ["m011", "medium", "What awakens Alia's mind in the womb?", "Jessica drinking the Water of Life", "Alia shares in her mother's ancestral memories.", ["04"]],
  ["m012", "medium", "Through which parent is Alia related to the Baron?", "Lady Jessica", "The Baron is Jessica's father.", ["04"]],
  ["m013", "medium", "Whom does Duncan hold off in his final stand?", "The Sardaukar", "His stand buys Paul and Jessica time to escape.", ["05"]],
  ["m014", "medium", "Where does Duncan take Paul and Jessica after the attack?", "Liet-Kynes's ecological station", "Kynes shelters them in the desert.", ["05"]],
  ["m015", "medium", "What does Duncan discover about the Fremen population?", "It is much larger than the Empire believes.", "His advance mission gives him first-hand contact with the Fremen.", ["05"]],
  ["m016", "medium", "Who shelters Gurney after the fall of House Atreides?", "Spice smugglers", "Paul finds him during a raid on their harvester.", ["06"]],
  ["m017", "medium", "What hidden stockpile does Gurney show Paul?", "The Atreides family atomics", "Paul later uses them in the battle for Arrakeen.", ["06"]],
  ["m018", "medium", "Which Harkonnen dies at Gurney's hands?", "Glossu Rabban", "Gurney kills him during the final assault on Arrakeen.", ["06"]],
  ["m019", "medium", "Which attack on Paul exposes a gap in Thufir's security?", "The hunter-seeker attack", "Thufir takes responsibility for the near miss in Arrakeen.", ["07"]],
  ["m020", "medium", "What becomes of Thufir after the attack in the films?", "His fate is unknown.", "He disappears from the films after House Atreides falls.", ["07"]],
  ["m021", "medium", "Which Harkonnen adviser is Thufir's counterpart?", "Piter de Vries", "Both serve their Houses as Mentats.", ["07"]],
  ["m022", "medium", "What defensive system does Yueh disable?", "The palace shields", "This opens the way for the Harkonnen and Sardaukar assault.", ["08"]],
  ["m023", "medium", "What training is supposed to prevent Yueh from harming patients?", "Suk Imperial conditioning", "The Harkonnens coerce him by holding his wife.", ["08"]],
  ["m024", "medium", "Who kills Yueh after the betrayal?", "Baron Harkonnen", "Yueh has just asked to see his wife.", ["08"]],
  ["m025", "medium", "What prophetic title does Stilgar use for Paul?", "Lisan al-Gaib", "Stilgar believes Paul is the promised outworlder.", ["09"]],
  ["m026", "medium", "What does Stilgar's spitting symbolise?", "Respect through a gift of water", "Water is precious enough that giving up even saliva matters.", ["09"]],
  ["m027", "medium", "Whom does Stilgar lead into the holy war?", "The Fremen", "He rallies them behind Paul during the journey south.", ["09"]],
  ["m028", "medium", "What is Chani's secret Fremen name?", "Sihaya", "The name means desert spring.", ["10", "I"]],
  ["m029", "medium", "Why does Chani distrust the Lisan al-Gaib prophecy?", "She sees it as a way for outsiders to control the Fremen.", "She loves Paul while resisting the belief that he should rule her people.", ["10"]],
  ["m030", "medium", "What does Chani summon after leaving Paul?", "A sandworm", "She leaves after Paul claims the throne and Irulan's hand.", ["10"]],
  ["m031", "medium", "What official title does Kynes hold during the handover?", "Judge of the Change", "She oversees the transfer of Arrakis on the Emperor's behalf.", ["11"]],
  ["m032", "medium", "What future does Kynes imagine for Arrakis?", "A greener planet", "Her work as an ecologist connects her to the Fremen's hopes.", ["11"]],
  ["m033", "medium", "What does Kynes summon when the Sardaukar corner her?", "A sandworm", "The worm swallows her along with her attackers.", ["11"]],
  ["m034", "medium", "Whose champion is Paul when he fights Jamis?", "Jessica's", "Jamis invokes Fremen law to challenge her.", ["12"]],
  ["m035", "medium", "What does Paul do for the first time in his duel with Jamis?", "The first time Paul takes a life", "Jamis dies by Paul's knife.", ["12"]],
  ["m036", "medium", "How does Jamis appear to Paul outside their duel?", "In visions", "Paul sees him both before and after the fight.", ["12"]],
  ["m037", "medium", "Where does Shishakli stay when the others leave?", "Sietch Tabr", "She remains behind as Feyd-Rautha's forces attack.", ["13"]],
  ["m038", "medium", "Who executes Shishakli after her capture?", "Feyd-Rautha", "She refuses to betray the other Fremen.", ["13"]],
  ["m039", "medium", "What industrial targets does Shishakli raid with Chani?", "Spice harvesters", "Their attacks disrupt the Harkonnen hold on Arrakis.", ["13"]],
  ["m040", "medium", "What position does Mapes hold in the ducal residence?", "Head housekeeper", "She serves Jessica in Arrakeen and carries a sacred crysknife.", ["14"]],
  ["m041", "medium", "Why does Mapes test Jessica with a crysknife?", "To learn if she is the woman of prophecy", "The encounter shows how deeply the legend has taken root.", ["14"]],
  ["m042", "medium", "Who kills Mapes on the night Arrakeen falls?", "Dr. Yueh", "Her death occurs as he prepares his betrayal.", ["14"]],
  ["m043", "medium", "What passes from Ramallo to Jessica as Ramallo dies?", "Her memories and those of earlier Reverend Mothers", "Jessica takes over as spiritual guide of the tribe.", ["15"]],
  ["m044", "medium", "What is the source of the Fremen Water of Life?", "A young sandworm", "The deadly liquid is transformed during the Fremen rite.", ["15", "H"]],
  ["m045", "medium", "What is Ramallo's condition when Jessica arrives?", "She is near death.", "The community needs a successor to its Reverend Mother.", ["15"]],
  ["m046", "medium", "What lets Baron Harkonnen float?", "Suspensors", "These devices counteract gravity.", ["16"]],
  ["m047", "medium", "Who is revealed to be the Baron's daughter?", "Lady Jessica", "Paul and Alia are therefore his grandchildren.", ["16"]],
  ["m048", "medium", "Who kills the Baron in Part Two?", "Paul Atreides", "His own grandson kills him after the defeat at Arrakeen.", ["16"]],
  ["m049", "medium", "Who replaces Rabban as governor of Arrakis?", "His younger brother, Feyd-Rautha", "The change follows repeated losses to the Fremen.", ["17"]],
  ["m050", "medium", "What is Rabban tasked with extracting from Arrakis?", "Spice", "Muad'Dib's raids cost him harvester after harvester.", ["17"]],
  ["m051", "medium", "How is Rabban related to the Baron?", "He is the Baron's nephew.", "His brother Feyd-Rautha is the Baron's chosen successor.", ["17"]],
  ["m052", "medium", "What does the title na-Baron designate?", "The Baron's heir", "Feyd-Rautha holds this title on Giedi Prime.", ["18"]],
  ["m053", "medium", "Whom does Feyd fight at his birthday games?", "Atreides prisoners", "The spectacle takes place in the arena on Giedi Prime.", ["18"]],
  ["m054", "medium", "Which sietch does Feyd attack after replacing Rabban?", "Sietch Tabr", "The assault drives the surviving Fremen from their home.", ["18"]],
  ["m055", "medium", "On which planet does Piter secure Sardaukar troops?", "Salusa Secundus", "He is preparing the attack on House Atreides.", ["19"]],
  ["m056", "medium", "What kills Piter de Vries?", "Gas from Duke Leto's poison tooth", "The Baron, the intended target, survives.", ["19"]],
  ["m057", "medium", "Which House employs Piter as a strategist?", "House Harkonnen", "He plots its return to Arrakis with the Baron.", ["19"]],
  ["m058", "medium", "Why does Shaddam fear Duke Leto?", "Leto is increasingly popular with the Great Houses.", "Shaddam secretly lends troops to the Harkonnens.", ["20"]],
  ["m059", "medium", "What prompts Shaddam to travel to Arrakis himself?", "A challenge from Paul", "He faces Paul's Fremen at Arrakeen.", ["20"]],
  ["m060", "medium", "What is the imperial capital in Shaddam's time?", "Kaitain", "The earlier Corrino court in Prophecy is on Salusa Secundus.", ["20", "C"]],
  ["m061", "medium", "What does Irulan keep as the imperial crisis unfolds?", "A private historical record", "Her notes open Part Two.", ["21"]],
  ["m062", "medium", "Who teaches Irulan in the Bene Gesserit tradition?", "Gaius Helen Mohiam", "Irulan questions the handling of the Atreides affair.", ["21", "22"]],
  ["m063", "medium", "What condition does Irulan set for marrying Paul?", "That her father be spared", "The match is political.", ["21"]],
  ["m064", "medium", "Which object causes pain during Mohiam's test?", "The box of pain", "Mohiam holds the gom jabbar at his neck.", ["22"]],
  ["m065", "medium", "What service does Mohiam perform for Shaddam?", "She serves as his Truthsayer.", "She also protects the Sisterhood's breeding plans.", ["22"]],
  ["m066", "medium", "Which agent does Mohiam send to test Feyd?", "Margot Fenring", "The Sisterhood wants to preserve his bloodline.", ["22"]],
  ["m067", "medium", "Where does Margot attend Feyd's birthday games?", "Giedi Prime", "She is there on a Bene Gesserit mission.", ["23"]],
  ["m068", "medium", "What does Margot report after testing Feyd?", "His bloodline is secured.", "Margot is carrying Feyd's daughter.", ["23", "B"]],
  ["m069", "medium", "For what possible role does Margot evaluate Feyd?", "The Kwisatz Haderach", "He is an alternative in the Sisterhood's breeding programme.", ["23"]],
  ["m070", "medium", "How does young Valya kill Dorotea?", "She uses the Voice to compel Dorotea to kill herself.", "It clears Valya's path to control of the Sisterhood.", ["24"]],
  ["m071", "medium", "Which soldier resists Valya's Voice?", "Desmond Hart", "His appearance disrupts her influence over the Emperor.", ["24"]],
  ["m072", "medium", "Where does Valya flee at the end of season one?", "Arrakis", "Ynez and Keiran escape with her.", ["24"]],
  ["m073", "medium", "Who is the father of Tula's son?", "Orry Atreides", "Tula conceals her Harkonnen identity from him.", ["25"]],
  ["m074", "medium", "How does Tula hide the birth of her son?", "She fakes a stillbirth.", "She sends him away from the Sisterhood.", ["25"]],
  ["m075", "medium", "Who secretly keeps Lila alive after the Agony?", "Tula", "She uses forbidden machines at the school.", ["25"]],
  ["m076", "medium", "What forbidden machine runs Raquella's breeding index?", "Anirul", "The index records the Great Houses' bloodlines.", ["26"]],
  ["m077", "medium", "Whom does Raquella choose as her aide?", "Valya Harkonnen", "Dorotea had been expected to succeed her grandmother.", ["26"]],
  ["m078", "medium", "What reckoning does Raquella foresee on her deathbed?", "Tiran-Arafel", "She warns Valya about it.", ["26"]],
  ["m079", "medium", "What does Dorotea want to destroy?", "The forbidden breeding index", "She believes the order must reject its dependence on a machine.", ["27"]],
  ["m080", "medium", "Through whom does Dorotea return in the present?", "Lila", "Her granddaughter accesses ancestral memories through the Agony.", ["27"]],
  ["m081", "medium", "Who was expected to lead the Sisterhood before Valya took power?", "Dorotea", "Raquella's granddaughter commanded a devoted following.", ["27"]],
  ["m082", "medium", "Which betrothal does Kasha warn Valya about?", "Ynez and Pruwet's", "Disturbing visions make her doubt the proposed marriage.", ["28"]],
  ["m083", "medium", "Whose death coincides with Kasha's?", "Pruwet Richese's", "Desmond unleashes his power on the boy at court.", ["28"]],
  ["m084", "medium", "Which princess does Kasha love like a daughter?", "Ynez", "Kasha is a mother figure to the imperial heir.", ["28"]],
  ["m085", "medium", "What does Valya give Francesca to use on Javicco?", "A poisoned needle", "She orders Francesca to kill him.", ["29"]],
  ["m086", "medium", "Who kills Francesca with the poisoned needle?", "Empress Natalya", "Francesca has shown Javicco the needle instead of using it.", ["29"]],
  ["m087", "medium", "What is Francesca's speciality within the Sisterhood?", "Imprinting", "She can bind powerful men to the order through a personal attachment.", ["29"]],
  ["m088", "medium", "Whose face does Theodosia assume for Valya?", "Griffin Harkonnen's", "The disguise lets Valya see her dead brother again.", ["30"]],
  ["m089", "medium", "What did Theodosia escape before joining the Sisterhood?", "Tleilaxu experiments", "Valya offers her sanctuary.", ["30"]],
  ["m090", "medium", "Which princess is Theodosia assigned to befriend?", "Ynez", "The assignment brings the acolyte into imperial politics.", ["30"]],
  ["m091", "medium", "Why does Tula put Lila through the Agony early?", "To reach Raquella's memories", "The Sisters hope for guidance about the predicted reckoning.", ["31"]],
  ["m092", "medium", "What does Lila isolate while studying Kasha's death?", "A virus", "The discovery connects the death to Desmond's power.", ["31"]],
  ["m093", "medium", "Where was Lila raised?", "The Sisterhood's school on Wallach IX", "She has been in the order's care since infancy.", ["31"]],
  ["m094", "medium", "Who stops Emeline from hurting herself while sleepwalking?", "Jen", "Jen is spared the nightmare shared by the other acolytes.", ["32"]],
  ["m095", "medium", "Whom does Jen call for when Dorotea reveals the graves?", "Tula", "Dorotea is speaking through Lila.", ["32"]],
  ["m096", "medium", "What troubling pattern does Jen notice at the school?", "The acolytes share the same nightmare.", "She observes its effects on Emeline.", ["32"]],
  ["m097", "medium", "At which battle did Emeline's ancestors die?", "The Battle of Corrin", "They are remembered as martyrs in the war against the machines.", ["33"]],
  ["m098", "medium", "What does Emeline urge Lila to see as her greatest gift?", "Giving her life for the order", "Emeline puts religious devotion at the centre of her training.", ["33"]],
  ["m099", "medium", "Which movement does Emeline join at the end of season one?", "Dorotea's revived movement", "She recognises Dorotea in Lila.", ["33"]],
  ["m100", "medium", "Which rebel cell does Mikaela infiltrate?", "Keiran and Horace's cell", "She reports on the rebels to Valya.", ["34"]],
  ["m101", "medium", "Where does Mikaela set off explosions aimed at Desmond?", "Division", "Desmond survives the attack.", ["34"]],
  ["m102", "medium", "Where is the safe house offered to Mikaela?", "Arrakis", "Valya offers her passage there after her work in the capital.", ["34"]],
  ["m103", "medium", "On which ice world did the Harkonnens live in exile?", "Lankiveil", "Their family fell from favour after the machine war.", ["35"]],
  ["m104", "medium", "What aid is withheld as Evgeny dies?", "His respirator", "Valya allows her uncle to die.", ["35"]],
  ["m105", "medium", "Where does Valya visit Evgeny in the main storyline?", "Salusa Secundus", "The visit follows her loss of influence at court.", ["35"]],
  ["m106", "medium", "Who is blamed for Griffin's death?", "Vorian Atreides", "The accusation fuels Tula's revenge.", ["36"]],
  ["m107", "medium", "What does Griffin hope to negotiate for his family?", "Better trade terms", "He plans to petition the Landsraad.", ["36"]],
  ["m108", "medium", "Which sister avenges Griffin by attacking Orry's family?", "Tula", "The attack takes place years before Desmond appears at court.", ["36"]],
  ["m109", "medium", "What official does Harrow repeatedly ask Valya to supply?", "A Truthsayer", "He wants one for his own House.", ["37"]],
  ["m110", "medium", "What political body does Harrow eventually join?", "The High Council", "His aunt Valya helps him win the seat.", ["37"]],
  ["m111", "medium", "What does Harrow promote to rebuild the family fortune?", "Harkonnen exports", "He pitches them to the Emperor.", ["37"]],
  ["m112", "medium", "What military title does Javicco give Desmond?", "Bashar", "The appointment gives Desmond command of an elite regiment.", ["38", "42"]],
  ["m113", "medium", "How does Javicco die in the season finale?", "He stabs himself.", "He has learned how thoroughly the Sisterhood shaped his life.", ["38"]],
  ["m114", "medium", "Who are Javicco's two children in the deck?", "Ynez and Constantine", "They have different mothers.", ["38"]],
  ["m115", "medium", "Which daughter does Natalya have arrested?", "Ynez", "The Empress opposes her daughter's alliance with Keiran.", ["39"]],
  ["m116", "medium", "Whose death does Natalya announce in the finale?", "Emperor Javicco's", "She has also killed Francesca.", ["39"]],
  ["m117", "medium", "Which soldier grows close to Natalya?", "Desmond Hart", "She urges Javicco to use his power.", ["39"]],
  ["m118", "medium", "What skill does Ynez learn from Keiran?", "Sword fighting", "Her teacher is also her lover.", ["40"]],
  ["m119", "medium", "Whom is Ynez pledged to before his death?", "Pruwet Richese", "Their marriage would link House Corrino with House Richese.", ["40"]],
  ["m120", "medium", "Which two people escape to Arrakis with Ynez?", "Valya and Keiran", "The three leave the imperial capital together.", ["40"]],
  ["m121", "medium", "Whose palace map does Constantine discover?", "Keiran Atreides's", "He betrays the swordmaster to Desmond.", ["41"]],
  ["m122", "medium", "What command does Constantine receive?", "A fleet bound for Arrakis", "He has long wanted his father's approval.", ["41"]],
  ["m123", "medium", "With which Richese does Constantine have an affair?", "Shannon Richese", "The affair gives him access to court secrets.", ["41"]],
  ["m124", "medium", "What does Desmond claim swallowed him on Arrakis?", "A sandworm", "He says the encounter left him with a gift.", ["42"]],
  ["m125", "medium", "Which early victims demonstrate Desmond's burning power?", "Pruwet and Kasha", "Their deaths happen at the same time.", ["42"]],
  ["m126", "medium", "What emotion does the virus linked to Desmond feed on?", "Fear", "A hidden machine implant is involved in its effects.", ["42", "F"]],
  ["m127", "medium", "What does Keiran copy for the rebels?", "The imperial palace layout", "The map later exposes his involvement.", ["43"]],
  ["m128", "medium", "What device do Keiran and Horace plan to use against Javicco?", "An Ixian bomb", "Their plot targets the Emperor.", ["43"]],
  ["m129", "medium", "Which imperial officer secretly aids the insurgents?", "Keiran Atreides", "His position as swordmaster gives him access to the palace.", ["43"]],
  ["m130", "medium", "Which world is associated with Orry's family?", "Caladan", "It later becomes the familiar ocean home of House Atreides.", ["44"]],
  ["m131", "medium", "What promise does Orry win from Tula before his death?", "Her promise to marry him", "He is unaware of her Harkonnen identity.", ["44"]],
  ["m132", "medium", "What links Orry's death to Griffin's?", "Tula kills Orry to avenge Griffin.", "Orry had welcomed her into his family.", ["44"]],
  ["m133", "medium", "What forbidden toy does Pruwet bring to court?", "A mechanical lizard", "The device draws attention during the betrothal celebrations.", ["45"]],
  ["m134", "medium", "How old is Pruwet when promised to Ynez?", "Nine years old", "He is the heir of House Richese.", ["45"]],
  ["m135", "medium", "Who is Pruwet's sister?", "Shannon Richese", "Their parents are Duke Ferdinand and Duchess Orla.", ["45"]],
  ["m136", "medium", "What does a hunter-seeker's operator control remotely?", "A tiny flying needle", "One attempts to kill Paul in his room.", ["C", "F"]],
  ["m137", "medium", "What are the memories unlocked by the Agony called?", "Other Memory", "The Sisters gain access to memories of female ancestors.", ["C"]],
  ["m138", "medium", "Which weapons open a path through the Shield Wall?", "Atreides atomics", "The Fremen breach the mountains during the final battle.", ["D"]],
  ["m139", "medium", "Which region of Arrakis is home to the most devout Fremen?", "The South", "Paul's journey there marks a turning point in the prophecy.", ["D"]],
  ["m140", "medium", "Which Great House is particularly associated with technology in Prophecy?", "House Richese", "Its young heir's machine toy causes uproar at court.", ["E", "F"]],
  ["m141", "medium", "What opens a worm's ring segments during a ride?", "Maker hooks", "A rider uses them to climb the worm and steer it.", ["F"]],
  ["m142", "medium", "Where does Valya hope to place a Sister?", "The imperial throne", "The early order steers marriages to shape the succession.", ["E", "G"]],
  ["m143", "medium", "Which Atreides officer dies in Feyd's arena?", "Lieutenant Lanville", "He was captured on Arrakis.", ["H"]],
  ["m144", "medium", "Who brings the imperial decree to Caladan?", "The Herald of the Change", "The decree gives Arrakis to House Atreides.", ["H"]],
  ["m145", "medium", "Who tends the young worm used for the Water of Life?", "The Maker Keeper", "She appears in Part Two.", ["H"]],
  ["m146", "medium", "To whom does a dead Fremen's water belong?", "The tribe", "The Fremen recover it from their dead.", ["I"]],
  ["m147", "medium", "What is the Fremen dream behind the sietch reservoirs?", "A green Arrakis", "The communities save water drop by drop.", ["I"]],
  ["m148", "medium", "What is the name of the Duncan ghola in the trailers?", "Hayt", "He is a living copy grown from Duncan Idaho's cells.", ["J"]],
  ["m149", "medium", "Who kills the Baron in the first novel?", "Alia", "She is already born and uses a gom jabbar.", ["K"]],
  ["m150", "medium", "Who is Chani's father in the first novel?", "Liet-Kynes", "The films portray Kynes differently and do not identify Chani's family.", ["K", "10"]],
  ["d001", "difficult", "Which two grandfathers connect Paul to rival Great Houses?", "Duke Paulus Atreides and Baron Vladimir Harkonnen.", "Paulus is Leto's father. The Baron is Jessica's father, making Paul his grandson.", ["01", "B"]],
  ["d002", "difficult", "Which unborn child inherits memories from the Reverend Mothers?", "Alia.", "Jessica is pregnant during the Water of Life ceremony. It awakens her daughter's mind as well.", ["02", "04"]],
  ["d003", "difficult", "Who dies in the Baron's place when Leto uses the poison tooth?", "Piter de Vries.", "The Baron survives the gas. His Mentat, who helped engineer Yueh's betrayal, does not.", ["03", "19"]],
  ["d004", "difficult", "How does Alia's age at the Baron's death differ between film and novel?", "She is unborn in Part Two and a small child in the novel.", "Paul kills the Baron in the film. In the book, Alia kills him herself.", ["04", "K"]],
  ["d005", "difficult", "Whose cells are used to grow the gift Scytale sends Paul in the trailers?", "Duncan Idaho's.", "The gift is Hayt, a ghola. Paul asks him to protect his family.", ["05", "J"]],
  ["d006", "difficult", "What brings Gurney and Paul face to face again after the invasion?", "A Fremen raid on the smugglers' harvester.", "Gurney has been working with spice smugglers since losing contact with the Atreides.", ["06"]],
  ["d007", "difficult", "Which Atreides security chief is forced to serve his enemy in the novel?", "Thufir Hawat.", "He survives the attack and serves the Baron. The films leave his fate unresolved.", ["07", "K"]],
  ["d008", "difficult", "What name does the novel give the hostage used to control Yueh?", "Wanna.", "The Harkonnens hold his wife to force him to betray the Atreides.", ["08", "H"]],
  ["d009", "difficult", "How do Usul and Muad'Dib differ in who chose them and who uses them?", "Stilgar gives Paul the private name Usul. Paul chooses Muad'Dib as his war name.", "Usul evokes the base of a pillar. Muad'Dib is the desert mouse.", ["09", "I"]],
  ["d010", "difficult", "How does Chani's response to Paul's match with Irulan change in the novel?", "She accepts the political marriage and stays with Paul.", "In Part Two, Chani walks away after Paul demands Irulan's hand.", ["10", "K"]],
  ["d011", "difficult", "What detail about Paul's desert clothing catches the imperial ecologist's eye?", "He wears his stillsuit like a native.", "Liet-Kynes notices how naturally Paul handles equipment the Fremen depend on for water.", ["11", "F"]],
  ["d012", "difficult", "Whose household becomes Paul's responsibility after the duel in the novel?", "Harah's.", "Harah is Jamis's widow. Fremen custom makes Paul responsible for her household.", ["12", "K"]],
  ["d013", "difficult", "What does Shishakli refuse to do after she is captured at Sietch Tabr?", "Betray the other Fremen.", "She stays behind while the others leave. Feyd-Rautha kills her.", ["13"]],
  ["d014", "difficult", "Which two people does Yueh help escape even as he betrays their House?", "Paul and Jessica.", "Yueh also gives Leto a chance to take revenge on the Baron.", ["08"]],
  ["d015", "difficult", "Which Reverend Mother's memories reach Alia through Jessica?", "Ramallo's.", "Ramallo passes her memories and those of earlier Reverend Mothers to Jessica while Alia is in the womb.", ["15", "04"]],
  ["d016", "difficult", "How are Feyd-Rautha and Paul each related to the Baron?", "Feyd is his nephew. Paul is his grandson.", "The Baron's daughter Jessica is Paul's mother. Feyd and his brother Rabban are the Baron's nephews.", ["16", "18", "B"]],
  ["d017", "difficult", "Which brothers are defeated by Gurney and Paul respectively at Arrakeen?", "Rabban by Gurney, Feyd-Rautha by Paul.", "Feyd succeeds Rabban as governor before fighting as the Emperor's champion.", ["17", "18"]],
  ["d018", "difficult", "Where is Lieutenant Lanville captured, and where does he die?", "Captured on Arrakis, killed on Giedi Prime.", "Feyd-Rautha kills the Atreides officer in the arena.", ["18", "H"]],
  ["d019", "difficult", "Which planet links Piter's troop negotiations to the imperial court of Prophecy?", "Salusa Secundus.", "Piter secures Sardaukar troops there. In the earlier era, it is the imperial capital.", ["19", "C"]],
  ["d020", "difficult", "What two concessions does Shaddam make in exchange for his life?", "He surrenders and gives Paul Irulan's hand.", "Irulan accepts the match on condition that Paul spare her father.", ["20", "21"]],
  ["d021", "difficult", "Who hears Scytale's proposal in the trailers after bargaining for her father's life in Part Two?", "Princess Irulan.", "Scytale tells her he wants a change of regime and has a secret weapon.", ["21", "J"]],
  ["d022", "difficult", "Which two men does Mohiam have tested, personally or through an agent?", "Paul Atreides and Feyd-Rautha Harkonnen.", "She tests Paul on Caladan and sends Margot to assess Feyd as a possible alternative.", ["22", "G"]],
  ["d023", "difficult", "What relation is Margot's unborn daughter to Rabban?", "His niece.", "Feyd-Rautha, Rabban's brother, is the child's father. Margot conceived her to preserve his bloodline.", ["23", "B"]],
  ["d024", "difficult", "Who watches Valya use the Voice to kill Dorotea?", "Tula, Kasha and Francesca.", "Dorotea had challenged the use of the forbidden breeding index.", ["24", "27"]],
  ["d025", "difficult", "Whom does Tula save from Valya, only to be arrested by him?", "Desmond Hart, her son.", "Tula and Orry are his parents. She had sent him away after faking a stillbirth.", ["25", "42"]],
  ["d026", "difficult", "Why does Raquella's own granddaughter turn against her work?", "Dorotea wants to destroy the forbidden breeding index.", "Raquella secretly entrusted the Great Houses' bloodlines to Anirul, a thinking machine.", ["26", "27"]],
  ["d027", "difficult", "How is Raquella related to Lila through Dorotea?", "Raquella is Lila's great-great-grandmother.", "Dorotea is Raquella's granddaughter. Lila is Dorotea's granddaughter.", ["27", "B"]],
  ["d028", "difficult", "How are Kasha and Pruwet each connected to Ynez?", "Kasha is her mother figure. Pruwet is her betrothed.", "Both deaths occur when Desmond unleashes his power.", ["28", "45"]],
  ["d029", "difficult", "How does the needle intended for Javicco end up killing Francesca?", "Francesca shows it to Javicco, and Natalya uses it on her.", "Valya had given Francesca the poisoned needle to kill the Emperor.", ["29", "39"]],
  ["d030", "difficult", "What condition does Theodosia set when the Sisterhood shelters her?", "That no one ask her to use her shapeshifting gift.", "She later takes Griffin's form at Valya's request and impersonates Ynez during the escape.", ["30"]],
  ["d031", "difficult", "Which two uses of forbidden machinery link Lila's apparent death to Dorotea's return?", "Life support preserves Lila. Through her, Dorotea destroys Anirul.", "Tula secretly keeps Lila alive after the Agony. Anirul holds the breeding index.", ["31", "F"]],
  ["d032", "difficult", "How do Jen and Emeline differ over Lila's Agony?", "Jen warns her against it. Emeline sees giving her life as a gift.", "Jen later protects Emeline during the nightmare, while Emeline recognises and follows Dorotea.", ["32", "33"]],
  ["d033", "difficult", "Which acolyte recognises Dorotea in Lila and shares her religious convictions?", "Emeline.", "Her ancestors died as martyrs at Corrin. She hopes to bring religious devotion into the Sisterhood.", ["33", "F"]],
  ["d034", "difficult", "What does Mikaela pass to Valya from inside the rebellion?", "A list of rebels the Sisterhood secretly backs.", "At the imperial capital, Mikaela secretly reports on Keiran and Horace's cell.", ["34"]],
  ["d035", "difficult", "Which two relatives successively lead House Harkonnen in Prophecy?", "Evgeny, then Harrow.", "Evgeny is Valya's uncle. Harrow is her nephew and seeks a political future for their House.", ["35", "37", "E"]],
  ["d036", "difficult", "How does Valya see Griffin again decades after his death?", "Theodosia takes his form.", "Griffin's death fuelled the feud. Theodosia's ability to imitate him comes from her shapeshifting gift.", ["36", "30"]],
  ["d037", "difficult", "What disclosure precedes Harrow's appointment to the High Council?", "The Sisters expose Pruwet's murder.", "Harrow gains a seat after trying to rebuild Harkonnen influence at court.", ["37"]],
  ["d038", "difficult", "Who encourages Javicco to turn Pruwet's killer into an imperial asset?", "Empress Natalya.", "She urges him to use Desmond's power. Javicco eventually makes Desmond a Bashar.", ["38", "39"]],
  ["d039", "difficult", "Who passes the truth about Pruwet's murder to the Great Houses?", "Natalya.", "The Empress also urges Javicco to spare Desmond, the man responsible.", ["39"]],
  ["d040", "difficult", "Who takes Ynez's place during the escape, and which disguise follows?", "Theodosia replaces Ynez, then disguises herself as a guard.", "The shapeshifting acolyte stabs Desmond while the escape is under way.", ["40", "30"]],
  ["d041", "difficult", "How does a swordmaster's work for the rebels reach Desmond?", "Constantine finds Keiran's palace map and betrays him.", "Keiran copied the palace layout for the rebels. Desmond's soldiers beat him.", ["41", "43"]],
  ["d042", "difficult", "Which dead Harkonnen is Desmond's maternal uncle?", "Griffin.", "Tula, Griffin's sister, is Desmond's mother. His father is Orry Atreides.", ["42", "44", "B"]],
  ["d043", "difficult", "What family link connects Keiran to the man blamed for Griffin's death?", "Keiran is a descendant of Vorian Atreides.", "Vorian, a veteran of the war against the machines, is blamed for Griffin's death.", ["43", "H"]],
  ["d044", "difficult", "Who is the sole survivor of Tula's massacre of Orry's family?", "Albert.", "Tula kills Orry and his family in revenge for her brother Griffin's death.", ["44", "H"]],
  ["d045", "difficult", "Which Richese is burned as a warning after he threatens the Emperor?", "Duke Ferdinand, Pruwet's father.", "Ferdinand turns against Javicco after Desmond kills his son.", ["45", "H"]],
  ["d046", "difficult", "On a lineage tree, what does a name in italics inside a dashed box tell you?", "A sibling who has no character card of their own.", "Dashed boxes mark siblings. Italics identify people without their own numbered card.", ["A"]],
  ["d047", "difficult", "How does a lineage tree distinguish a partner from a descendant?", "A double line marks a partner. Descendants appear below.", "Parents and earlier ancestors appear above the person featured on the card.", ["A"]],
  ["d048", "difficult", "Which mothers distinguish Javicco's two lines of descent?", "Natalya is Ynez's mother. Francesca is Constantine's.", "Ynez and Constantine are half-siblings through their father, Emperor Javicco.", ["B"]],
  ["d049", "difficult", "Who are Desmond's maternal grandparents?", "Vergyl and Sonia Harkonnen.", "Their daughter Tula is Desmond's mother. His father is Orry Atreides.", ["B", "H"]],
  ["d050", "difficult", "Which substances unlock ancestral memories in the early Sisterhood and on Arrakis?", "Rossak poison and the Water of Life, respectively.", "The early Sisterhood uses Rossak poison in the Agony. Jessica transforms the Water of Life on Arrakis.", ["C", "G"]],
  ["d051", "difficult", "Which worlds distinguish the Sisterhood's origins from the site of its school?", "It began on Rossak. Its school is on Wallach IX.", "Rossak is a jungle world. Wallach IX is where the Sisterhood trains its acolytes.", ["C"]],
  ["d052", "difficult", "How does the Corrino imperial capital change between the two eras?", "Salusa Secundus in Prophecy, Kaitain in Paul's time.", "House Corrino holds the throne at the start of both stories.", ["C", "E"]],
  ["d053", "difficult", "Why is the Spacing Guild dependent on a substance found only on Arrakis?", "Its Navigators need spice to chart safe interstellar routes.", "Melange expands awareness and extends life. Arrakis is its only source.", ["C"]],
  ["d054", "difficult", "Where do the Atreides settle in Part One and the Fremen win the final battle in Part Two?", "Arrakeen.", "The capital houses the governor's palace, where the Atreides settle in Part One.", ["D"]],
  ["d055", "difficult", "Which desert refuge does Duncan reach before the Sardaukar catch up?", "Liet-Kynes's ecological station.", "Duncan brings Paul and Jessica there after the fall of Arrakeen. He dies buying them time to escape.", ["D", "05"]],
  ["d056", "difficult", "Which Fremen agent serves the order based on Wallach IX during Prophecy?", "Mikaela.", "She works in the imperial capital while secretly reporting to the Sisterhood.", ["E", "34"]],
  ["d057", "difficult", "How do the Sisterhood's goals differ in Valya's and Paul's eras?", "Valya wants a Sister on the throne. In Paul's era the order seeks the Kwisatz Haderach.", "Placing Truthsayers and steering marriages give the order influence over the Great Houses.", ["E", "G"]],
  ["d058", "difficult", "Why does the Empire employ Mentats despite once having computers?", "Thinking machines were banned after humanity's war against them.", "Mentats supply the calculations that machines would otherwise perform.", ["F", "C"]],
  ["d059", "difficult", "Which ban do Pruwet and the Sisterhood both break?", "Both break the ban on thinking machines.", "One is a mechanical lizard displayed at court. The other secretly manages the Sisterhood's bloodline records.", ["F"]],
  ["d060", "difficult", "Which two Fremen titles mean “voice from the outer world” and “the one who will lead us to paradise”?", "Lisan al-Gaib and Mahdi, respectively.", "Both express religious hopes that the devout Fremen project onto Paul.", ["I", "01"]],
  ["d061", "difficult", "What works on Paul and Jessica's captors but fails against Valya's imperial opponent?", "The Voice.", "Jessica and Paul use it to escape. Desmond resists Valya's command.", ["G", "42"]],
  ["d062", "difficult", "Which former follower of Dorotea survives and pledges loyalty to Valya?", "Sister Avila.", "She later serves as an aide to Valya and Tula.", ["H"]],
  ["d063", "difficult", "Which Suk doctor is struck down while investigating the virus in Prophecy?", "Sister Nazir.", "She was once trained by the Sisterhood and studies the illness linked to Desmond.", ["H"]],
  ["d064", "difficult", "Which of Valya's parents does she use the Voice on after the Agony?", "Her mother, Sonia.", "Sonia and Vergyl are the parents of Valya, Tula and Griffin.", ["H"]],
  ["d065", "difficult", "Why is the sandwalk irregular while a thumper strikes a regular beat?", "The sandwalk avoids drawing worms. The thumper deliberately calls one.", "Sandworms respond to rhythm. The Fremen exploit that when they want a ride.", ["I"]],
  ["d066", "difficult", "Which two Fremen names mean “desert spring” and “the strength at the base of the pillar”?", "Sihaya and Usul, respectively.", "Sihaya is Chani's secret name. Usul is Paul's private sietch name.", ["I", "10"]],
  ["d067", "difficult", "How much water does a good stillsuit lose in a day?", "Only a thimbleful.", "The suit recycles the wearer's water, conserving a resource the tribe even recovers from its dead.", ["I"]],
  ["d068", "difficult", "Which two names do Paul and Chani discuss in the Part Three trailers?", "Leto and Ghanima.", "The trailers also show conflict between the two. The order of those scenes is unclear.", ["J"]],
  ["d069", "difficult", "What distinction does Jessica draw between Paul and his father in the trailers?", "She says his father never started a war.", "Paul is now Emperor and his war has spread to other worlds.", ["J"]],
  ["d070", "difficult", "Which two Face Dancers link the Part Three trailers with Prophecy?", "Scytale and Theodosia.", "Scytale brings a ghola to Paul's court. Theodosia uses her gift on Valya's behalf.", ["J", "30"]],
  ["d071", "difficult", "What stains the lips of some Mentats in the novels?", "Sapho juice.", "The stain comes from the stimulant used by those Mentats.", ["K"]],
  ["d072", "difficult", "Which family loss do Paul and Chani suffer in the first novel?", "Their infant son Leto is killed in a Sardaukar raid.", "In the novel, roughly two years pass while Paul lives with the Fremen.", ["K"]],
  ["d073", "difficult", "Who is the machine general named as Vorian Atreides's father in the novels?", "Agamemnon.", "Vorian lives for centuries in the novels. Prophecy mentions him in connection with Griffin's death.", ["K", "H"]],
  ["d074", "difficult", "Which two Prophecy characters does the deck identify as creations for television?", "Desmond Hart and Theodosia.", "The series also draws on novels by Brian Herbert and Kevin J. Anderson.", ["K"]],
  ["d075", "difficult", "Which friend of the Emperor refuses to fight Paul after Feyd dies in the novel?", "Count Fenring.", "He is Lady Margot Fenring's husband. The refusal follows Paul's duel with Feyd.", ["K"]]
];
const HOUR = 3600000;
const STATUS = {all: "All", incorrect: "Incorrect", correct: "Correct", unanswered: "Unanswered"};
const LEVEL = {easy: "Easy", medium: "Medium", difficult: "Hard"};
const DECK = BANK.map(([id, level, prompt, answer, detail, refs]) => ({id, level, prompt, answer, detail, refs}));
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
  return {order, records, level: Object.hasOwn(LEVEL, raw.level) ? raw.level : "all", current: BY_ID.has(raw.current) ? raw.current : null};
}
function pool(state) {
  return state.order.filter(id => state.level === "all" || BY_ID.get(id).level === state.level);
}
function statusOf(state, id) { return state.records[id]?.status || "unanswered"; }
function eligible(state, id, now) {
  const r = state.records[id];
  return !r || r.status === "unanswered" || (r.status === "incorrect" && now >= r.graded + HOUR);
}
function choose(state, now) {
  const ids = pool(state);
  const due = ids.filter(id => statusOf(state,id) === "incorrect" && eligible(state,id,now));
  if (due.length) return due[Math.floor(Math.random() * due.length)];
  return ids.find(id => statusOf(state,id) === "unanswered") || null;
}
function seen(state, id, now) {
  const record = state.records[id] ||= {status:"unanswered", seen:0, graded:0};
  // Keep last-appearance order stable even when two cards open in one millisecond.
  record.seen = Math.max(now, 1 + Math.max(0,...Object.values(state.records).map(r => r.seen)));
}
function grade(state, id, result, now) {
  const r = state.records[id] ||= {seen: now};
  r.status = result;
  r.graded = now;
  if (state.current === id) state.current = null;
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
  let filter = "all", installEvent, channel;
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
  function difficultyBadge(level) {
    const badge = make("span", undefined, "badge");
    badge.dataset.level = level;
    badge.append(icon(level + "-bars"), document.createTextNode(LEVEL[level]));
    return badge;
  }
  function syncLevel() {
    $("difficulty").value = state.level;
    $("level-wrap").dataset.level = state.level;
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
    $("meter").setAttribute("aria-valuemin","0");
    $("meter").setAttribute("aria-valuemax", ids.length);
    $("meter").setAttribute("aria-valuenow", answered);
    for (const s of ["correct","incorrect"]) $(s+"-bar").style.width = (100 * count[s] / ids.length) + "%";
  }
  function showFace() {
    const q = BY_ID.get(shown);
    if (!q) return;
    const face = $("face-content");
    face.replaceChildren();
    face.classList.remove("face-in");
    void face.offsetWidth;
    face.classList.add("face-in");
    $("flashcard").classList.toggle("revealed",flipped);
    $("face-title").textContent = flipped ? "Answer" : "Question";
    $("badge").replaceChildren(difficultyBadge(q.level));
    face.append(make(flipped ? "strong" : "span", flipped ? q.answer : q.prompt, flipped ? "answer" : "prompt"));
    if (flipped) {
      face.append(make("span",q.detail,"explanation"));
      const refs = make("span",undefined,"refs");
      q.refs.forEach(ref => {
        const line = make("span",undefined,"citation");
        line.append(make("b","Card "+ref),document.createTextNode("· "+TITLES[ref]));
        refs.append(line);
      });
      face.append(refs);
    }
    $("flip-icon").setAttribute("href", flipped ? "#return" : "#flip");
    $("flip-label").textContent = flipped ? "Show question" : "Reveal answer";
    $("grading").hidden = !flipped;
    $("flashcard").setAttribute("aria-label",flipped ? [LEVEL[q.level], q.answer,q.detail,...q.refs.map(ref=>"Card "+ref+", "+TITLES[ref]),"Show question"].join(". ") : LEVEL[q.level]+". "+q.prompt+" Reveal answer");
  }
  function displayCard(id) {
    $("card-area").hidden = !id;
    $("empty-practice").hidden = Boolean(id);
    $("grading").hidden = true;
    shown = id;
    flipped = false;
    if (id) {
      seen(state,id,Date.now()); save(); showFace();
      return;
    }
    let next = Infinity;
    for (const i of pool(state)) if (statusOf(state,i)==="incorrect") next=Math.min(next,state.records[i].graded+HOUR);
    if (Number.isFinite(next)) {
      const mins = Math.max(1,Math.ceil((next-Date.now())/60000));
      $("empty-title").textContent = "Caught up for now";
      $("empty-note").textContent = "Your next missed question returns in "+mins+(mins===1?" minute.":" minutes.");
      timer = setTimeout(renderRoute, Math.min(60000,Math.max(100,next-Date.now())));
    } else {
      $("empty-title").textContent = "Every answer correct";
      $("empty-note").textContent = "You’ve recalled every question "+(state.level==="all"?"in the deck.":"at this level.")+" Revisit any of them in the index.";
    }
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
      meta.append(difficultyBadge(q.level), status);
      if (!state.records[id]?.seen) meta.append(make("span", "Never seen"));
      b.append(make("span",q.prompt,"row-title"),meta);
      li.append(b); rows.append(li);
    }
    $("questions").replaceChildren(rows);
    $("empty-list").hidden=!!ids.length;
    $("empty-list").textContent = filter==="incorrect" ? "No incorrect answers at this level." : filter==="correct" ? "No correct answers at this level yet." : "No unanswered questions at this level.";
  }
  function renderRoute() {
    clearTimeout(timer);
    const parts=location.hash.slice(1).split("/");
    const detail=parts[0]==="card" && BY_ID.has(parts[1]);
    const index=parts[0]==="index";
    const previous=route;
    route=detail?"detail":index?"index":"practice";
    if (previous==="index" && detail) savedScroll=window.scrollY;
    if (index) filter=Object.hasOwn(STATUS,parts[1])?parts[1]:"all";
    syncLevel();
    for (const [tab,active] of [["practice",route==="practice"],["library",route!=="practice"]]) {
      if (active) $("nav-"+tab).setAttribute("aria-current","page"); else $("nav-"+tab).removeAttribute("aria-current");
    }
    $("page-title").textContent=detail?"Review question":index?"Question index":"Current question";
    $("library").hidden=!index; $("practice").hidden=index;
    $("level-wrap").hidden=detail; $("back-index").hidden=!detail; $("progress").hidden=detail;
    if (index) {
      shown=null; flipped=false;
      renderIndex();
    } else {
      if (!detail && (!state.current || !pool(state).includes(state.current) || !eligible(state,state.current,Date.now()))) state.current=choose(state,Date.now());
      displayCard(detail?parts[1]:state.current);
      progress();
    }
    if (previous && previous!==route) {
      if (index && previous==="detail") {
        const row=$("questions").querySelector('[data-id="'+lastIndexFocus+'"]');
        (row || $("page-title")).focus({preventScroll:true});
        window.scrollTo(0,savedScroll);
      } else { window.scrollTo(0,0); $("page-title").focus({preventScroll:true}); }
    }
  }
  function score(result) {
    if (!shown || !flipped) return;
    const r=route;
    grade(state,shown,result,Date.now()); save();
    $("announce").textContent=result==="correct"?"Marked correct.":"Marked incorrect. Due again in one hour.";
    if (r==="detail") { openIndex(filter); return; }
    renderRoute();
    (shown?$("flashcard"):$("browse")).focus({preventScroll:true});
  }
  $("flashcard").addEventListener("click",()=>{ if (shown) { flipped=!flipped; showFace(); } });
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
  $("difficulty").addEventListener("change",e=>{
    state.level=e.target.value; state.current=null; save(); renderRoute();
  });
  window.addEventListener("hashchange",renderRoute);
  window.addEventListener("storage",e=>{
    if (e.key!==key) return;
    try { state=restore(JSON.parse(e.newValue)); } catch {return;}
    // Updating history alone must not ping-pong writes between open tabs.
    if (route==="index") renderIndex();
    if (route==="practice") {
      if (!shown || !pool(state).includes(shown) || !eligible(state,shown,Date.now())) renderRoute();
      else progress();
    }
    syncLevel();
  });
  document.addEventListener("visibilitychange",()=>{if (!document.hidden && route==="practice" && !shown) renderRoute();});
  $("open-help").addEventListener("click",()=>$("about").showModal());
  $("close-help").addEventListener("click",()=>$("about").close());
  $("about").addEventListener("click",e=>{ if (e.target===$("about")) {
    const r=$("about").getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) $("about").close();
  }});
  const assetBase=new URL("./",document.baseURI).href;
  function link(rel,href) {
    const el=document.createElement("link"); el.rel=rel; el.href=href; document.head.append(el);
  }
  link("icon","data:image/svg+xml;charset=utf-8,"+encodeURIComponent(MARK_SVG));
  link("apple-touch-icon","data:image/png;base64,"+ICONS[192]);
  const pwaStatus=()=>{
    const installed=window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
    $("install").hidden=!installEvent || installed;
    $("install-note").textContent=installed?"Dune Quiz is running as an installed app.":installEvent?"":/iPad|iPhone|iPod/.test(navigator.userAgent)?"To install, open this page in Safari, tap Share, then Add to Home Screen.":"To install, look for Install app or Add to Home Screen in your browser menu.";
  };
  const controlled=()=>{
    if (navigator.serviceWorker.controller?.scriptURL !== new URL("app.js", assetBase).href) return;
    if (!channel) {
      link("manifest",new URL("manifest.webmanifest",assetBase).href);
      channel=true;
    }
    $("offline-note").textContent="Ready offline. This device has a copy of all 300 questions.";
  };
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvent=e;pwaStatus();});
  window.addEventListener("appinstalled",()=>{installEvent=null;pwaStatus();});
  $("install").addEventListener("click",async()=>{
    if (!installEvent) return;
    const prompt=installEvent; installEvent=null;
    try {await prompt.prompt(); await prompt.userChoice;} finally {pwaStatus();}
  });
  pwaStatus();
  $("offline-note").textContent="Preparing the deck for offline use…";
  if ("serviceWorker" in navigator && window.isSecureContext) {
    navigator.serviceWorker.addEventListener("controllerchange",controlled);
    navigator.serviceWorker.register(new URL("app.js",assetBase),{scope:assetBase}).then(()=>navigator.serviceWorker.ready).then(controlled).catch(()=>{
      $("offline-note").textContent="Offline setup could not finish. Reopen the site online to try again.";
    });
    controlled();
  } else { $("offline-note").textContent="For offline use and installation, open the site over HTTPS or localhost in a browser that supports service workers."; }
  save();
  renderRoute();
}
if (typeof document !== "undefined") startPage();
else if (typeof ServiceWorkerGlobalScope !== "undefined" && self instanceof ServiceWorkerGlobalScope) startWorker(self);
