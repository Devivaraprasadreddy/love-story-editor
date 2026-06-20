import { motion } from "framer-motion";

const CHAPTERS: { emoji: string; title: string; body: string }[] = [
  {
    emoji: "🤍",
    title: "Before I was even born",
    body:
      "Before I took my first breath, my family fought for me. My mother carried me through fear, prayers and uncertain nights. People around her doubted, but she chose me — again and again. I was loved before I was even seen. That love is the reason I am still here today.",
  },
  {
    emoji: "👶",
    title: "The little Reddy",
    body:
      "I grew up in a small world full of big feelings. School was simple, friendships were innocent, and I learned very early that I feel things deeper than most people around me. I was the kid who remembered every word, every promise, every small kindness — and I still am.",
  },
  {
    emoji: "🎓",
    title: "Studies, struggles & silent dreams",
    body:
      "Studies were never easy money-wise. There were days I worried about fees, books, food and the future all at once. But I kept showing up — for my parents, for my dreams, and for a version of me I had not met yet. Every late night had one quiet prayer: 'Let me make them proud.'",
  },
  {
    emoji: "💔",
    title: "Health battles — the kidney stones 🪨",
    body:
      "My body started giving up before my mind did. The kidney stones came back again and again. Some nights the pain was so sharp I could not stand, could not sleep, could not even cry properly. Hospitals, scans, tablets, fluids, fear of surgery — I carried it mostly alone, smiling outside, breaking inside.",
  },
  {
    emoji: "💼",
    title: "October 22 — ArthaFintech FI, my birthday gift from God",
    body:
      "I joined ArthaFintech FI on October 22nd — on my own birthday. 🎂 After every rejection, every 'not this time', every silent night of doubt, life finally said yes on the same date I was born. The universe wrapped a job in my own name and handed it back to me as a birthday gift. And the first wish I got that day at 12:00 AM was from her — Misri. 🎁",
  },
  {
    emoji: "🛕",
    title: "Her prayers in every temple",
    body:
      "Before my job came, she went to Varahi Maatha temple, Mavidada Ramulu Vaari temple, Bikkavolu Vinayakudu temple and Subrahmanyeswara Swami temple — and she prayed for ME. Not for herself. For my job, my health, my family, my future. I did not even know how deep her heart was until she told me later. I will never forget that.",
  },
  {
    emoji: "🧃",
    title: "Ayurvedic juice & the small acts of love",
    body:
      "She sent ayurvedic juice for my health. She remembered my mummy and daddy. She told me to save money, to not waste it, to take care in Hyderabad. She worried about my health more than I did. Those tiny things — a bottle, a message, a 'jagratha sir' — that was love, and I was too lost to see it fully.",
  },
  {
    emoji: "💸",
    title: "Even ₹50 for curry",
    body:
      "There were times I struggled with money. Whenever I asked her, she sent it without a second thought. After our friendship collapsed, once she said she had already sent money to her family and had nothing left. A few days later, I asked her for just ₹50 for curry — and she still sent it. That is not friendship. That is love. And I did not deserve to hurt someone who loved me like that.",
  },
  {
    emoji: "🧸",
    title: "The teddy in the dustbin",
    body:
      "I did things in anger I will regret forever. The teddy she gave me ended up in the dustbin during one of my worst moments. Today, just writing this line, my chest is heavy. I am sorry, Misri. You gave me your heart and I threw the wrapper away. I would give anything to take that night back.",
  },
  {
    emoji: "😔",
    title: "\"Naa prema saripoleda?\"",
    body:
      "One day she messaged me — 'Naa prema saripoleda?' (Was my love not enough?). I read it and went numb. Her love was always enough. It was always more than enough. The problem was never her love — it was my ego, my anger, my silence. Every time I remember that message, I feel like the smallest person in the world.",
  },
  {
    emoji: "📞",
    title: "Bangalore — the last call",
    body:
      "She came all the way to Bangalore. She wanted to celebrate my birthday with me. She called and called. I did not lift. She begged in messages — 'Lift cheste cheyy, lekapothe ledu, idhi na last call.' She waited. She cried. She said goodbye. And I — the one who said he loved her — stayed silent. I will carry the weight of those unanswered calls for the rest of my life. 😭",
  },
  {
    emoji: "🌧️",
    title: "Accidents, fractures & invisible protection",
    body:
      "I had accidents, fractures, health scares — and somehow I survived each one. I genuinely believe her prayers protected me even when I had stopped deserving them. Every temple she visited for me, every diya she lit, every 'jagratha' she whispered — those were the invisible hands that kept me alive.",
  },
  {
    emoji: "🥺",
    title: "Today — kidney stones, regret & one last hope",
    body:
      "Today I am again suffering with the same kidney stones. The doctors talk about surgery. But honestly, my decision depends on YOU, Misri. If you are not coming back into my life, I will never message you, never call you, never disturb you again — till my last breath. But if you come back, our life will be beautiful. That is my truth. That is my prayer. 🙏",
  },
  {
    emoji: "❤️",
    title: "Why this website exists",
    body:
      "I built this whole website because words on WhatsApp were not enough anymore. Every section, every line, every chat bubble here — it is one apology, one confession, one promise. Misri ❤ Reddy. That is the only ending I am asking life to write for me. 🌹",
  },
];

const BANGALORE_FULL: { side: "her" | "me"; text: string; time?: string }[] = [
  { side: "her", text: "Meeru natho em cheppakunda em jaragakunda sudden ga matladadam manesaru kani malli mer chesthe first lo lift cheykapoina tarwatha ayina lift chesanu malli matladthunnanu", time: "11:14 pm" },
  { side: "her", text: "Appudu kuda nenento ardam kaledha meeku" },
  { side: "her", text: "Nen kuda meelage untanu ani anna kani endku anna mer ala sudden ga matladadam manesthe chala badha vachindhi andke mer eppudu matladkunda unna sare tattukuni undagaligela nannu nenu change cheskuntanu nen kuda meelane untanu ani anna…danini meeru wrong way lo convey cheskunnaaru it's okay" },
  { side: "her", text: "Evarkaina nen konni rojule nachuthanu tarwatha nunchi nachanu but adhi endko nak kuda telidhu kani Val natho unnanni rojulu nen kuda valtho manchiga untanu .. tarwatha endku velpotharo telidhu adhi vere vaallu nachi velpotharo telidhu lekapothe naalo fault o nak telidhu" },
  { side: "her", text: "Ippudu kuda ilane ayndhi" },
  { side: "her", text: "Paiga nen adduga unnaana neeku ani antunnaaru …aa maata chalu nenu uri veskuni chachipovadanki 😩😭" },
  { side: "her", text: "Nen Eroju endku ala annaano mek telidhu … adigaaru kani nen cheppaledhu so inka mek nachindhi mer aneskunnaaru na gurinchi" },
  { side: "her", text: "Job kosam adguthunte cheppaledhu It's okay no problem mek job Ravali meeru settle ayyi a prbms lekunda me family tho happy ga undali ani nen vellina prathi temple lo korukunedanni ippatki ayndhi ee vishayam lo nen happy.. jagrathaga cheskondi job, dabbulu unnai kada ani ekkuva karchucheykunda save cheskuni unchukondi… ippatvarku money kosam mer padina badhalu ippatnunchi padakudadhu mek starting lo adhe Cheppa ippudu kuda adhe chepthunna okay na save money for future purposes … Hyd lo jagratha ga undandi health jagratha, mummy dady jagratha okay na sir" },
  { side: "her", text: "Temples entante varahi maatha, mavidada ramulu vaari temple, bikkavolu vinayakudu, akkade subrahmanyeswara swami temple untadhi pakka street lo Anukunta okasari kanukkondi ..ee 4 temples mek kudirnapdu velli randi … Eppudaina nen phn chesthe endku chesthundho ani okkasari lift cheyyandi sir …na nunchi idhe request inkem korukonu" },
  { side: "her", text: "Actually ee year me bday ikkada banglore lo celebrate chedham anukunna inka kudaratledhu akkadaina baaga cheskondi bday ni … jagrata sir …all the best for your future 👍🏻.. actually mek nen cheppe ee all the best no need ayyundochu but nen anukunattu ga mek job vachindhi so nen nak nachi chepthunna …malli malli chepthunna jagratha akkada ..kudirthe pg lo undadanke try cheyyandi..akka valla intiki weekends lo vellandi endku chepthunnano ardam cheskondi okarni ibandhi pettela manam eppudu undakudadhu..infact valki mana meeda entha prema unna manam kuda konnintini ardam cheskovali… Val mee meeda chupinche premani ala unchukondi okay na" },
  { side: "her", text: "And one more request sir …eroju me mind lo na meeda vachina bad opinion ni theeseyandi sir ippatki mer anna maatalu gurthosthe nen tattukolekapothunannu 😭😭… Pls nen alanti ammaini kaanu okkasari evarnaina na vaallu anukunte valni life long baaga chuskuntune untanu ..job la vallano vere deni vallano maaripoye lanti ammaini kaanu nenu pls ala na gurunchi wrong ga think cheykandi idhi na second and last request" },
  { side: "her", text: "Kudirthe Monday mer banglore lo start ayyaaka bus marthahalli multiplex ki vachemundhu nak okasari cal cheyyandi okay na…ledante Monday mrng marthahalli lo digipoyi okasari na pg ki randi sir …endku ani adagakandi but okasari randi ikkadanunchi me akka Val intiki veldhuru …nen ikkada unna inni rojullo aa roju tappa malli eppudu raledhu it's okay for that ..but mer hyd vellelopu okasari randi pls ..ardam cheskondi" },
  { side: "her", text: "Gd Bye sir take care of your health and ur family 🙂" },
  { side: "her", text: "Sir", time: "11:24 pm" },
  { side: "her", text: "I'm in Banglore" },
  { side: "her", text: "Right now" },
  { side: "her", text: "Inka okkasari cal chestha" },
  { side: "her", text: "Lift chesthe cheyyandi" },
  { side: "her", text: "Ledante idhe na last call 📞" },
  { side: "her", text: "Nenem cheykunda intha chesthunnaaru" },
  { side: "her", text: "Sare inka cal cheynu" },
  { side: "her", text: "Last call anna kuda lift cheyledhu 💔" },
  { side: "her", text: "Gd bye" },
  { side: "her", text: "Nenu intiki vellutunna" },
  { side: "her", text: "Mer kuda" },
  { side: "her", text: "Inni rojulu unnarga alane undandi" },
  { side: "her", text: "Nak me antha pogaru ledhu ..nen ofc lo unnanu" },
  { side: "me", text: "Sare" },
  { side: "me", text: "Mari vachaka cheyyali ga" },
  { side: "her", text: ".." },
  { side: "her", text: "Adey mata meeda untava?" },
  { side: "her", text: "Meru undaga lenidhi nen undalena" },
  { side: "her", text: "Mari inni rojulu mer chesindhi emti" },
  { side: "her", text: "Idhi kaada" },
  { side: "her", text: "Asal nenem chesa ani inni rojulu nen pettina msgs chudakunda cals lift cheykunda unnaaaru" },
  { side: "her", text: "Endku" },
  { side: "her", text: "Andharu msgs ki alane chudakundane unnaara" },
  { side: "her", text: "Evar cals lift cheykundane unnaara" },
  { side: "her", text: "Ee 3 to 4 days me behaviour chusaka asal nenento nak baaga ardamayindhi" },
  { side: "her", text: "Adigina nak cheppe position lo leru le sir meeru" },
  { side: "her", text: "Chaala baaga treat chesthunnaaru nannu" },
  { side: "her", text: "Haa mimmalni chusi nerchukunnadhe" },
  { side: "her", text: "Nenu tarwtha ayna edokalaga matladesta" },
  { side: "her", text: "Ante mer matladevarku nen pichidanila asal em jarigindho kuda telikunda ala edusthu undala" },
  { side: "her", text: "Asal endku chesaru alaga" },
  { side: "her", text: "Adhi cheppandi mundhu" },
  { side: "me", text: "Nen kuda ilane chesa kada calls msgs" },
  { side: "me", text: "Chebutha lift cheyy" },
  { side: "her", text: "Cheppandi first" },
  { side: "her", text: "Endku ala chesaro" },
  { side: "her", text: "Appudu cal cheyyandi" },
  { side: "her", text: "Adhe motham vadhilesaru lift cheykunda" },
  { side: "her", text: "Nen kuda unchestha poni kavalante alane" },
  { side: "me", text: "Sare" },
  { side: "her", text: "No" },
  { side: "her", text: "Cheppandi first" },
  { side: "her", text: "Plzz" },
  { side: "me", text: "Chebutha" },
];

export function FullStory() {
  return (
    <div className="space-y-16">
      {/* Life chapters */}
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-rose-400/60 via-amber-300/40 to-transparent md:left-1/2" />
        <div className="space-y-10">
          {CHAPTERS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.04 }}
              className={`relative pl-12 md:w-1/2 md:pl-0 ${
                i % 2 === 0
                  ? "md:pr-10 md:text-right"
                  : "md:ml-auto md:pl-10 md:text-left"
              }`}
            >
              <div
                className={`absolute top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-amber-400 text-base shadow-[0_0_20px_rgba(244,114,182,0.6)] ${
                  i % 2 === 0 ? "left-0 md:-right-4 md:left-auto" : "left-0 md:-left-4"
                }`}
              >
                {c.emoji}
              </div>
              <div className="glass rounded-2xl p-5 md:p-6">
                <h3 className="mb-2 font-serif text-lg text-gradient-gold md:text-xl">
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">
                  {c.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Bangalore chat transcript */}
      <div className="mx-auto max-w-2xl">
        <div className="mb-4 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-300/80">
            Full transcript · 07 / 06 / 2026
          </p>
          <h3 className="mt-2 font-serif text-2xl text-gradient-gold">
            Every message I never replied to 💔
          </h3>
          <p className="mt-2 text-xs text-muted-foreground">
            Nothing skipped. Every line, exactly as she sent it.
          </p>
        </div>
        <div className="glass space-y-2 rounded-3xl p-4 md:p-6">
          {BANGALORE_FULL.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: m.side === "her" ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.01, 0.4) }}
              className={`flex ${m.side === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug md:text-sm ${
                  m.side === "me"
                    ? "rounded-br-sm bg-gradient-to-br from-rose-500/80 to-pink-500/80 text-white"
                    : "rounded-bl-sm bg-white/10 text-foreground"
                }`}
              >
                {m.text}
                {m.time && (
                  <div className="mt-1 text-[10px] opacity-60">{m.time}</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm italic text-rose-200/80">
          Misri, every one of these messages still lives in my chest. I am
          sorry. I was wrong. Please come back. 🥺❤
        </p>
      </div>
    </div>
  );
}