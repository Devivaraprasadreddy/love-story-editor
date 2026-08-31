import { useEffect, useRef, useState, type FormEvent } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Heart,
  Menu,
  X,
  Gift,
  Mail,
  Send,
  Cake,
  Sparkles,
  Star,
  Music,
  Play,
  Pause,
  Upload,
  Download,
  Gem,
  HandHeart,
} from "lucide-react";
import { Stars, FloatingHearts, GlowOrbs } from "./Particles";
import { MediaGallery, type GalleryItem } from "./MediaGallery";
import { MusicPlayer } from "./MusicPlayer";
import { useLocalStorage } from "./useLocalStorage";
import { FullStory } from "./FullStory";
import { ChatStory } from "./ChatStory";
import { MisriQuiz } from "./MisriQuiz";
import { ABHISHEKAM_VIDEOS, FRAME_PHOTOS, TEASER_VIDEOS, TRAILER_VIDEOS, downloadFriendshipFrame, downloadMemoryVideo, sendResponseEmail } from "./downloadMedia";
import juiceBottle from "@/assets/juice_bottle.asset.json";
import juiceCaps from "@/assets/juice_caps.asset.json";
import misriPortrait from "@/assets/misri_portrait.asset.json";
import misriMall from "@/assets/misri_mall.asset.json";
import misriChild from "@/assets/misri_child.asset.json";
import templePic from "@/assets/temple.asset.json";
import deloitteGift from "@/assets/deloitte_gift.asset.json";
import ringPic from "@/assets/ring_new.jpeg.asset.json";
import abhishekamTemple from "@/assets/abhishekam_temple.jpeg.asset.json";
import misriPpt1 from "@/assets/misri_ppt1.jpeg.asset.json";
import misriPpt2 from "@/assets/misri_ppt2.jpeg.asset.json";
import misriDeloitteLaugh from "@/assets/misri_deloitte_laugh.jpeg.asset.json";
import teddyDustbin from "@/assets/teddy_dustbin_new.jpeg.asset.json";
import bdayTshirt from "@/assets/bday_tshirt_new.jpeg.asset.json";
import abhishekamPic1 from "@/assets/abhishekam_pic1.jpeg.asset.json";
import abhishekamPic2 from "@/assets/abhishekam_pic2.jpeg.asset.json";
import meMisri from "@/assets/me_misri.jpeg.asset.json";
import classroomVideo from "@/assets/classroom_video_new.mp4.asset.json";
import misriChicken from "@/assets/misri_chicken.jpeg.asset.json";
import misriChanviSelfie from "@/assets/misri_chanvi_selfie.jpeg.asset.json";
import misriBabyLove from "@/assets/misri_baby_love.jpeg.asset.json";
import misriDeloitteDay1 from "@/assets/misri_deloitte_day1.jpeg.asset.json";
import misriDscHostel from "@/assets/misri_dsc_hostel.jpeg.asset.json";
import misriFestival from "@/assets/misri_festival.jpeg.asset.json";
import misriWalkingClassroom from "@/assets/misri_walking_classroom.mp4.asset.json";
import misriVideo1 from "@/assets/misri_video1.mov.asset.json";
import misriVideo2 from "@/assets/misri_video2.mov.asset.json";
import misriVideo3 from "@/assets/misri_video3.mov.asset.json";
import misriSchoolChild from "@/assets/misri_school_child.png.asset.json";
import newPhoto1Chicken from "@/assets/new_photo_1_chicken.jpg.asset.json";
import newPhoto2ChanviReel from "@/assets/new_photo_2_chanvi_reel.mov.asset.json";
import newPhoto3Classroom from "@/assets/new_photo_3_classroom.mov.asset.json";
import newPhoto4ChanviMisritha from "@/assets/new_photo_4_chanvi_misritha.mov.asset.json";
import newPhoto5Deloitte from "@/assets/new_photo_5_deloitte.jpg.asset.json";
import newPhoto6Diet from "@/assets/new_photo_6_diet.jpg.asset.json";
import newPhoto7NewYear from "@/assets/new_photo_7_newyear.mp4.asset.json";

const NAV = [
  { id: "home", label: "Home" },
  { id: "story", label: "Our Story" },
  { id: "myjourney", label: "My Life Story" },
  { id: "fullstory", label: "My Full Story" },
  { id: "chatstory", label: "Our Real Chat" },
  { id: "herwords", label: "Her Words" },
  { id: "bangalore", label: "Bangalore Last Call" },
  { id: "realmemories", label: "Real Memories" },
  { id: "abhishekamring", label: "Her Prayers & Ring 💍🛕" },
  { id: "herwish", label: "Her Birthday Wish" },
  { id: "teddy", label: "The Teddy I Gave 🧸💔" },
  { id: "bdaytshirt", label: "Her Birthday Gift 🎁👕" },
  { id: "plea", label: "My Plea" },
  { id: "myheart", label: "My Heart's Side 💔" },
  { id: "morevideos", label: "Her Little Moments 🎬" },
  { id: "memories", label: "Memories" },
  { id: "videos", label: "Video Gallery" },
  { id: "wishes", label: "Birthday Wish" },
  { id: "sorry", label: "Sorry" },
  { id: "confession", label: "My Confession" },
  { id: "promises", label: "My Promises" },
  { id: "proposal", label: "Will You Marry Me" },
  { id: "surprise", label: "🎁 Surprise · July 4" },
  { id: "bdayframe", label: "🎂 Birthday Photo Frame · July 4" },
  { id: "foreverlove", label: "💞 I Love You Forever Misri" },
  { id: "friendshipframe", label: "3D Friendship Frame" },
  { id: "songs", label: "Our Songs" },
  { id: "dedicate", label: "Songs I Dedicate" },
  { id: "pact", label: "No Cheating Pact" },
  { id: "loveletter", label: "Love Letter" },
  { id: "future", label: "Future Wishes" },
  { id: "timeline", label: "Timeline" },
  { id: "gift", label: "Special Gift" },
  { id: "guestbook", label: "Guest Book" },
  { id: "contact", label: "Contact" },
];

const NAV_GROUPS: { label: string; items: string[] }[] = [
  { label: "💞 Our Story", items: ["home", "story", "myjourney", "fullstory", "chatstory", "timeline"] },
  { label: "🤍 Her Heart", items: ["herwords", "bangalore", "realmemories", "abhishekamring", "herwish", "morevideos"] },
  { label: "💔 My Heart", items: ["plea", "myheart", "sorry", "confession", "promises", "loveletter"] },
  { label: "🎁 Gifts & Moments", items: ["teddy", "bdaytshirt", "memories", "videos", "wishes", "gift", "friendshipframe"] },
  { label: "🎶 Music", items: ["songs", "dedicate"] },
  { label: "💍 Forever", items: ["proposal", "surprise", "bdayframe", "foreverlove", "pact", "future", "guestbook", "contact"] },
];

const STORY = [
  "First day in Aditya Degree College.",
  "Training BCA Final Year students.",
  "The first moment I noticed her.",
  "Friendship started.",
  "She cared for me during kidney stone problems.",
  "She brought Ayurvedic juice.",
  "She suggested radish juice.",
  "We started chatting.",
  "We started calling.",
  "Midnight conversations.",
  "She prayed for my health.",
  "She performed Abhishekams for my recovery.",
  "She gifted me a ring.",
  "She helped me with job opportunities.",
  "She got the Deloitte offer.",
  "Bangalore memories.",
  "Long calls till midnight.",
  "Birthday wishes.",
  "Gifted T-shirt.",
  "Career journey.",
  "Hyderabad job journey.",
  "All memories till today.",
];

const PHOTO_CATEGORIES = [
  "Childhood Photos",
  "College Memories",
  "Teaching Photos",
  "PPT Presentation Photos",
  "Festival Memories",
  "Sankranthi Memories",
  "Ring Memories",
  "Bangalore Memories",
  "Hyderabad Memories",
  "Recent Photos",
];
const VIDEO_CATEGORIES = [
  "Abhishekam Videos",
  "College Videos",
  "Birthday Videos",
  "Festival Videos",
  "Special Moments",
];

const builtInItem = (id: string, data: string, name: string, type: string): GalleryItem => ({
  id,
  data,
  name,
  type,
  fav: false,
  builtIn: true,
});

const BUILT_IN_PHOTOS: Record<string, GalleryItem[]> = {
  "Childhood Photos": [builtInItem("school-child", misriSchoolChild.url, "Misri school childhood", "image/png"), builtInItem("child", misriChild.url, "Misri childhood", "image/jpeg")],
  "College Memories": [builtInItem("college-portrait", misriPortrait.url, "Misri portrait", "image/jpeg"), builtInItem("college-mall", misriMall.url, "Misri mall memory", "image/jpeg")],
  "PPT Presentation Photos": [builtInItem("ppt-1", misriPpt1.url, "PPT presentation 1", "image/jpeg"), builtInItem("ppt-2", misriPpt2.url, "PPT presentation 2", "image/jpeg")],
  "Festival Memories": [builtInItem("festival", misriFestival.url, "Festival memory", "image/jpeg")],
  "Ring Memories": [builtInItem("ring", ringPic.url, "The ring she gifted", "image/jpeg")],
  "Bangalore Memories": [builtInItem("deloitte-day-1", misriDeloitteDay1.url, "Deloitte day one", "image/jpeg"), builtInItem("deloitte-laugh", misriDeloitteLaugh.url, "Deloitte laugh", "image/jpeg")],
  "Recent Photos": FRAME_PHOTOS.map((photo, index) => builtInItem(`frame-photo-${index}`, photo.src, photo.label, "image/jpeg")),
};

const BUILT_IN_VIDEOS: Record<string, GalleryItem[]> = {
  "Abhishekam Videos": ABHISHEKAM_VIDEOS.map((video, index) => builtInItem(`abhishekam-gallery-${index}`, video.src, video.label, "video/mp4")),
  "College Videos": [builtInItem("classroom-video", classroomVideo.url, "Classroom video", "video/mp4"), builtInItem("walking-classroom", misriWalkingClassroom.url, "Walking classroom video", "video/mp4")],
  "Special Moments": [...TRAILER_VIDEOS, ...TEASER_VIDEOS].map((video, index) => builtInItem(`special-reel-${index}`, video.src, video.label, "video/mp4")),
};

const QUOTES = [
  "You were never just a friend. You became a chapter of my life that I can never forget.",
  "Thank you for caring when I needed someone.",
  "Thank you for every call, every message, every concern.",
  "Happy Birthday to the girl who taught me the meaning of genuine care.",
  "Nuvvu naa life lo lekapothe, naa kathaki oka chapter missing avuthundi. (Without you, a chapter of my life would be missing.)",
  "Some people are gifts wrapped in friendship — you are mine.",
  "Every time I felt alone, your voice on a call made me feel home.",
  "Naa kosam pray chesina manishi nuvve — adi naa life lo evaru cheyaledhu. (You prayed for me — no one else ever did.)",
  "I may not say it enough, but you matter to me more than words can hold.",
  "Friendship is not how long we've known each other, but how deeply we have stayed.",
  "Devudu prathi okkariki oka manchi friend istaadu. Naaku Misri ni ichaadu. (God gives everyone a good friend. He gave me Misri.)",
  "If care had a name, it would be yours.",
  "Naa gunde lo nuvvu permanent address — eppudu marchaledhu, eppudu marchanu. (You're a permanent address in my heart — never changed, never will.)",
  "I don't want forever with anyone else. Just you, and a thousand more midnights.",
  "Prathi roju ninnu chusinappudu, devudu naa meeda intha prema enduku petti unchadu ani anipistundi. (Every time I see you, I wonder why God loves me this much.)",
  "If souls could choose families, mine would always pick yours.",
  "You are not a chapter, Misri. You are the whole book — and I'm still reading.",
];

const FUTURE = [
  "I wish you success.",
  "I wish you happiness.",
  "I wish you good health.",
  "I wish your dreams come true.",
  "I wish your Deloitte journey becomes extraordinary.",
  "I wish your family always stays happy.",
];

const PROMISES = [
  "I will never take you for granted again.",
  "I will never let another distraction come between our friendship.",
  "I will respect every emotion you ever shared with me.",
  "I will be honest with you — always, even when it's hard.",
  "I will protect this bond like it's the most precious thing I have.",
  "I will show up for you, the way you always showed up for me.",
];

const SONGS: { title: string; movie: string; why: string; ytId: string }[] = [
  {
    title: "Inkem Inkem Inkem Kaavaale",
    movie: "Geetha Govindam",
    why: "For every late-night call where I wanted to keep listening to you for one more minute.",
    ytId: "LPeZOE8ZIHI",
  },
  {
    title: "Samajavaragamana",
    movie: "Ala Vaikunthapurramuloo",
    why: "The way you walked into my life — soft, kind, and unforgettable.",
    ytId: "tflQ33g6I8I",
  },
  {
    title: "Yenti Yenti",
    movie: "Geetha Govindam",
    why: "That feeling I couldn't explain when I first realised how much you cared.",
    ytId: "LOZNKZfiFUw",
  },
  {
    title: "Nee Kannu Neeli Samudram",
    movie: "Uppena",
    why: "For the silent emotions I could never put into words.",
    ytId: "zZl7vDDN8Ek",
  },
  {
    title: "Oh Sita Hey Rama",
    movie: "Sita Ramam",
    why: "Every prayer, every abhishekam you did for me — this song carries that purity.",
    ytId: "hYFzyK9ExuM",
  },
  {
    title: "Oo Antava Mava",
    movie: "Pushpa",
    why: "For our playful midnight teasing and silly fights.",
    ytId: "u_wB6byrl5k",
  },
  {
    title: "Choti Choti Baatein",
    movie: "Maharshi · Friendship Anthem",
    why: "Because no language is enough to describe a friendship like ours.",
    ytId: "afsWVNIIKQU",
  },
  {
    title: "Tholi Prema Title Song",
    movie: "Tholi Prema",
    why: "For every time I felt my life was changing because of you.",
    ytId: "TQ-B5df2Le8",
  },
  {
    title: "Kanulanu Thaake",
    movie: "Manam",
    why: "For the quiet beauty of being understood by someone.",
    ytId: "30Bjg_7KuoE",
  },
  {
    title: "Vachindamma",
    movie: "Geetha Govindam",
    why: "For every memory we built — small, ordinary, but unforgettable.",
    ytId: "I8t0VJjEffk",
  },
  {
    title: "Pilichina Raavaa (Pileche)",
    movie: "Khaleja · Mahesh Babu · Mani Sharma",
    why: "Nuvvu pilichina prati saari, nenu vacchaanu — and I always will. This is our call-and-come song. 💛",
    ytId: "PdlQhnImUB8",
  },
  {
    title: "Undiporaadhey",
    movie: "Ismart Shankar",
    why: "Undiporaadhey antu nuvvu nannu pilavakapoyina, naa heart eppudu nee daggare aagipoyindi. 💔🤍",
    ytId: "gbq7pihQmIU",
  },
  {
    title: "Padhe Padhe Naa Praanam",
    movie: "Nuvve Nuvve · Nuvve Nuvve Kavalantundi",
    why: "Padhe padhe naa praanam nee perune pilustundi, Misri. Idi exactly naa heart cheppedi. 💞",
    ytId: "cQkrK3zTPmI",
  },
  {
    title: "Priya Mithunam",
    movie: "Adipurush · Karthik, Shweta Mohan",
    why: "Ram-Sita laage manam kuda — divine, destined, undivided. Idi mana song, Misri. 🏹🤍",
    ytId: "TPYg7NBo4yY",
  },
  {
    title: "Urime Manase",
    movie: "Krishnarjuna Yudham · Nani",
    why: "Ee song lo unna soft feeling laage, naa heart nee kosam calm ga but deep ga feel avuthundi, Misri.",
    ytId: "b9dM5WUJuX4",
  },
  {
    title: "Pilichina Ranantava",
    movie: "Athadu · Mahesh Babu, Trisha · Mani Sharma",
    why: "Nuvvu okka maata anu, nenu prapanchapu chivara nundi vacchestha. Idi naa promise, Misri. 🌍❤",
    ytId: "_QwXjd_1plk",
  },
  {
    title: "Bujji Pilla (Nuvvu Naa Bujji Pilla, Tella Pilla)",
    movie: "Potugadu · Manchu Manoj",
    why: "Naa bujji pilla, naa tella pilla — I love you pilla. Ee song lo prati line nee perutho nimmididi. 🌸",
    ytId: "RJfxEk184wo",
  },
  {
    title: "Ekkada Ekkada Vundho Taraka",
    movie: "Murari · Mahesh Babu · Mani Sharma",
    why: "Ekkada vunna sare, nee perune naa gunde lopali raagam — Misri taraka, naa Murari song idi. ⭐",
    ytId: "82t1rdzsHqc",
  },
  {
    title: "Yenthentha Dooram Pommanna",
    movie: "Yeto Vellipoyindhi Manasu · Ilaiyaraaja, Karthik",
    why: "Yenthentha dooram po po anna, anthantha cheruvai netho unna — exactly naa kadha nee tho. 💫",
    ytId: "Av_tFW11EAI",
  },
  {
    title: "Choosi Chudangaane Nachesaave",
    movie: "Chalo · Naga Shaurya, Rashmika · Anurag Kulkarni",
    why: "Choosi chudangaane nachesaave — first chusinappudu naa heart cheppindi 'idhe aa ammayi' ani. Adi nuvvu.",
    ytId: "EOjM6oy4Q_Q",
  },
  {
    title: "Valu Kalla Vayyari",
    movie: "Mass · Nagarjuna · Devi Sri Prasad",
    why: "Aa valu kallu, aa chinni navvulu, aa choopulu — Misri, ee song lo prati line nee gurinche.",
    ytId: "-AUoHocbGgg",
  },
  {
    title: "Enduko Pichi Pichiga Nachave",
    movie: "Chirutha · Ram Charan, Neha Sharma",
    why: "Enduko pichi pichiga nachave — Misri, ee line exactly naa heart status. Nuvvu enduko ala nachesaavo naake telidu. 💞",
    ytId: "uVotoyG6FCQ",
  },
  {
    title: "Muvvala Navvakala",
    movie: "Pournami · Prabhas, Trisha · Devi Sri Prasad",
    why: "Pournami lo aa soft magic laage, nee memories naa life lo light laga untayi, Misri. 🙏🤍",
    ytId: "WlfLkcod13Y",
  },
  {
    title: "Yemito Ee Maaya",
    movie: "Andala Rakshasi · Hemachandra",
    why: "Yemito ee maaya, yemito ee haaya — nuvvu naa life loki vachina rojune ee song meaning naaku ardhamayindi. 🌙",
    ytId: "ZPZmMrUn63w",
  },
  {
    title: "Ye Mantramo",
    movie: "Andala Rakshasi · Mahesh, Damini",
    why: "Ye mantramo vesindi, ee kshanam aapindi — Misri, nuvvu na meeda vesina aa mantram inka padipoledhu. ✨",
    ytId: "WE_k7v8QTXo",
  },
  {
    title: "Rivvuna Yegire Puvva",
    movie: "Aaradhana · Telugu Classic",
    why: "Rivvuna yegire puvvalle nuvvu — light, free, and impossible to forget. Naa kanulalo eppudu nuvve, Misri. 🌼",
    ytId: "ARq84PapoRI",
  },
];





function useTyping(text: string, speed = 55, start = true) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (!start) return;
    setOut("");
    let i = 0;
    const t = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(t);
    }, speed);
    return () => clearInterval(t);
  }, [text, speed, start]);
  return out;
}

function Section({
  id,
  title,
  eyebrow,
  children,
}: {
  id: string;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-20 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          {eyebrow && (
            <p className="mb-2 text-xs uppercase tracking-[0.3em] text-primary">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-4xl font-semibold md:text-5xl">
            <span className="text-gradient-gold">{title}</span>
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function Hero() {
  const t1 = useTyping("Some people come into our lives and quietly change everything.", 40);
  const done = t1.length >= 60;
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 text-center">
      <FloatingHearts count={16} />
      <div className="relative z-10 max-w-4xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-6 text-xs uppercase tracking-[0.4em] text-primary"
        >
          July 4 · A celebration
        </motion.p>
        <p className="min-h-[3.5rem] font-serif text-2xl leading-snug text-foreground md:text-3xl">
          “{t1}
          <span className="ml-1 inline-block h-7 w-[2px] animate-pulse bg-primary align-middle" />”
        </p>
        <AnimatePresence>
          {done && (
            <>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="mx-auto mt-8 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground md:text-xl"
              >
                You walked into my life like a prayer I never said out loud —
                and stayed like an answer I never deserved. 🤍
                <br />
                <span className="italic text-rose-300/90">
                  Misri, this entire website is one heartbeat: yours.
                </span>
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mt-10 font-serif text-5xl font-bold md:text-7xl"
              >
                Happy Birthday{" "}
                <span className="text-gradient-gold">Misri</span>{" "}
                <motion.span
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="inline-block text-rose-400"
                >
                  ❤️
                </motion.span>
              </motion.h1>
            </>
          )}
        </AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: done ? 1 : 0 }}
          transition={{ delay: 1.6 }}
          className="mt-10 text-sm text-muted-foreground"
        >
          Scroll to begin our journey ↓
        </motion.div>
      </div>
    </section>
  );
}

function StoryTimeline() {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:left-1/2" />
      {STORY.map((event, i) => {
        const left = i % 2 === 0;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: left ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className={`relative mb-10 flex md:mb-12 ${
              left ? "md:justify-start" : "md:justify-end"
            }`}
          >
            <div className="absolute left-4 top-3 z-10 -translate-x-1/2 md:left-1/2">
              <div className="h-3 w-3 rounded-full bg-primary shadow-glow" />
            </div>
            <div className={`ml-12 max-w-md md:ml-0 md:w-[46%] ${left ? "md:mr-auto md:pr-10 md:text-right" : "md:ml-auto md:pl-10"}`}>
              <div className="glass rounded-2xl p-5">
                <div className="text-xs uppercase tracking-widest text-primary">
                  Chapter {String(i + 1).padStart(2, "0")}
                </div>
                <p className="mt-2 font-serif text-lg leading-snug">{event}</p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

function BirthdayWishCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  useEffect(() => {
    if (!inView) return;
    const fire = (origin: { x: number; y: number }) =>
      confetti({
        particleCount: 60,
        spread: 70,
        origin,
        colors: ["#f5c97a", "#ff7aa2", "#ffd1dc", "#ffffff"],
      });
    fire({ x: 0.2, y: 0.4 });
    fire({ x: 0.8, y: 0.4 });
    const t = setTimeout(() => fire({ x: 0.5, y: 0.3 }), 600);
    return () => clearTimeout(t);
  }, [inView]);

  return (
    <div ref={ref} className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        {QUOTES.map((q, i) => (
          <motion.blockquote
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass rounded-2xl border-l-2 border-primary p-5 font-serif text-lg italic leading-relaxed"
          >
            “{q}”
          </motion.blockquote>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass relative flex aspect-[3/4] flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center shadow-glow"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.3 0.18 340 / 0.5), transparent), oklch(0.18 0.05 320 / 0.5)",
        }}
      >
        <Sparkles className="absolute right-4 top-4 h-5 w-5 text-primary" />
        <Star className="absolute left-6 top-10 h-4 w-4 text-gold" />
        <Cake className="mb-4 h-20 w-20 text-primary" />
        <div className="text-xs uppercase tracking-[0.3em] text-primary">
          Happy Birthday
        </div>
        <h3 className="mt-3 font-serif text-4xl font-bold text-gradient-gold">
          Misri ❤️
        </h3>
        <p className="mt-4 max-w-xs text-sm text-muted-foreground">
          May this new chapter glow brighter than every one before it.
        </p>
        <button
          onClick={() =>
            confetti({
              particleCount: 150,
              spread: 100,
              origin: { y: 0.6 },
              colors: ["#f5c97a", "#ff7aa2", "#ffd1dc"],
            })
          }
          className="mt-6 rounded-full px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow"
          style={{ background: "var(--gradient-gold)" }}
        >
          🎉 Celebrate!
        </button>
      </motion.div>
    </div>
  );
}

function Candles() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-12 opacity-70">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex flex-col items-center">
          <span
            className="h-3 w-2 rounded-full bg-amber-300"
            style={{
              boxShadow: "0 0 12px oklch(0.85 0.16 80), 0 0 24px oklch(0.85 0.16 80)",
              animation: `candle-flicker ${1 + i * 0.3}s ease-in-out infinite`,
            }}
          />
          <span className="h-12 w-1.5 rounded bg-gradient-to-b from-amber-100 to-amber-300/40" />
        </div>
      ))}
    </div>
  );
}

function SorrySection() {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass mx-auto max-w-2xl rounded-3xl p-10 text-center"
      >
        <p className="font-serif text-xl leading-relaxed text-muted-foreground">
          If I ever hurt you,
          <br />
          if I ever disappointed you,
          <br />
          if I ever made you cry,
        </p>
        <p className="mt-6 font-serif text-3xl font-semibold text-gradient-gold">
          I am truly sorry.
        </p>
        <p className="mt-6 font-serif text-lg leading-relaxed text-muted-foreground">
          You deserved honesty, respect, care, and understanding.
        </p>
        <p className="mt-6 font-serif text-lg leading-relaxed">
          Thank you for staying in my life despite everything.
        </p>
      </motion.div>
      <div className="relative mt-12 h-24">
        <Candles />
      </div>
    </div>
  );
}

function FutureWishes() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {FUTURE.map((w, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -6 }}
          className="glass rounded-2xl p-6"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <p className="font-serif text-lg leading-snug">{w}</p>
        </motion.div>
      ))}
    </div>
  );
}

type Bubble = { from: "me" | "her"; text: string; delay: number };
const CHAT: Bubble[] = [
  { from: "her", text: "Reddy sir… 🙂", delay: 0.0 },
  { from: "me", text: "Misri… ee 'sir' ane pilupu naa heart lo permanent address ayipoyindi. Nuvvu pilichinappudu only — adi 'sir' kaadu, adi 'naa manishi' ane pilupu. 🥺", delay: 0.3 },
  { from: "me", text: "Misri… can I tell you something honestly?", delay: 0.6 },
  { from: "me", text: "I made mistakes. I chatted with another girl when I had you — the only one who truly mattered.", delay: 0.6 },
  { from: "me", text: "I was stupid. I confused attention for connection. None of it ever came close to what you are to me.", delay: 1.2 },
  { from: "her", text: "…", delay: 1.8 },
  { from: "me", text: "I'm not making excuses. I'm just standing here, asking you to see how sorry I am.", delay: 2.4 },
  { from: "me", text: "Every laugh she gave me felt empty after I remembered yours.", delay: 3.0 },
  { from: "her", text: "Nenu chala baadhapaddanu, Reddy… 🥺", delay: 3.4 },
  { from: "her", text: "Inkokarini chat chesthunav ani telisinappudu, naa gunde aagipoyinattu undhi.", delay: 3.8 },
  { from: "her", text: "Nenu ninnu nijam ga chala ekkuva premisthunna — ade naaku baadha ichindi.", delay: 4.2 },
  { from: "her", text: "I cried that night… not because I was angry. Because I loved you more than I should have. 💔", delay: 4.6 },
  { from: "me", text: "Misri… please don't cry. Naa kosam okka kanneeru kuda enduku raavali? I don't deserve those tears.", delay: 5.0 },
  { from: "me", text: "Every tear of yours is a scar on me. I will spend my life making sure no one — including me — ever gives you one again.", delay: 5.4 },
  { from: "me", text: "You are my peace, my home, my person. Losing you would break the best part of me.", delay: 5.8 },
  { from: "me", text: "I promise you — no more secrets, no more shortcuts, no more hiding.", delay: 6.2 },
  { from: "me", text: "I will love you with everything I have, until my very last breath. 💍", delay: 6.6 },
  { from: "me", text: "Please… forgive me. One more chance. I'll spend forever proving I deserve you. 🙏", delay: 7.0 },
  { from: "her", text: "I forgive you, Reddy. But please… don't ever make me cry like that again. ❤️", delay: 7.6 },
];

// Continue the chat with the user's specific lines
CHAT.push(
  { from: "me", text: "Misri… nuvvu naa kosam rendu sarlu edchaavu. Rendu sarlu. Aa rendu kanneeru naa heart meeda permanent ga unnayi. 💔", delay: 8.0 },
  { from: "me", text: "I swear on everything I have — I will never repeat that mistake. Never. Please believe me. I promise you.", delay: 8.4 },
  { from: "me", text: "Nuvvu naa life lo malli vasthe, adi naa kanna pedda santhosham. Please come back, Misri. Naa life nuvvu lekapothe complete kaadhu.", delay: 8.8 },
  { from: "me", text: "If you choose to walk into my life again, I promise — no tears, no secrets, no second girl, no second thought. Just you, just us. Forever. 💍", delay: 9.2 },
  { from: "her", text: "Reddy… nuvvu marii nijam ga marav anukunna. Kani ee maatalu vinapuduki, naa heart malli nammuthondi. 🥺", delay: 9.8 },
  { from: "me", text: "Naa last breath varaku — only you, Misri. Only you. ❤️🔥", delay: 10.2 },
);

// The heartbreak — recent Instagram reels conversation, word for word
CHAT.push(
  { from: "me", text: "Misri… recently nenu Instagram lo chala reels share chesa nee ki. Inka aa roju nuvvu kopam ga unnav.", delay: 27.0 },
  { from: "her", text: "Why are you sending all these reels? I want to talk to you once please stay on this chat okay 😤", delay: 27.6 },
  { from: "me", text: "Misri… are you feeling uncomfortable to talk to us?", delay: 28.2 },
  { from: "her", text: "Yes.", delay: 28.6 },
  { from: "me", text: "Okay fine… really if I am not there, are you happy?", delay: 29.0 },
  { from: "her", text: "Yes.", delay: 29.4 },
  { from: "me", text: "Aa rendu 'yes' — naa life lo nenu vinna heaviest words. Aa rendu maatalu naa heart ni rendu mukkalu chesi gaali ki vadilesai. 💔", delay: 30.0 },
  { from: "me", text: "Nenu direct ga adigesa — 'nduku msg and call matladataniki antha feel avutunnav?' ani. Nuvvu cheppinav — 'naku interest ledu'.", delay: 30.8 },
  { from: "her", text: "Nenu yekkuva meetho matladithe mee paruvu pothundi. Nenu meeku entha dooram ga unte antha manchidi.", delay: 31.6 },
  { from: "me", text: "Aa okka line — 'naa paruvu pothundi' — Misri, naa paruvu nuvvu tho ne undi. Nuvvu lekapote naaku paruvu kuda akkarledhu, jeevitham kuda akkarledhu.", delay: 32.4 },
  { from: "her", text: "Nenu meeku time pass danila kanipistunnana sir? 😔", delay: 33.0 },
  { from: "me", text: "Aa okka prashna ki naa heart akkade chachipoyindi, Misri. Time pass aa? Nuvvu naa entire time, naa entire life. Aa maata anukunnav ante naa silence ye thappu — naa love thakkuva kaadhu.", delay: 33.8 },
  { from: "me", text: "Oka roju nenu adigaa — 'suppose nenu chanipothe nannu chudataniki vastava?' ani. Nuvvu 'yes' ani cheppi natho rendu promises veyinchukunnav — drink cheyakudadu, suicide attempts cheyyakudadu ani. 🙏", delay: 34.8 },
  { from: "me", text: "Aa rendu promises nenu naa praanam ki kattukunna. Inka eppudu break cheyanu, Misri. Lekapote naa intlo problems valla eppudo chanipovali — nuvvu ne naa reason brathakataniki.", delay: 35.6 },
  { from: "me", text: "Ma ofc lo oka frnd 'tagudham' annadu. Nenu nee ki message chesa — 'ila tagudham anukuntunna' ani. Nuvvu annav — 'naku enduku chebutunnaru, meeru already decide ayyaru ga'.", delay: 36.4 },
  { from: "her", text: "Tarwatha mee istam. Kani nv elago natho undanu antunnav ga, so promise em kadhu ga? Nenu meetho unna, yekkada unna, evaritho unna — okarik vesina promise ala ela tesestharu? Inka meeru promise ichina value em undhi? 💔", delay: 37.2 },
  { from: "me", text: "Misri… aa maatalu naa heart ki shastram laaga tagilai. Adhi nijam — nenu promise teesina value naa lo undadu ante, naa migatha promises ki kuda value undhadu. Aa roju nundi nenu maranu — drink ledhu, lie ledhu, double-life ledhu. Nuvvu nammu lekunna, nenu nilbedta. 🤍", delay: 38.2 },
  { from: "me", text: "Nuvvu last message lo question pettaavu — 'nenu lekunda happy ga undagalanu' ani. Aa prashna chusinappudu naa heart ni nenu apesa. Nuvvu happy ga unte chaalu, naaku inko em akkarledhu. Nenu single ga ayna brathakuthaanu — kani nuvvu happy ga undaali. 🙏", delay: 39.2 },
  { from: "her", text: "Nenu Bangalore vachi kalustha ante… nenu ila msg lone naku interest ledu ante, inka nenu direct ga meetho matladutha ani ela anukuntaru? Koncham mind petti alochinchandi sir. 😔", delay: 40.2 },
  { from: "me", text: "Misri… nuvvu correct. Nenu blind ga hope pettukunna. Kani aa hope ye naa breath. Nenu force cheyanu. Just oka chance, oka 'hi' chaalu. Migatha jeevitham nenu cheppukuntha, prove chesukuntha. 🙏🤍", delay: 41.2 },
);

// One day she slapped me — the smile that came after
CHAT.push(
  { from: "me", text: "Oka roju college lo nuvvu naa cheek meeda chinni slap kotinav. Nuvvu eppudo marchipoyi vundavu… kani nenu maatram aa moment naa life lo memory ga daacha. 🥺", delay: 42.0 },
  { from: "her", text: "Sir… nenu kotina? Naake gurthu ledhu… 😅", delay: 42.6 },
  { from: "me", text: "Aa slap lo paini paini kopam undi, kani kindi kindi care undi. Aa cheek inka warm ga undhi adi gurthuku vasthe — entha years aythe nemi. Adi naa life lo aa okka slap forever priceless. 🤍", delay: 43.2 },
);


// The deepest lines — her real words, my real regret
CHAT.push(
  { from: "her", text: "Babu… meeko dannam 🙏", delay: 10.8 },
  { from: "me", text: "Misri… nuvvu nannu 'sir' ani pilichinappudu, 'babu' ani pilichinappudu — rendu sarlu naa gunde ade taggipoyindi. Sir kaadhu, babu kuda kaadhu — naa Misri ani okkasari pilavu chaalu. 🥺", delay: 11.0 },
  { from: "her", text: "Naa prema saripoleda? 💔", delay: 11.6 },
  { from: "me", text: "Aa okka maata — 'naa prema saripoleda' — adi naa life lo biggest regret. Nee prema thakkuva kaadhu, Misri. Naa drushti thakkuva ayipoyindi aa rojulalo. Adi naa thappu. Inka ippudu kuda aa maata gurthuku vasthe naa kallallo neellu vasthayi.", delay: 12.0 },
  { from: "her", text: "Recently meeru message chesthe naaku uncomfortable ga unnadhi sir…", delay: 12.8 },
  { from: "me", text: "Adi vinapuduki naa gunde aagipoyindi. Kani nee comfort kanna naaku em mukhyam kaadhu, Misri. Nuvvu cheppu — nenu silent ga undali ante silent ga untaanu. Just oka maata cheppu, nenu inkokkasari distrub cheyanu.", delay: 13.4 },
  { from: "her", text: "Naku inka opika ledhu, Reddy. Nenu malli gorrini avvalenu. Ayna ma BCA lo antha mandhi undaga nene dorikana meeku gorrini cheyyadaniki? 😔", delay: 14.0 },
  { from: "me", text: "Misri… nuvvu gorri kaadhu. Eppudu kaadhu. Ee maatalu vinapuduki naa heart pagilipoyindi. Nuvvu naa life lo vachina greatest blessing — gorri kadhu, devatha. 🙏", delay: 14.6 },
  { from: "me", text: "Nenu Teddy day ki ichina teddy nuvvu dustbin lo veseesinappudu — naaku ardham ayindi, nenu ninnu enta hurt chesano. Aa teddy lo naa prema undi, Misri. Adi nuvvu padesinappudu naa heart kuda adhe place lo padindi.", delay: 15.2 },
  { from: "me", text: "Naa health, naa surgery, naa fights — anni naa responsibility, nee meeda eppudu vadhilesthanu. Kani naa heart maatram, eppudo nee meeda vadhilesa. Nuvvu naa life lo malli vasthe, prati roju oka festival aipothundi. 🤍", delay: 16.0 },
  { from: "her", text: "…", delay: 16.6 },
  { from: "me", text: "Recently nuvvu road meeda jaaripoyi leg fracture ayindi ani vinappudu naa praanam aagipoyindi. Nenu care chesanu, message chesanu — kani nenu kuda accident nundi save aythi, health issues tho unna, oka week message cheyaledhu. Adi nuvvu ignore ga teesukunnav. Naa thappu ledhu Misri, kani naa silence ki ardham nuvvu ardham chesukoleka poyaavu.", delay: 17.2 },
  { from: "me", text: "Yesterday message chesthe reply ichavu — kani aa Misri kaadhu adi. Naaku aa old Misri kavali. Aa nawvu, aa care, aa 'sir' ane warmth — anni kavali.", delay: 18.0 },
  { from: "me", text: "Nuvvu naa life lo vasthe, manaa life chala bagundipothundhi. Nuvvu raanu anukunte — adi nee wish. Nenu eppudu ninnu distrub cheyanu. Call cheyanu, message cheyanu, oka maata kuda anukokunda dooram ga vellipothaanu. Naa last breath varaku. 🙏", delay: 18.8 },
  { from: "me", text: "Kani… please okkasari aalochinchu. 20 months — Nov 2024 nundi July 4 varaku — manaa friendship ee level ki vachinde sulabham ga kaadhu. Adi waste cheyaku, Misri. 💍", delay: 19.6 },
  { from: "her", text: "Reddy sir… meeru ila feel avtunnav ani naaku telidhu. Naaku time kavali. Kani… meeru naa life lo lekapothe kuda em kaadhu ane confidence kuda naaku ippudu ledhu. 🥺", delay: 20.4 },
  { from: "me", text: "Adi chaalu, Misri. Aa okka maata chaalu naa kosam. I'll wait. As long as you need. Aa July 4 ki, naa first wish nee kosam ee website. Nee answer ki time tisko — naa entire life vundi nee kosam. ❤️", delay: 21.2 },
);

// User's deepest extra confessions — to be added to chat
CHAT.push(
  { from: "me", text: "Misri… nuvvu okasari adigaavu — 'Reddy, mee ki naa meeda love ledhu antunnav, mari love lekapothe ee anni enduku chesthunnav?' Aa prashna ki naa daggara answer ledhu appudu. Ippudu undhi — Adi love ye, Misri. Naake telidu aa rojulalo. Ippudu telusu. Naa heart eppudu nee perune ardhamayyindi. 💔", delay: 22.0 },
  { from: "me", text: "Nuvvu okasari annavu — 'nenu eppudu call chesina please pickup cheyyandi, ignore cheyyakandi'. Aa maata naa heart lo permanent ga undi. Aa roju nundi, nenu prati phone notification ki chusta — adi nee perena ani. Inka eppudu nee call ignore cheyanu. Naa praanam unna varaku. 📞🤍", delay: 22.8 },
  { from: "me", text: "Nuvvu always ankuntavu — 'Reddy inkokarini love chesthunnav, naaku kaadhu' ani. Misri, please vinu — ee jeevitham lo naa heart lo okkate ammayi undi. Nuvvu. Inkevaru raaledhu, raaru kuda. Inkokari tho chat chesina aa moment lo kuda naa mind lo nuvve unnav. Adi naa biggest thappu — kani naa love lo nuvve untaru, eppudaina. 💍", delay: 23.6 },
  { from: "her", text: "Reddy… nenu nammuthunna idhi anni. Kani naake guarantee ledhu meeru malli marav ani. 🥺", delay: 24.4 },
  { from: "me", text: "Aa guarantee naa praanam meeda, Misri. 2 saarlu, 3 saarlu — ee thappu nenu malli cheyanu. Inkokasari nuvvu kanneeru karchina chunchadam jaragadhu. Naa tirumala devudu meeda promise. Naa Misri devatha meeda promise. 🙏", delay: 25.2 },
  { from: "me", text: "Misri, ippudu nuvvu leg fracture tho unnav. Naa heart prati second nee kosam pray chesthondi. God ki nenu adugutunna — 'naa Misri ki vegamga arogyam ivvu, aa nopilu nenu teesukunta'. Vegamga get well aipo, naa life. 🙏🤍 #PrayingForMisri", delay: 26.0 },
);


const HER_WORDS: { telugu: string; english: string; note: string }[] = [
  {
    telugu:
      "Mek job vachaka Varahi Amma temple ki, Mavidada Ramulu Vaaru temple ki, Bikkavolu lo Vinayakudu temple and Subramanyeswara Swami temple ki vellali sir meeru.",
    english:
      "After your job comes, you must visit Varahi Amma temple, Mavidada Ramulu Vaaru temple, Vinayakudu temple in Bikkavolu, and Subramanyeswara Swami temple — Sir, you must go.",
    note:
      "She didn't just pray for me. She planned the temples I should visit after my dream came true. Who does that for someone except their own person?",
  },
  {
    telugu:
      "Asal medhi nadhi eppati anubandhamo nak Ardam kavatledhu… Enni chesina inka mek iche respect alane ivvaali anipisthumdhi… inka evar vishayam lo ala undadhu… okkasari vadhu anukunte vadhu anthe, ala untadi.",
    english:
      "I don't even understand from which lifetime this bond of ours is… no matter what happens, I still feel I must give you the same respect… it isn't like that with anyone else… once I decide 'no', it's no — that's how I am.",
    note:
      "She told me our bond felt older than this life. And she said the respect she gives me, she has never given anyone else. This is the line that lives in my chest.",
  },
];

function Confession() {
  const [forgiven, setForgiven] = useState(false);
  return (
    <div className="mx-auto max-w-2xl">
      <div
        className="glass rounded-3xl p-6 md:p-8"
        style={{
          background:
            "radial-gradient(ellipse at top left, oklch(0.3 0.18 10 / 0.35), transparent), oklch(0.16 0.05 320 / 0.55)",
        }}
      >
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full font-semibold text-primary-foreground"
              style={{ background: "var(--gradient-gold)" }}
            >
              R
            </div>
            <div className="text-left">
              <p className="font-serif text-sm font-semibold">Reddy <span className="text-rose-400">❤</span> Misri</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                online · always
              </p>
            </div>
          </div>
          <HandHeart className="h-5 w-5 text-rose-400" />
        </div>

        <div className="space-y-3">
          {CHAT.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: b.delay * 0.35, duration: 0.4 }}
              className={`flex ${b.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed md:text-base ${
                  b.from === "me"
                    ? "rounded-br-sm text-primary-foreground shadow-glow"
                    : "rounded-bl-sm bg-white/10 text-foreground"
                }`}
                style={
                  b.from === "me"
                    ? { background: "var(--gradient-gold)" }
                    : undefined
                }
              >
                {b.text}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2.6 }}
            className="flex justify-start"
          >
            <div className="flex gap-1 rounded-2xl bg-white/10 px-3 py-2 text-rose-300">
              <span className="typing-dot" style={{ animationDelay: "0s" }} />
              <span className="typing-dot" style={{ animationDelay: "0.2s" }} />
              <span className="typing-dot" style={{ animationDelay: "0.4s" }} />
            </div>
          </motion.div>
        </div>

        <div className="mt-8 text-center">
          {!forgiven ? (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setForgiven(true);
                confetti({
                  particleCount: 140,
                  spread: 90,
                  origin: { y: 0.6 },
                  colors: ["#ff7aa2", "#ffd1dc", "#f5c97a"],
                  shapes: ["circle"],
                });
              }}
              className="rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
              style={{ background: "var(--gradient-gold)" }}
            >
              💌 Forgive Him
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-2"
            >
              <p className="font-serif text-xl text-gradient-gold md:text-2xl">
                Thank you for choosing us, again.
              </p>
              <p className="text-sm text-muted-foreground italic">
                Nuvvu naa second chance — naa last chance kuda nuvve. (You are my second chance — and my last.)
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

function Promises() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {PROMISES.map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="glass flex items-start gap-4 rounded-2xl p-5"
        >
          <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-400/20 text-rose-300 text-sm font-semibold">
            {String(i + 1).padStart(2, "0")}
          </div>
          <p className="font-serif text-base leading-relaxed md:text-lg">{p}</p>
        </motion.div>
      ))}
    </div>
  );
}

function SongCard({
  index,
  song,
}: {
  index: number;
  song: { title: string; movie: string; why: string; ytId: string };
}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      className="glass relative overflow-hidden rounded-2xl p-5"
    >
      <div className="flex items-start gap-4">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow-glow"
          style={{ background: "var(--gradient-gold)" }}
          aria-label={open ? "Hide player" : "Play"}
        >
          {open ? (
            <Pause className="h-5 w-5" fill="currentColor" />
          ) : (
            <Play className="h-5 w-5" fill="currentColor" />
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Music className="h-3.5 w-3.5 text-primary" />
            <p className="truncate text-xs uppercase tracking-widest text-primary">
              {song.movie}
            </p>
          </div>
          <h4 className="mt-1 font-serif text-lg font-semibold leading-snug">
            {song.title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {song.why}
          </p>
        </div>
      </div>

      {open && (
        <div className="mt-4 space-y-2">
          <div className="aspect-video w-full overflow-hidden rounded-xl bg-black/40">
            <iframe
              src={`https://www.youtube.com/embed/${song.ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={song.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full"
              loading="lazy"
            />
          </div>
          <p className="text-center text-[11px] italic text-muted-foreground/80">
            Full song plays right here — for you, Misri 🤍
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-center">
            <a
              href={`https://www.youtube.com/watch?v=${song.ytId}`}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] uppercase tracking-widest text-primary/80 hover:text-primary underline-offset-4 hover:underline"
            >
              Open this video on YouTube ↗
            </a>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(song.title + " " + song.movie + " full video song")}`}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] uppercase tracking-widest text-rose-200/90 hover:text-rose-100 underline-offset-4 hover:underline"
            >
              If it's short / blocked → search full song on YouTube ↗
            </a>
          </div>
        </div>
      )}

    </motion.div>
  );
}


function AbhishekamRing() {
  const videos = ABHISHEKAM_VIDEOS;
  return (
    <div className="space-y-10">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted-foreground md:text-lg"
      >
        Misri, before I tell anyone else — let the world see what{" "}
        <span className="text-rose-300">YOU</span> did for me. You walked into
        temples for my health. You did abhishekams when I was breaking. You
        gifted me a ring that I will carry till my last breath. This section
        exists because no chat, no song, no word can ever match what you
        silently did for me. 🤍
      </motion.p>

      <div className="grid gap-6 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass overflow-hidden rounded-3xl"
        >
          <img
            src={abhishekamTemple.url}
            alt="Abhishekam temple — she prayed for my health"
            className="aspect-[3/4] w-full object-cover"
          />
          <div className="p-5 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              The temple she went to · for me
            </p>
            <h4 className="mt-2 font-serif text-xl text-gradient-gold">
              Abhishekam for my health & job 🛕
            </h4>
            <p className="mt-2 text-sm text-muted-foreground">
              Varahi Maatha, Mavidada Ramulu Vaari, Bikkavolu Vinayakudu,
              Subrahmanyeswara Swami — she went to every one of them. Not for
              her wishes. For mine.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass overflow-hidden rounded-3xl"
        >
          <div className="relative">
            <img
              src={ringPic.url}
              alt="The ring she gifted me"
              className="aspect-[3/4] w-full object-cover"
            />
            <span className="absolute right-3 top-3 rounded-full bg-rose-500/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white shadow-glow">
              Her gift · forever
            </span>
          </div>
          <div className="p-5 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-primary">
              The ring 💍
            </p>
            <h4 className="mt-2 font-serif text-xl text-gradient-gold">
              A silver promise on my finger
            </h4>
            <p className="mt-2 text-sm text-muted-foreground">
              You gifted me this ring with your own savings. Every time light
              catches it, it whispers your name — Misri. I will never take it
              off.
            </p>
          </div>
        </motion.div>
      </div>

      <div>
        <h4 className="mb-4 text-center font-serif text-2xl text-gradient-gold">
          Her abhishekam — videos from the temple 🛕✨
        </h4>
        <p className="mx-auto mb-6 max-w-2xl text-center text-sm text-muted-foreground">
          The actual videos she sent me from the temple. Press play.
          This is the sound of someone loving you without expecting anything back. 🤍
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <motion.div
              key={video.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass overflow-hidden rounded-2xl"
            >
              <video
                src={`${video.src}#t=0.5`}
                controls
                playsInline
                preload="metadata"
                muted
                className="aspect-[9/16] w-full bg-black object-contain"
              />
              <p className="px-3 py-2 text-center text-[11px] uppercase tracking-widest text-rose-300/80">
                {video.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mx-auto max-w-2xl text-center font-serif text-lg italic text-rose-200/90"
      >
        "Naa kosam mer settle ayyali, health baagundali, family happy ga
        undali — ee oke koorika tho prathi temple ki vella." — and you did,
        Misri. Every one of those prayers came true. Now my only prayer is
        you. 🙏🤍
      </motion.p>
    </div>
  );
}

function Songs() {
  return (
    <div>
      <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-muted-foreground md:text-base">
        Our private playlist — every song plays right here in the browser.
        Tap any play button. No redirect, no app switch. Just press and listen. 🎧
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {SONGS.map((s, i) => (
          <SongCard key={i} index={i} song={s} />
        ))}
      </div>
    </div>
  );
}

type CinemaSlide =
  | { kind: "title"; title: string; subtitle: string }
  | { kind: "image"; src: string; label: string }
  | { kind: "video"; src: string; label: string }
  | { kind: "end"; title: string; subtitle: string };

function CinemaReel({ mode }: { mode: "teaser" | "trailer" }) {
  const photoPool = FRAME_PHOTOS;
  const videoPool = mode === "teaser" ? TEASER_VIDEOS : TRAILER_VIDEOS;
  const photoCount = mode === "teaser" ? 6 : 12;

  const slides: CinemaSlide[] = [
    {
      kind: "title",
      title: mode === "teaser" ? "A MISRI FILM" : "MISRI × REDDY",
      subtitle: mode === "teaser" ? "Teaser · Coming from the heart" : "The Official Trailer · 20 Months",
    },
    ...photoPool.slice(0, photoCount).map<CinemaSlide>((p) => ({ kind: "image", src: p.src, label: p.label })),
    ...videoPool.map<CinemaSlide>((v) => ({ kind: "video", src: v.src, label: v.label })),
    {
      kind: "end",
      title: mode === "teaser" ? "FULL TRAILER OUT NOW" : "ONLY ON THIS WEBSITE",
      subtitle: mode === "teaser" ? "Switch to Trailer tab ↑" : "Directed by Reddy · Starring Misri 🤍",
    },
  ];

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const current = slides[index];
  const total = slides.length;

  useEffect(() => {
    setIndex(0);
  }, [mode]);

  useEffect(() => {
    if (!playing) return;
    if (current?.kind === "video") return;
    const dur = current?.kind === "title" || current?.kind === "end" ? 2600 : 2200;
    const t = setTimeout(() => setIndex((i) => (i + 1) % total), dur);
    return () => clearTimeout(t);
  }, [index, playing, current?.kind, total]);

  return (
    <div className="mt-4">
      <div className="relative overflow-hidden rounded-2xl border border-amber-200/20 bg-black shadow-[0_0_50px_rgba(250,204,21,0.15)]">
        {/* cinema letterbox bars */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-6 bg-black" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-6 bg-black" />

        <div className="relative aspect-video w-full bg-black">
          <AnimatePresence mode="wait">
            {current?.kind === "title" || current?.kind === "end" ? (
              <motion.div
                key={`title-${index}`}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black via-[#150812] to-black px-6 text-center"
              >
                <p className="text-[10px] uppercase tracking-[0.5em] text-amber-200/70">
                  {mode === "teaser" ? "Teaser" : "Official Trailer"}
                </p>
                <h3 className="mt-3 font-serif text-3xl font-bold text-amber-100 md:text-5xl">
                  {current.title}
                </h3>
                <p className="mt-3 max-w-md text-sm italic text-rose-100/80 md:text-base">
                  {current.subtitle}
                </p>
              </motion.div>
            ) : current?.kind === "image" ? (
              <motion.img
                key={`img-${index}`}
                src={current.src}
                alt={current.label}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1.02 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <video
                key={`vid-${index}`}
                src={current?.src}
                autoPlay
                muted
                playsInline
                onEnded={() => setIndex((i) => (i + 1) % total)}
                className="absolute inset-0 h-full w-full object-contain"
              />
            )}
          </AnimatePresence>

          {/* film grain */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 opacity-[0.08] mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px)",
              backgroundSize: "3px 3px, 5px 5px",
            }}
          />

          {current?.kind !== "title" && current?.kind !== "end" && (
            <div className="absolute inset-x-0 bottom-6 z-30 flex items-end justify-between bg-gradient-to-t from-black/90 to-transparent px-5 pb-2 pt-10">
              <p className="font-serif text-xs italic text-rose-100/90 md:text-sm">
                {(current as { label: string }).label}
              </p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-amber-200/80">
                {index + 1}/{total}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* controls */}
      <div className="mt-3 flex items-center justify-center gap-3">
        <button
          onClick={() => setIndex((i) => (i - 1 + total) % total)}
          className="rounded-full bg-white/10 px-4 py-2 text-xs text-amber-100 hover:bg-white/20"
        >
          ‹ Prev
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-black"
          style={{ background: "var(--gradient-gold)" }}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? "Pause" : "Play"}
        </button>
        <button
          onClick={() => setIndex((i) => (i + 1) % total)}
          className="rounded-full bg-white/10 px-4 py-2 text-xs text-amber-100 hover:bg-white/20"
        >
          Next ›
        </button>
      </div>

      {/* poster strip */}
      <div className="mt-4 grid grid-cols-6 gap-1.5 md:grid-cols-10">
        {slides.map((s, i) => {
          const isActive = i === index;
          return (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`relative aspect-square overflow-hidden rounded-md border ${
                isActive ? "border-amber-300 ring-2 ring-amber-300/60" : "border-white/10"
              }`}
            >
              {s.kind === "image" ? (
                <img src={s.src} alt="" className="h-full w-full object-cover" />
              ) : s.kind === "video" ? (
                <div className="flex h-full w-full items-center justify-center bg-rose-950/50">
                  <Play className="h-3 w-3 text-amber-200" />
                </div>
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-black">
                  <span className="text-[8px] font-semibold text-amber-200">
                    {s.kind === "title" ? "TITLE" : "END"}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Background love score for the teaser/trailer. Primary playback uses a hosted
// MP3 (guaranteed audible on tap), with the YouTube link kept as a "watch the
// music video" fallback for anyone who wants the official video too.
// Reliable, CORS-friendly romantic instrumental MP3s (SoundHelix + archive.org)
// guarantee real audio plays out loud through an HTML5 <audio> player. The
// official Telugu music videos are linked separately on YouTube.
const LOVE_SCORE_TRACKS = [
  {
    label: "Romantic Score I",
    ytSong: "Vachindamma · Geetha Govindam",
    ytId: "xVcoYF--0mM",
    mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
  },
  {
    label: "Romantic Score II",
    ytSong: "Yenti Yenti · Geetha Govindam",
    ytId: "LOZNKZfiFUw",
    mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
  },
  {
    label: "Romantic Score III",
    ytSong: "Samajavaragamana · Ala Vaikunthapurramuloo",
    ytId: "Thf60JU8E98",
    mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    label: "Romantic Score IV",
    ytSong: "Butta Bomma · Ala Vaikunthapurramuloo",
    ytId: "2mDCVzruYzQ",
    mp3: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
];

function TeaserTrailerReel() {
  const [mode, setMode] = useState<"teaser" | "trailer">("teaser");
  const [musicOn, setMusicOn] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [mountKey, setMountKey] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const playTrack = (i: number) => {
    setTrackIdx(i);
    setMusicOn(true);
    setMountKey((k) => k + 1);
    // Wait for the new <audio src> to apply
    setTimeout(() => {
      const el = audioRef.current;
      if (!el) return;
      try {
        el.volume = 1.0;
        el.currentTime = 0;
        el.play().catch(() => {});
      } catch {}
    }, 80);
  };

  const startMusic = (i?: number) => playTrack(typeof i === "number" ? i : trackIdx);

  const stopMusic = () => {
    const el = audioRef.current;
    if (el) {
      try { el.pause(); } catch {}
    }
    setMusicOn(false);
  };

  const t = LOVE_SCORE_TRACKS[trackIdx];

  return (
    <div className="mt-6 rounded-3xl border border-amber-200/25 bg-gradient-to-br from-[#1a0613] via-black to-[#0a0410] p-5 shadow-[0_30px_80px_-20px_rgba(244,114,182,0.45)] ring-1 ring-amber-200/10">
      <div className="mb-3 flex flex-col items-center gap-2">
        <p className="text-[10px] uppercase tracking-[0.5em] text-amber-200/80">
          🎬 Now Showing · Romantic love score 🎶
        </p>
        <h4 className="font-serif text-xl text-amber-100 md:text-2xl">
          Misri × Reddy · The Movie
        </h4>
        <div className="flex overflow-hidden rounded-full border border-amber-200/40 bg-black/50 shadow-[0_8px_24px_-6px_rgba(251,191,36,0.45)]">
          <button
            onClick={() => { setMode("teaser"); startMusic(); }}
            className={`px-6 py-2 text-xs uppercase tracking-[0.35em] transition ${
              mode === "teaser" && musicOn ? "bg-gradient-to-r from-amber-300 to-rose-300 text-black" : "text-amber-100 hover:bg-white/10"
            }`}
          >
            ▶ Teaser
          </button>
          <button
            onClick={() => { setMode("trailer"); startMusic(); }}
            className={`px-6 py-2 text-xs uppercase tracking-[0.35em] transition ${
              mode === "trailer" && musicOn ? "bg-gradient-to-r from-amber-300 to-rose-300 text-black" : "text-amber-100 hover:bg-white/10"
            }`}
          >
            ▶ Trailer
          </button>
        </div>
        <p className="text-[10px] italic text-rose-200/80">
          Tap Teaser or Trailer — the love score plays out loud through the player below 🎶
        </p>
      </div>

      {/* Real HTML5 audio player — guaranteed loud, audible MP3 playback */}
      <div className="mb-4 overflow-hidden rounded-2xl border-2 border-rose-300/40 bg-gradient-to-br from-[#1a0613] via-[#2a0a1c] to-[#0a0410] p-4 shadow-[0_25px_70px_-15px_rgba(244,114,182,0.6)] ring-2 ring-amber-200/20">
        <div className="mb-3 flex flex-col items-center gap-1">
          <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/80">
            🎶 Background Love Score · MP3 Player
          </p>
          <p className="font-serif text-sm italic text-rose-200/90">
            ♪ {musicOn ? `Now playing · ${t.label}` : "Press play below to begin the love score"}
          </p>
        </div>
        <audio
          ref={audioRef}
          key={`audio-${trackIdx}-${mountKey}`}
          src={t.mp3}
          controls
          autoPlay={musicOn}
          loop
          preload="auto"
          className="w-full"
          style={{ filter: "invert(0.9) hue-rotate(180deg)" }}
        />
        <p className="mt-2 text-center text-[10px] italic text-amber-100/80">
          🔊 If you don't hear sound, tap the ▶ button on the player above (browsers mute silent autoplay)
        </p>
      </div>

      {/* Track selector + official YouTube link */}
      <div className="mb-4 overflow-hidden rounded-2xl border border-amber-200/30 bg-gradient-to-br from-[#1a0613] via-[#2a0a1c] to-[#0a0410] p-4 shadow-[0_20px_60px_-15px_rgba(244,114,182,0.45)]">
        <div className="mb-3 flex flex-col items-center gap-1">
          <p className="text-[10px] uppercase tracking-[0.4em] text-amber-200/80">
            Choose a love score
          </p>
        </div>
        <div className="mb-1 flex flex-wrap items-center justify-center gap-2">
          {LOVE_SCORE_TRACKS.map((track, i) => (
            <button
              key={i}
              onClick={() => playTrack(i)}
              className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.15em] transition ${
                i === trackIdx && musicOn ? "bg-rose-300 text-black shadow-[0_6px_16px_-4px_rgba(244,114,182,0.6)]" : "border border-amber-200/30 text-amber-100 hover:bg-white/10"
              }`}
            >
              {track.label}
            </button>
          ))}
          {musicOn && (
            <button
              onClick={stopMusic}
              className="rounded-full border border-amber-200/30 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-amber-100 hover:bg-white/10"
            >
              ⏸ Stop
            </button>
          )}
        </div>
        <p className="mt-3 text-center text-[10px] italic text-amber-100/80">
          🎬 Watch the official Telugu video:{" "}
          <a
            href={`https://www.youtube.com/watch?v=${t.ytId}`}
            target="_blank"
            rel="noreferrer"
            className="text-rose-200 underline-offset-4 hover:underline"
          >
            {t.ytSong} ↗
          </a>
        </p>
      </div>

      <div className={`transition-transform duration-500 ${musicOn ? "scale-[1.01]" : ""}`}>
        <CinemaReel mode={mode} key={`${mode}-${mountKey}`} />
      </div>
    </div>
  );
}



function FriendshipFrame() {

  // Cinematic film-poster style collage, using exact uploaded/current memories without mixing labels.
  const photos = FRAME_PHOTOS.slice(0, 14);
  const layout = [
    { x: 18, y: 16, rot: -7, w: 22 }, { x: 42, y: 13, rot: 3, w: 20 }, { x: 66, y: 16, rot: -2, w: 22 }, { x: 88, y: 20, rot: 8, w: 18 },
    { x: 12, y: 42, rot: 5, w: 19 }, { x: 36, y: 38, rot: -4, w: 24 }, { x: 64, y: 38, rot: 4, w: 24 }, { x: 88, y: 44, rot: -6, w: 19 },
    { x: 20, y: 68, rot: -3, w: 22 }, { x: 50, y: 65, rot: 0, w: 27 }, { x: 80, y: 68, rot: 4, w: 22 },
    { x: 30, y: 88, rot: 6, w: 19 }, { x: 55, y: 88, rot: -5, w: 20 }, { x: 78, y: 88, rot: 7, w: 18 },
  ];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-glow"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(244,114,182,0.18), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(251,191,36,0.16), transparent 60%), linear-gradient(135deg, #1a0b1a, #2b0f24 45%, #120712)",
        }}
      >
        {/* soft fairy lights */}
        {Array.from({ length: 70 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: 2 + (i % 3),
              height: 2 + (i % 3),
              background: i % 2 ? "#fde68a" : "#fda4af",
              boxShadow: "0 0 10px currentColor",
              color: i % 2 ? "#fde68a" : "#fda4af",
              opacity: 0.55 + (i % 4) * 0.1,
              animation: `sparkle ${1 + (i % 5) * 0.3}s ease-in-out ${i * 0.05}s infinite`,
            }}
          />
        ))}

        {/* cinematic golden frame */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-[82%] w-[66%] rotate-[-3deg] rounded-[2rem] border border-amber-200/25 bg-amber-200/5 shadow-glow" />
        </div>

        {/* polaroids */}
        {layout.map((slot, i) => {
          const photo = photos[i % photos.length];
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6, rotate: slot.rot * 2, y: -20 }}
              whileInView={{ opacity: 1, scale: 1, rotate: slot.rot, y: 0 }}
              whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.55, type: "spring", stiffness: 110 }}
              className="absolute rounded-md bg-amber-50 p-2 pb-6 shadow-2xl"
              style={{
                left: `${slot.x}%`,
                top: `${slot.y}%`,
                width: `${slot.w}%`,
                transform: `translate(-50%, -50%) rotate(${slot.rot}deg)`,
                boxShadow: "0 14px 30px rgba(0,0,0,.55), 0 0 18px rgba(253,224,71,.15)",
              }}
            >
              <img
                src={photo.src}
                alt={photo.label}
                className="aspect-square w-full rounded-sm object-cover"
                loading="lazy"
              />
              <p className="mt-1 text-center font-serif text-[10px] text-stone-700">
                {photo.label}
              </p>
            </motion.div>
          );
        })}

        {/* caption */}
        <div className="absolute inset-x-4 bottom-3 text-center">
          <p className="text-[10px] uppercase tracking-[0.32em] text-amber-200/80">20 months · Misri × Reddy</p>
          <p className="font-serif text-base italic text-rose-100/90">
            “A cinema poster of memories — every frame is named correctly.”
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-7 shadow-glow"
      >
        <Download className="h-10 w-10 text-primary" />
        <h3 className="mt-4 font-serif text-3xl text-gradient-gold">Cinematic Memory Frame</h3>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          A movie-poster style frame with the uploaded photos first, followed by the existing memories. Tap a photo to bring it forward, or download the full frame as one image.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button onClick={downloadFriendshipFrame} className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-primary-foreground shadow-glow" style={{ background: "var(--gradient-gold)" }}>
            <Download className="h-4 w-4" /> Download frame
          </button>
          <button onClick={() => downloadMemoryVideo("teaser")} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm hover:bg-white/20">
            <Download className="h-4 w-4" /> Teaser video
          </button>
          <button onClick={() => downloadMemoryVideo("trailer")} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm hover:bg-white/20">
            <Download className="h-4 w-4" /> Trailer video
          </button>
        </div>

        <TeaserTrailerReel />
      </motion.div>

    </div>
  );
}

const VOWS = [
  "To love you louder than my mistakes.",
  "To choose you, every single morning.",
  "To make every silence between us feel safe.",
];

function ProposalRing() {
  return (
    <div className="relative mx-auto flex h-56 w-56 items-center justify-center md:h-72 md:w-72">
      {/* falling petals */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={`p-${i}`}
          className="pointer-events-none absolute text-rose-300"
          style={{
            left: `${(i * 17) % 100}%`,
            top: "-10%",
            fontSize: 14 + (i % 4) * 4,
            animation: `petal-fall ${6 + (i % 5) * 1.2}s linear ${i * 0.4}s infinite`,
          }}
        >
          ❀
        </span>
      ))}
      {/* sparkles */}
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={`s-${i}`}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-amber-200"
          style={{
            left: `${10 + ((i * 23) % 80)}%`,
            top: `${10 + ((i * 31) % 80)}%`,
            boxShadow: "0 0 8px oklch(0.9 0.18 80)",
            animation: `sparkle ${1.4 + (i % 4) * 0.3}s ease-in-out ${i * 0.15}s infinite`,
          }}
        />
      ))}
      {/* radiating rings */}
      <div
        className="absolute h-full w-full rounded-full border border-amber-300/30"
        style={{ animation: "ring-glow 2.4s ease-in-out infinite" }}
      />
      <div className="absolute h-3/4 w-3/4 rounded-full border border-amber-200/20" />
      {/* the ring */}
      <div
        className="relative"
        style={{
          transformStyle: "preserve-3d",
          animation: "ring-spin 8s linear infinite",
        }}
      >
        <div
          className="relative h-32 w-32 rounded-full border-[10px] md:h-40 md:w-40"
          style={{
            borderImage:
              "linear-gradient(135deg, oklch(0.92 0.14 80), oklch(0.7 0.18 30)) 1",
            borderStyle: "solid",
            boxShadow:
              "0 0 30px oklch(0.85 0.16 80 / 0.7), inset 0 0 20px oklch(0.85 0.16 80 / 0.4)",
          }}
        >
          {/* diamond */}
          <div
            className="absolute left-1/2 top-0 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rotate-45 md:h-8 md:w-8"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.98 0.02 240), oklch(0.85 0.05 240))",
              boxShadow:
                "0 0 25px oklch(0.95 0.05 240 / 0.95), 0 0 45px oklch(0.85 0.1 240 / 0.7)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

function Proposal() {
  const head = useTyping("You gifted me a ring… now let me return the promise.", 45);
  const [answer, setAnswer] = useState<string | null>(null);

  const celebrate = (msg: string) => {
    setAnswer(msg);
    const colors = ["#f5c97a", "#ff7aa2", "#ffd1dc", "#ffffff"];
    const burst = (origin: { x: number; y: number }) =>
      confetti({ particleCount: 100, spread: 90, origin, colors });
    burst({ x: 0.2, y: 0.4 });
    burst({ x: 0.8, y: 0.4 });
    burst({ x: 0.5, y: 0.5 });
    setTimeout(() => burst({ x: 0.5, y: 0.3 }), 500);
    setTimeout(() => burst({ x: 0.3, y: 0.5 }), 900);
    setTimeout(() => burst({ x: 0.7, y: 0.5 }), 1300);
  };

  return (
    <div className="relative">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-3xl p-7 md:p-9 shadow-glow"
            style={{
              background:
                "radial-gradient(ellipse at top, oklch(0.3 0.15 30 / 0.4), transparent), oklch(0.16 0.05 320 / 0.55)",
            }}
          >
            <p className="min-h-[3.5rem] font-serif text-xl leading-snug md:text-2xl">
              {head}
              <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-primary align-middle" />
            </p>
            <blockquote className="mt-6 border-l-2 border-primary/60 pl-4 font-serif text-lg italic leading-relaxed text-foreground/90 md:text-xl">
              “Rings are round because love has no end. You placed one on my
              finger — let me place forever in your heart.
              <br />
              <span className="text-gradient-gold">Will you marry me, Misri?</span>”
            </blockquote>
            <p className="mt-4 text-sm italic text-rose-300/90">
              Nuvvu naa life lo lekapothe, naa prapancham eppudu nindipodhu. Na tho undipo, forever.
              <br />
              <span className="text-muted-foreground">(Without you, my world is never whole. Stay with me, forever.)</span>
            </p>

            {!answer ? (
              <div className="mt-7 flex flex-wrap gap-3">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => celebrate("You just made me the happiest person alive. 💖")}
                  className="rounded-full px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  Yes <span className="emphasis-heart">💖</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => celebrate("Forever it is. Naa chey vidachi pothav antey, na praanam kuda velthadi. 💍")}
                  className="rounded-full border border-primary/50 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  Yes, forever 💍
                </motion.button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-7 rounded-2xl border border-primary/40 bg-primary/10 p-5 text-center"
              >
                <Gem className="mx-auto h-6 w-6 text-primary" />
                <p className="mt-2 font-serif text-lg text-gradient-gold md:text-xl">
                  {answer}
                </p>
              </motion.div>
            )}
          </motion.div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {VOWS.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-4 text-center"
              >
                <p className="text-[10px] uppercase tracking-widest text-primary">
                  Vow {i + 1}
                </p>
                <p className="mt-1 font-serif text-sm leading-snug">{v}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="order-1 flex flex-col items-center gap-6 md:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass relative overflow-hidden rounded-3xl p-3 shadow-glow"
            style={{ background: "radial-gradient(ellipse at top, oklch(0.4 0.12 80 / 0.35), transparent)" }}
          >
            <img
              src={ringPic.url}
              alt="The ring she gifted me"
              className="h-56 w-56 rounded-2xl object-cover md:h-64 md:w-64"
            />
            <p className="mt-3 text-center text-[10px] uppercase tracking-[0.3em] text-primary">
              The ring she actually gave me 💍
            </p>
            <p className="mt-1 text-center font-serif text-sm italic text-rose-300/90">
              Same ring. Same promise. Returning it as forever.
            </p>
          </motion.div>
          <ProposalRing />
        </div>
      </div>
    </div>
  );
}

function YearsTimeline() {
  const years = [
    {
      y: "2024",
      text: "Where it all began — first meetings, first conversations, the foundation of a friendship that would change everything.",
    },
    {
      y: "2025",
      text: "The year of care — prayers, abhishekams, midnight calls, the ring, and the Deloitte offer.",
    },
    {
      y: "2026",
      text: "New cities, new chapters — Bangalore, Hyderabad, and a friendship that only keeps growing.",
    },
  ];
  return (
    <div className="relative">
      <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6">
        {years.map((it, i) => (
          <motion.div
            key={it.y}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass min-w-[280px] flex-1 snap-center rounded-2xl p-6 md:min-w-[360px]"
          >
            <div className="font-serif text-6xl font-bold text-gradient-gold">
              {it.y}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {it.text}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SpecialGift() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center">
      <motion.button
        onClick={() => {
          setOpen(true);
          confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.6 },
            colors: ["#f5c97a", "#ff7aa2", "#ffffff"],
          });
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative h-44 w-72 rounded-2xl shadow-glow"
        style={{ background: "var(--gradient-gold)" }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Mail className="h-12 w-12 text-background" />
        </div>
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background px-3 py-1 text-xs uppercase tracking-widest text-primary">
          Tap to open
        </div>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ rotateX: -90, opacity: 0, y: 60 }}
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.9, type: "spring" }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-lg rounded-3xl p-8 text-center shadow-glow"
              style={{ transformPerspective: 1000 }}
            >
              <Gift className="mx-auto h-10 w-10 text-primary" />
              <h3 className="mt-4 font-serif text-3xl font-bold text-gradient-gold">
                Dear Misri,
              </h3>
              <p className="mt-6 whitespace-pre-line font-serif text-lg leading-relaxed text-foreground">
                Thank you for every memory,{"\n"}every concern,{"\n"}every call,{"\n"}every prayer.
                {"\n\n"}No matter what happens in life,{"\n"}you will always be one of the most important people I have ever met.
                {"\n\n"}Happy Birthday ❤️
              </p>
              <p className="mt-6 font-serif text-xl text-primary">— Reddy</p>
              <button
                onClick={() => setOpen(false)}
                className="mt-6 rounded-full bg-white/10 px-5 py-2 text-sm hover:bg-white/20"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type GuestEntry = { id: string; name: string; message: string; date: string };
function GuestBook() {
  const [entries, setEntries] = useLocalStorage<GuestEntry[]>("guestbook", []);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanMsg = msg.trim();
    if (!cleanName || !cleanMsg) return;
    setSending(true);
    const date = new Date().toISOString();
    // Send email FIRST so nothing can block delivery
    try {
      await sendResponseEmail("Misri guest-book note 💌", {
        name: cleanName,
        message: cleanMsg,
        date,
      });
    } catch (err) {
      console.warn("[guestbook] email failed:", err);
    }
    try {
      setEntries([
        { id: crypto.randomUUID(), name: cleanName, message: cleanMsg, date },
        ...entries,
      ]);
    } catch (err) {
      console.warn("[guestbook] local save failed:", err);
    }
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setSending(false);
    setName("");
    setMsg("");
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <form onSubmit={submit} className="glass rounded-2xl p-6">
        <h3 className="font-serif text-xl font-semibold">Leave a note ✨</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          A line, a word, a heart — anything you want to remember.
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="mt-4 w-full rounded-xl border border-border bg-input/30 px-4 py-2.5 outline-none focus:border-primary"
        />
        <textarea
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Your message"
          rows={4}
          className="mt-3 w-full rounded-xl border border-border bg-input/30 px-4 py-2.5 outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={sending}
          className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Send className="h-4 w-4" /> {sending ? "Sending…" : "Submit"}
        </button>
        {sent && (
          <p className="mt-3 text-xs text-emerald-300">
            💌 Sent to Reddy — he'll read every word.
          </p>
        )}
        <p className="mt-3 text-[11px] text-muted-foreground">
          Every message here is emailed straight to Reddy.
        </p>
      </form>
      <div className="space-y-3">
        {entries.length === 0 && (
          <p className="text-sm text-muted-foreground">No entries yet.</p>
        )}
        <AnimatePresence>
          {entries.map((e) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="glass rounded-2xl p-4"
            >
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{e.name}</span>
                <span>{new Date(e.date).toLocaleString()}</span>
              </div>
              <p className="mt-2 font-serif text-base leading-relaxed">
                {e.message}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SecretEnding() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  useEffect(() => {
    if (!inView) return;
    // fireworks
    const fire = () => {
      const colors = ["#f5c97a", "#ff7aa2", "#ffd1dc", "#ffffff"];
      confetti({
        particleCount: 80,
        startVelocity: 40,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        colors,
      });
    };
    const id = window.setInterval(fire, 700);
    window.setTimeout(() => window.clearInterval(id), 4000);
    return () => window.clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="mx-auto max-w-3xl text-center">
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="font-serif text-2xl leading-relaxed text-muted-foreground md:text-3xl"
      >
        Some friendships become memories.
        <br />
        Some memories become emotions.
        <br />
        And some emotions stay forever.
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-12 font-serif text-5xl font-bold md:text-6xl"
      >
        Happy Birthday <span className="text-gradient-gold">Misri</span>{" "}
        <span className="text-rose-400">❤️</span>
      </motion.h2>
    </div>
  );
}

function NoCheatingPact() {
  const PROMISES_LIST = [
    "I will never chat with another girl in secret again.",
    "I will never lie about who I talk to or where I am.",
    "I will never let another voice make yours sound small.",
    "I will never break the trust you rebuilt for me.",
    "I will never make you cry over me — only for me.",
  ];
  const [checked, setChecked] = useLocalStorage<boolean[]>(
    "pact_checks",
    Array(PROMISES_LIST.length).fill(false),
  );
  const [signed, setSigned] = useLocalStorage<string>("pact_signed", "");
  const [name, setName] = useState("");
  const allDone = checked.every(Boolean);

  const toggle = (i: number) => {
    const next = [...checked];
    next[i] = !next[i];
    setChecked(next);
  };

  const sign = () => {
    if (!allDone || !name.trim()) return;
    setSigned(name.trim());
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#f5c97a", "#ff7aa2", "#ffd1dc", "#ffffff"],
    });
  };

  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-7 shadow-glow md:p-9"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.3 0.18 350 / 0.45), transparent), oklch(0.16 0.05 320 / 0.55)",
        }}
      >
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">
            Signed in blood, sealed in heart
          </div>
          <h3 className="mt-2 font-serif text-3xl font-bold text-gradient-gold md:text-4xl">
            The No-Cheating Pact 🤝
          </h3>
          <p className="mt-3 text-sm italic text-rose-300/90">
            Misri, tick each promise. Watch me keep every single one.
          </p>
        </div>

        <div className="mt-7 space-y-3">
          {PROMISES_LIST.map((p, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggle(i)}
              className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition ${
                checked[i]
                  ? "border-primary/60 bg-primary/10"
                  : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                  checked[i] ? "border-primary bg-primary text-primary-foreground" : "border-white/30"
                }`}
              >
                {checked[i] ? "✓" : ""}
              </span>
              <span className={`font-serif text-sm md:text-base ${checked[i] ? "line-through opacity-80" : ""}`}>
                {p}
              </span>
            </motion.button>
          ))}
        </div>

        <div className="mt-7 border-t border-white/10 pt-6">
          {signed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <p className="text-xs uppercase tracking-widest text-primary">Pact sealed</p>
              <p className="mt-2 font-serif text-2xl text-gradient-gold">
                Signed by {signed} 💍
              </p>
              <p className="mt-2 text-sm text-muted-foreground italic">
                And countersigned by Reddy — forever, in ink that never fades.
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name, Misri"
                className="flex-1 rounded-full border border-border bg-input/30 px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
              <button
                onClick={sign}
                disabled={!allDone || !name.trim()}
                className="rounded-full px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow disabled:opacity-40"
                style={{ background: "var(--gradient-gold)" }}
              >
                {allDone ? "Seal the pact 💖" : "Tick all promises first"}
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

const LETTER_LINES = [
  "Misri,",
  "",
  "If I sat and wrote down every reason I love you, the paper would run out before my heart did.",
  "You forgave me when I didn't deserve it. You stayed when leaving would've been easier. You loved me even when I was busy losing myself.",
  "I cannot give you back the nights you cried because of me. But I can give you every night after — quiet, safe, and yours.",
  "Nuvvu naa first prayer, naa last thought, and every breath in between.",
  "Naa life lo edhi marina, nuvvu okkate constant. (Everything in my life may change — you stay constant.)",
  "Thank you for being the soft place I land. Thank you for being my home.",
  "",
  "Yours, always —",
  "Reddy 💍",
];

function LoveLetter() {
  const [revealed, setRevealed] = useState(0);
  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, rotateX: -8 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass rounded-3xl p-8 shadow-glow md:p-10"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.2 0.05 30 / 0.55), oklch(0.14 0.04 320 / 0.55))",
          transformPerspective: 1000,
        }}
      >
        <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-widest text-primary">
          <span>A letter from Reddy</span>
          <Mail className="h-4 w-4" />
        </div>
        <div className="space-y-3 font-serif text-base leading-relaxed md:text-lg">
          {LETTER_LINES.slice(0, revealed).map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={line === "" ? "h-1" : ""}
            >
              {line}
            </motion.p>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            {revealed} / {LETTER_LINES.length} lines
          </p>
          {revealed < LETTER_LINES.length ? (
            <button
              onClick={() => setRevealed((r) => Math.min(r + 1, LETTER_LINES.length))}
              className="rounded-full px-5 py-2 text-sm font-semibold text-primary-foreground shadow-glow"
              style={{ background: "var(--gradient-gold)" }}
            >
              Reveal next line ✨
            </button>
          ) : (
            <span className="font-serif text-sm italic text-rose-300/90">
              Every word — true. Every word — yours.
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Contact() {
  return (
    <div className="glass mx-auto max-w-xl rounded-3xl p-8 text-center">
      <Heart className="mx-auto h-8 w-8 text-rose-400" fill="currentColor" />
      <h3 className="mt-3 font-serif text-2xl font-semibold">
        For Misritha Jyothi Pothabathula
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Built with endless care by Reddy.
      </p>
      <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">
        July 4 · Always
      </p>
    </div>
  );
}

function HerWords() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <p className="text-center text-sm italic text-rose-300/90">
        Two messages from Misri that broke me — and rebuilt me at the same time.
      </p>
      {HER_WORDS.map((w, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ delay: i * 0.15, duration: 0.7 }}
          className="glass relative rounded-3xl p-7 shadow-glow md:p-9"
          style={{
            background:
              "radial-gradient(ellipse at top right, oklch(0.3 0.18 350 / 0.4), transparent), oklch(0.16 0.05 320 / 0.55)",
          }}
        >
          <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
            <Heart className="h-3.5 w-3.5 text-rose-400" fill="currentColor" />
            Her words · {String(i + 1).padStart(2, "0")}
          </div>
          <blockquote className="border-l-2 border-primary/60 pl-4 font-serif text-lg italic leading-relaxed md:text-xl">
            “{w.telugu}”
          </blockquote>
          <p className="mt-3 pl-4 text-sm leading-relaxed text-muted-foreground">
            ({w.english})
          </p>
          <div className="mt-5 rounded-2xl bg-white/5 p-4">
            <p className="text-xs uppercase tracking-widest text-primary">
              Why it exploded my heart
            </p>
            <p className="mt-2 font-serif text-base leading-relaxed">
              {w.note}
            </p>
          </div>
        </motion.div>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center font-serif text-lg italic text-gradient-gold md:text-xl"
      >
        Misri, I will visit every one of those temples — and the first prayer
        from each one will be your name. 🙏
      </motion.p>
    </div>
  );
}

const DEDICATE: { title: string; movie: string; line: string; url?: string }[] = [
  {
    title: "Inkem Inkem Inkem Kaavaale",
    movie: "Geetha Govindam",
    line: "Inkem inkem inkem kaavaale — nuvvu thappa naaku inkemi kaavaale, Misri?",
  },
  {
    title: "Nee Kannu Neeli Samudram",
    movie: "Uppena",
    line: "Nee kannulalo naa prapancham unnadhi. Adi naaku chaalu, life motham ki.",
  },
  {
    title: "Samajavaragamana",
    movie: "Ala Vaikunthapurramuloo",
    line: "Ninnu first sari chusinappudu naa heart aagipoyindi — ade pata.",
  },
  {
    title: "Manasuloni Marmamu",
    movie: "Sita Ramam",
    line: "Nee abhishekam, nee prayer, nee silent love — anni ee paatalo unnayi.",
  },
  {
    title: "Vachindamma",
    movie: "Geetha Govindam",
    line: "Nuvvu naa life lo vachinappudu — adi 'vachindamma' ane moment.",
  },
  {
    title: "Yenti Yenti",
    movie: "Geetha Govindam",
    line: "Yenti idi? Ninnu premisthunnanu ani naa heart cheppindi — ade idi.",
  },
];

function DedicateSongs() {
  const [playing, setPlaying] = useState<number | null>(null);
  return (
    <div>
      <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-muted-foreground md:text-base">
        Misri — these are the songs I want to dedicate to <em>you</em>, only you.
        Paste any direct audio URL and press play. Each line below is what I'd
        whisper to you with that song.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {DEDICATE.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass rounded-2xl p-5 shadow-glow"
            style={{
              background:
                "radial-gradient(ellipse at top left, oklch(0.3 0.15 30 / 0.35), transparent), oklch(0.16 0.05 320 / 0.55)",
            }}
          >
            <DedicateRow
              index={i}
              song={d}
              isPlaying={playing === i}
              onToggle={() => setPlaying(playing === i ? null : i)}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function DedicateRow({
  index,
  song,
  isPlaying,
  onToggle,
}: {
  index: number;
  song: { title: string; movie: string; line: string };
  isPlaying: boolean;
  onToggle: () => void;
}) {
  const [url, setUrl] = useLocalStorage<string>(`dedicate_url_${index}`, "");
  const [urlInput, setUrlInput] = useState("");
  const ref = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    if (!isPlaying) {
      a.pause();
      a.currentTime = 0;
    }
  }, [isPlaying]);

  return (
    <div className="flex items-start gap-4">
      <button
        onClick={() => {
          if (!url) return;
          onToggle();
          if (!isPlaying) {
            // user-gesture chain kept → play directly
            ref.current?.play().catch(() => undefined);
          }
        }}
        disabled={!url}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow-glow disabled:opacity-40"
        style={{ background: "var(--gradient-gold)" }}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <Pause className="h-5 w-5" fill="currentColor" />
        ) : (
          <Play className="h-5 w-5" fill="currentColor" />
        )}
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-widest text-primary">
          Dedicated · {song.movie}
        </p>
        <h4 className="mt-1 font-serif text-lg font-semibold">{song.title}</h4>
        <p className="mt-2 font-serif text-sm italic leading-relaxed text-rose-300/90 md:text-base">
          “{song.line}”
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const v = urlInput.trim();
            if (!v) return;
            setUrl(v);
            setUrlInput("");
          }}
          className="mt-3 flex items-center gap-1 rounded-full bg-white/10 px-2 py-1"
        >
          <input
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder={url ? "Replace audio URL" : "Paste audio URL (.mp3 / .m4a)"}
            className="flex-1 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-muted-foreground/70"
          />
          <button
            type="submit"
            className="rounded-full px-3 py-1 text-[11px] font-semibold text-primary-foreground"
            style={{ background: "var(--gradient-gold)" }}
          >
            Set
          </button>
        </form>
        {url && (
          <p className="mt-1.5 truncate text-[11px] text-muted-foreground">🔗 {url}</p>
        )}
        {url && (
          <audio
            ref={ref}
            src={url}
            
            onEnded={() => onToggle()}
            preload="metadata"
          />
        )}
      </div>
    </div>
  );
}

function NavBar() {
  // moved below — placeholder
  return _NavBarInnerImpl();
}

const REAL_PHOTOS: { src: string; caption: string; note: string; kind?: "image" | "video" }[] = [
  {
    src: classroomVideo.url,
    kind: "video",
    caption: "Me & Misri — captured together 🎥🤍",
    note: "Aa classroom lo nuvvu silent ga naa kosam teesina ee clip — naa life lo most precious capture. Same frame, same air, same heartbeat — idhe 'us' antey.",
  },
  {
    src: misriSchoolChild.url,
    caption: "Misri — her school days 🎒✨",
    note: "Aa chinni school uniform, aa serious cute look — even back then, nuvvu nee own world lo princess. Naa Misri ki chinnappati nundi ee dignity, ee grace — divine ga undhi. 🤍",
  },
  {
    src: misriChild.url,
    caption: "Misri — the tiny one",
    note: "The same smile, even back then. The world didn't deserve this much sweetness in one frame.",
  },
  {
    src: misriPortrait.url,
    caption: "Plage tee · that smile",
    note: "I look at this photo and my whole chest goes quiet. This is the smile I want to protect for life.",
  },
  {
    src: misriMall.url,
    caption: "Bangalore · under the autumn tree",
    note: "Bangalore became softer the day you walked through it. Every leaf in this frame is jealous of how peaceful you looked.",
  },
  {
    src: juiceBottle.url,
    caption: "The Ayurvedic juice you brought me",
    note: "Kidney stones tho suffer avtunna ani vinappudu — nuvvu ee juice teesukochaavu. Aa care, naa life lo evaru cheyaledhu.",
  },
  {
    src: juiceCaps.url,
    caption: "The capsules for my cold",
    note: "Naaku cold ochinappudu kuda nuvvu ee tablets teesukochaavu. Chinna chinna things — kani naa kosam okkadu kuda alochinche oppukoledhu nee laaga.",
  },
  {
    src: templePic.url,
    caption: "The temple where you prayed for me",
    note: "Nuvvu naa kosam pray chesina aa devudu eppudo oka roju manaki answer istadu. Naa nammakam adi.",
  },
  {
    src: deloitteGift.url,
    caption: "The Deloitte day — your moment",
    note: "Nee dream nijam ayinappudu, naaku naa dream nijam ayinatu undhi. Aa bag, aa keychain — anni naa heart lo dochukunna.",
  },
  {
    src: misriChicken.url,
    caption: "At the function — eating chicken 😋🤣",
    note: "That tiny laugh, that bite — you didn't even know I'd remember this frame for life. Naa Misri ki appetite kuda chala cute ga untundhi. 🍗❤",
  },
  {
    src: misriChanviSelfie.url,
    caption: "Misri & Chanvi — Sunday cuteness 🤍",
    note: "Anytime I feel low, I open this. Chanvi-tho nuvvu unna ee selfie chusthe — naa heart automatic ga peace lo padipothundhi.",
  },
  {
    src: misriBabyLove.url,
    caption: "With Chanvi's little brother 👶💞",
    note: "Chanvi thammudu-tho nuvvu — aa care, aa cheek-hold, aa smile. Pillalu-tho nuvvu unnappudu, naake ardhamavutundi — nuvvu future lo emi unde talli avutavo. Pure, soft, divine. 🤍",
  },
  {
    src: misriPpt1.url,
    caption: "Presenting AWS IAM · in front of me 🎤",
    note: "Naa kallaa mundu nuvvu confident ga PPT explain chesinappudu — naa heart full proud feel ayindi. Aa moment lo nenu silent ga chusthunna, but lopala 'idhi naa Misri' ani garvanga unna.",
  },
  {
    src: misriPpt2.url,
    caption: "Mid-presentation · those expressive hands ✋✨",
    note: "Chethulu move chesthu, eyes focused, voice clear — adi naa favourite version of you. Knowledge-tho cheppe Misri. I could watch this on loop. 💼❤",
  },
  {
    src: misriDeloitteLaugh.url,
    caption: "Deloitte office · laughing her heart out 😄💛",
    note: "Ee photo lo nuvvu navvina aa navvu chusi naake breath ade ayindi. Office lo nuvvu enta happy ga unnavo — adi naaku biggest peace. Naa Misri ila navvuthune undali, jeevitam antha. 🫶",
  },
  {
    src: misriDscHostel.url,
    caption: "Rajahmundry hostel · DIET prep 📚",
    note: "Hostel room, DIET books, nee dream kosam nuvvu chesina aa kashtam — adi naaku kuda motivation. Nuvvu fight chesthunte, nenu kuda silent ga pray chesa.",
  },
  {
    src: misriFestival.url,
    caption: "Festival vibes · home aangan 🪔",
    note: "Muggu, dupatta, aa pakka pakka smile — Misri inti dagger nilabadithe ee ila untundi. Pure, simple, divine.",
  },
];

const NEW_HIGHLIGHTS: { kind: "image" | "video"; src: string; eyebrow: string; title: string; caption: string }[] = [
  { kind: "image", src: newPhoto1Chicken.url, eyebrow: "Photo 1 · At the function", title: "Misri eating chicken 😋🍗", caption: "Aa chinna bite, aa cute focus — naa Misri ki appetite kuda divine ga untundhi." },
  { kind: "video", src: newPhoto2ChanviReel.url, eyebrow: "Photo 2 · Reel with Chanvi", title: "Chanvi & Misri — best-friend reel 🎬🤍", caption: "Aa giggles, aa sync — chusthe enni saarlu chusina inkokasari chudali anipistundhi." },
  { kind: "video", src: newPhoto3Classroom.url, eyebrow: "Photo 3 · Captured by her", title: "Her classroom · the video she shot 🎥📚", caption: "Nuvvu nee classroom ni capture chesina aa frame — naaku nee world ni chupinchina mokka window." },
  { kind: "video", src: newPhoto4ChanviMisritha.url, eyebrow: "Photo 4 · Cousin love", title: "How Chanvi loves Misritha 👯‍♀️💞", caption: "Cousin kaadu, soul-sister. Ee bond chuste love anedhi inka pure ga undhi anipistundhi." },
  { kind: "image", src: newPhoto5Deloitte.url, eyebrow: "Photo 5 · Deloitte office", title: "Her Deloitte office day 💼✨", caption: "Nee dream office lo nuvvu — aa frame chustunna prati saari, naa heart silent ga proud feel avtundhi." },
  { kind: "image", src: newPhoto6Diet.url, eyebrow: "Photo 6 · DIET Rajahmundry", title: "DIET · Rajahmundry days 📖🏫", caption: "Nuvvu fight chesina aa rojulu — ee gadi gadiloo nee hard work, nee patience daagi undi." },
  { kind: "video", src: newPhoto7NewYear.url, eyebrow: "Photo 7 · New Year reel", title: "Her New Year reel 🎆💫", caption: "Color, smile, vibe — antha okate frame lo. Replay this and tell me you don't smile." },
  { kind: "video", src: classroomVideo.url, eyebrow: "Bonus · Us together", title: "Me & Misri — captured together 🎥🤍", caption: "Same air, same frame, same heartbeat. Aa silent capture — idhe naa life lo most precious 'us' moment." },
  { kind: "video", src: misriVideo1.url, eyebrow: "Little moment · 1", title: "Her tiny clip · 1 🎥", caption: "Chinna chinna clips — kani lopala manaa entire prema undi." },
  { kind: "video", src: misriVideo2.url, eyebrow: "Little moment · 2", title: "She captured my walking style 🚶‍♂️", caption: "Classroom lo silent ga nuvvu naa walking record chesav — adi naa life lo biggest compliment." },
  { kind: "video", src: misriVideo3.url, eyebrow: "Little moment · 3", title: "Her tiny clip · 3 🎥", caption: "Replay these — and feel what I feel every single day." },
  { kind: "video", src: misriWalkingClassroom.url, eyebrow: "Bonus · New Year reel", title: "Her New Year reel 🎆💫", caption: "Aa vibe, aa smile, aa color — replay this and you'll smile every single time." },
  // Every real photo memory, surfaced here so nothing stays hidden.
  ...REAL_PHOTOS.map((p, i) => ({
    kind: (p.kind === "video" ? "video" : "image") as "image" | "video",
    src: p.src,
    eyebrow: `Memory · ${String(i + 1).padStart(2, "0")}`,
    title: p.caption,
    caption: p.note,
  })),
  // Every abhishekam clip — her prayers for me.
  ...ABHISHEKAM_VIDEOS.map((v, i) => ({
    kind: "video" as const,
    src: v.src,
    eyebrow: `Abhishekam · clip ${i + 1}`,
    title: "Her prayer for my health 🛕🤍",
    caption: "Aa temple lo nuvvu naa kosam pray chesinappudu — devudu silent ga vinna. Naa nammakam adi.",
  })),
];

function RealMemories() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div>
      <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-muted-foreground md:text-base">
        Real moments. Real photos. Real proof that you walked through my life.
      </p>

      <div className="mb-10 grid gap-4 md:grid-cols-2">
        {NEW_HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass overflow-hidden rounded-2xl shadow-glow"
          >
            <div className="border-b border-white/10 px-4 py-2 text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary">{h.eyebrow}</p>
              <h4 className="mt-1 font-serif text-base text-gradient-gold md:text-lg">{h.title}</h4>
            </div>
            {h.kind === "image" ? (
              <img src={h.src} alt={h.title} loading="lazy" className="aspect-video w-full bg-black object-contain" />
            ) : (
              <video src={`${h.src}#t=0.5`} controls playsInline preload="metadata" muted className="aspect-video w-full bg-black object-contain" />
            )}
            <p className="px-4 py-3 text-center text-xs italic text-rose-300/90 md:text-sm">{h.caption}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass mx-auto mb-8 max-w-2xl overflow-hidden rounded-3xl shadow-glow"
      >
        <div className="border-b border-white/10 px-5 py-3 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Her abhishekam · for my health 🛕</p>
          <h4 className="mt-1 font-serif text-lg text-gradient-gold">Misri's prayer for me — straight from the temple 🤍✨</h4>
        </div>
        <img
          src={abhishekamTemple.url}
          alt="Temple where Misri prayed for my health"
          loading="lazy"
          className="aspect-video w-full bg-black object-cover"
        />
        <p className="px-5 py-3 text-center text-sm italic text-rose-300/90">
          Aa temple lo nuvvu naa kosam pray chesinappudu — devudu silent ga vinna. Naa nammakam adi. 🛕🤍
        </p>
      </motion.div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {REAL_PHOTOS.map((p, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            onClick={() => setActive(i)}
            className="glass group relative overflow-hidden rounded-2xl text-left"
          >
            <div className="relative aspect-square overflow-hidden bg-black">
              {p.kind === "video" ? (
                <video
                  src={p.src}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-110"
                />
              ) : (
                <img
                  src={p.src}
                  alt={p.caption}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-700 group-hover:scale-105"
                />
              )}
              {p.kind === "video" && (
                <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] uppercase tracking-widest text-amber-200">▶ Video</span>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3">
              <p className="font-serif text-sm font-semibold text-white">
                {p.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl p-4 shadow-glow"
            >
              {REAL_PHOTOS[active].kind === "video" ? (
                <video
                  src={REAL_PHOTOS[active].src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[60vh] w-full rounded-2xl bg-black object-contain"
                />
              ) : (
                <img
                  src={REAL_PHOTOS[active].src}
                  alt={REAL_PHOTOS[active].caption}
                  className="max-h-[60vh] w-full rounded-2xl object-contain"
                />
              )}
              <div className="mt-4 px-2">
                <p className="text-xs uppercase tracking-widest text-primary">
                  {REAL_PHOTOS[active].caption}
                </p>
                <p className="mt-2 font-serif text-base leading-relaxed text-rose-300/90 md:text-lg">
                  {REAL_PHOTOS[active].note}
                </p>
              </div>
              <button
                onClick={() => setActive(null)}
                className="absolute right-3 top-3 rounded-full bg-black/40 p-2 text-white backdrop-blur hover:bg-black/60"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HerBirthdayWish() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <p className="text-center text-sm italic text-rose-300/90">
        Her words on my birthday — every line lives inside my chest.
      </p>
      {[
        {
          from: "her",
          text: "Nadhi first wish kakapothe parledhu kani okavela naadhe first wish ayyi mek good jargithe okay, but kakapothe nannu eppudu tittukokandi 🥺",
        },
        {
          from: "her",
          text: "Once again Happy Birthday nd All the best sir 👍.. Hope you will get good position in your future 👍… Be Happy nd take care of your health, bye Sir 🙂 ❤",
        },
        {
          from: "me",
          text: "Thank you so much for your valuable wishes 🥳😍😇🎉☺️ u r the first wish for me 😘❤❤❤",
        },
        { from: "her", text: "🙂🙂" },
        { from: "me", text: "Misri enti ra ippudu kuda… 🙁 'Sir' aa?" },
        { from: "her", text: "Emledhu Sir, enjoy your day 🎉 🤗 Bye" },
        { from: "me", text: "Plz 🙂 Akka adigindi Misritha wish chesinda ani — haa, msg chesindi, call cheisndi ani…" },
        { from: "her", text: "Pls endku sir" },
        { from: "me", text: "Em ledu" },
        {
          from: "her",
          text: "Today is ur day, enjoy however u like 🤗",
        },
        { from: "me", text: "Sare 😊" },
        { from: "her", text: "Bye" },
        { from: "me", text: "Bye. Padukunnava?" },
        { from: "her", text: "Ledhu" },
        { from: "me", text: "Ye?" },
        { from: "her", text: "Nidra ravatledhu" },
        { from: "me", text: "Nduku 🥲" },
        { from: "her", text: "Emo" },
        { from: "me", text: "Emo Emma's… ente." },
      ].map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ delay: i * 0.06 }}
          className={`flex ${b.from === "me" ? "justify-end" : "justify-start"}`}
        >
          <div
            className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed md:text-base ${
              b.from === "me"
                ? "rounded-br-sm text-primary-foreground shadow-glow"
                : "rounded-bl-sm bg-white/10 text-foreground"
            }`}
            style={b.from === "me" ? { background: "var(--gradient-gold)" } : undefined}
          >
            {b.text}
          </div>
        </motion.div>
      ))}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="pt-4 text-center font-serif text-base italic text-gradient-gold md:text-lg"
      >
        Misri — that "Sir" still lives in my ears. I'd give anything to hear
        "Reddy" from you instead.
      </motion.p>
    </div>
  );
}

function MyPlea() {
  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass rounded-3xl p-7 shadow-glow md:p-10"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.3 0.18 350 / 0.45), transparent), oklch(0.14 0.05 320 / 0.6)",
        }}
      >
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">
            Standing here · with nothing left to hide
          </div>
          <h3 className="mt-2 font-serif text-3xl font-bold text-gradient-gold md:text-4xl">
            My Last Plea, Misri 🕯️
          </h3>
        </div>

        <div className="mt-7 space-y-5 font-serif text-base leading-relaxed md:text-lg">
          <p>
            Misri, nenu nee meeda eppudu enni cheppakuda dependent kaadhu. Naa
            health, naa surgery, naa fights — anni naa responsibility. Kani
            naa heart matram, eppudo nee meda vadhilesa. Adi maatrame nuvvu
            ardham cheskovaali. Nuvvu naa life lo malli vasthe — naa prati
            roju, prati breath, oka festival aipothundhi. 🤍
          </p>
          <p className="border-l-2 border-rose-400/70 pl-4 text-rose-300/95 italic">
            "Naa prema saripoleda?" — aa okka maata, aa okka roju, naa life
            mottam lo deepest regret. Nee prema ennappudu thakkuva kaadhu, Misri.
            Adi naa drushti, naa thappu. Inka ippudu kuda aa maata gurthuku vasthe
            naa kallallo neellu vasthayi.
          </p>
          <p>
            Feb lo nenu Teddy day ki ichina teddy nuvvu dustbin lo
            veseesinappudu — aa rojee naaku ardham ayindi nenu ninnu enta hurt
            chesano. Aa teddy lo naa prema undi. Adi padesinappudu naa heart
            kuda adhe place lo padindi.
          </p>
          <p>
            Recently nuvvu road meeda jaaripoyi leg fracture ayinappudu — naa
            praanam aagipoyindi. Nenu care chesanu, kani nenu kuda accident
            nundi save aythi, health issues tho oka week message cheyaledhu.
            Adi nuvvu ignore ga teesukunnav. Nenu yesterday message chesthe
            reply ichavu — kani aa Misri kaadhu adi. Naaku <em>aa old Misri</em>{" "}
            kavali. 🥺
          </p>
          <motion.p
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border-2 border-amber-300/50 bg-gradient-to-br from-amber-300/15 via-rose-400/10 to-amber-300/15 p-6 text-center font-serif italic shadow-glow md:p-8"
            style={{ backdropFilter: "blur(8px)" }}
          >
            <span className="pointer-events-none absolute -top-10 -left-10 h-40 w-40 rounded-full bg-amber-300/30 blur-3xl" />
            <span className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-rose-400/30 blur-3xl" />
            <span className="relative block text-[10px] uppercase tracking-[0.4em] text-amber-300">Her own words · framed forever</span>
            <span className="relative mt-3 block text-xl text-gradient-gold md:text-2xl leading-relaxed">
              "Nak meeru ardamaynantha mimmalni inkevar ardam cheskoleru." 🤍
            </span>
            <span className="relative mt-3 block text-sm not-italic text-rose-200/90">
              I'm very sure about that too, Misri. Naake ardham aynantha nannu evaru ardham cheskoleru — and naake ardham ayyinattu ninnu kuda evaru ardham cheskoleru.
            </span>
          </motion.p>

          <p className="rounded-2xl bg-white/5 p-4">
            Nuvvu naa life lo vasthe, manaa life chala bagundipothundhi.
            Nuvvu raanu anukunte — adi nee wish. Nenu eppudu ninnu distrub
            cheyanu. Call cheyanu, message cheyanu, oka maata kuda anukokunda
            dooram ga vellipothaanu. <strong className="text-rose-300">Naa
            last breath varaku.</strong> 🙏
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-rose-400/30 bg-rose-400/5 p-4 text-center">
            <p className="text-xs uppercase tracking-widest text-rose-300">If you come back</p>
            <p className="mt-2 font-serif text-base">
              I rebuild this life — louder, brighter, fuller. With you, every breath becomes a celebration. ❤️🔥
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-4 text-center">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">If you don't</p>
            <p className="mt-2 font-serif text-base">
              I disappear. No call, no message, no distraction. I carry you in
              silence — forever.
            </p>
          </div>
        </div>

        <p className="mt-7 text-center font-serif text-lg italic text-gradient-gold md:text-xl">
          Just one word from you, Misri. That's all I'm asking.
        </p>
      </motion.div>
    </div>
  );
}

function MyHeartSide() {
  const beats = [
    {
      title: "Bangalore birthday — that was supposed to be mine 🎂",
      body:
        "Nuvvu naa birthday Bangalore lo celebrate cheyyali ani ready ga unnav. Cake, plan, surprise — anni nuvvu silent ga set chesthunav. Aa same time lo naaku Hyderabad lo offer vacchindi. Nenu return aypoyanu. Aa roju nenu happy ga unna offer ki — kani lopala oka chinna part hurt ayindi, ‘naa Misri set chesina aa birthday miss ayyanu’ ani. 💔",
    },
    {
      title: "Her birthday — Bangalore lo celebrate cheyyali ani naa dream 🎉",
      body:
        "Ee year naa turn. Nee birthday Bangalore lo ne tho celebrate cheyyali, surprise ivvali, candles light cheyyali — anni nenu mind lo ready chesa. Tickets, gift, plan — anni naa heart lo daachi pettanu. Kaani nuvvu leg injure cheskunav. Aa moment naaku akkada undali ane feeling — adi mata lo cheppalenu Misri. Naa plan aapindi aythe, naa care eppudu aapaledhu.",
    },
    {
      title: "Naa kosam nuvvu chesina prayers — naa rusum 🙏",
      body:
        "Kidney stones, cold, tension, fear — nuvvu prati daniki naa kosam temple ki vellav, abhishekam chesav, vrutham unnav. Naa kosam evaru ila feel ayyaru naa life lo? Evaru ledu. Adi nenu eppatiki marachipoolenu.",
    },
    {
      title: "Naa feelings — nuvvu chusi kuda chudaledhu 🥺",
      body:
        "Naa side nundi prema, care, respect, fear of losing you — anni nuvvu chusav. Kaani okka rojo nuvvu maranipoyav. Aa rojo nundi roju roju naa praanam slow ga aagipothundi. Nenu wait chestha — nee oka maata kosam, nee oka chusulu kosam.",
    },
  ];
  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-7 shadow-glow md:p-9"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.32 0.12 0 / 0.45), transparent), oklch(0.16 0.05 320 / 0.55)",
        }}
      >
        <p className="text-center text-xs uppercase tracking-[0.3em] text-primary">
          From my side, fully
        </p>
        <h3 className="mt-2 text-center font-serif text-2xl text-gradient-gold md:text-3xl">
          What I felt. What I planned. What I lost. 💔
        </h3>
        <p className="mt-4 text-center text-sm italic text-rose-300/90 md:text-base">
          Misri, nuvvu naaku taught kaledhu. Nuvvu naake ardham. Idi naa heart side — full, raw, nijam.
        </p>

        <div className="mt-7 space-y-4">
          {beats.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
            >
              <p className="font-serif text-base text-amber-200 md:text-lg">
                {b.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground/85 md:text-base">
                {b.body}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-7 rounded-2xl border border-amber-300/30 bg-amber-300/5 p-4 text-center font-serif text-base italic md:text-lg">
          <span className="text-gradient-gold">
            "Nuvvu naaku taught kaadu Misri — nuvvu naake ardham."
          </span>
          <br />
          <span className="text-xs not-italic uppercase tracking-widest text-muted-foreground">
            — from my heart, only for you.
          </span>
        </p>
      </motion.div>
    </div>
  );
}

function BirthdayPhotoFrame() {
  const [opened, setOpened] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const PHOTOS = [
    meMisri.url,
    misriPortrait.url,
    misriChanviSelfie.url,
    misriBabyLove.url,
    misriChicken.url,
    misriDeloitteLaugh.url,
    misriFestival.url,
    misriChild.url,
    misriSchoolChild.url,
  ];

  const handleDownload = async () => {
    try {
      const html2canvas = (await import("html2canvas")).default;
      if (!frameRef.current) return;
      const canvas = await html2canvas(frameRef.current, { backgroundColor: null, scale: 2, useCORS: true });
      const link = document.createElement("a");
      link.download = "misri-birthday-frame-july-4.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch {
      window.print();
    }
  };

  if (!opened) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="glass relative overflow-hidden rounded-3xl border border-amber-200/30 p-10 shadow-glow"
          style={{
            background:
              "radial-gradient(ellipse at 30% 20%, rgba(244,114,182,0.22), transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(251,191,36,0.18), transparent 60%), linear-gradient(135deg, #1a0b1a, #2b0f24 45%, #120712)",
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${(i * 31) % 100}%`,
                top: `${(i * 47) % 100}%`,
                width: 3 + (i % 3),
                height: 3 + (i % 3),
                background: i % 2 ? "#fde68a" : "#fda4af",
                boxShadow: "0 0 14px currentColor",
                color: i % 2 ? "#fde68a" : "#fda4af",
                opacity: 0.6,
                animation: `sparkle ${1.2 + (i % 5) * 0.3}s ease-in-out ${i * 0.05}s infinite`,
              }}
            />
          ))}
          <Gift className="mx-auto h-16 w-16 text-amber-200" />
          <h3 className="mt-4 font-serif text-3xl text-gradient-gold">Surprise Photo Frame 🎁</h3>
          <p className="mt-3 text-sm text-rose-200/90 md:text-base">
            A handcrafted birthday photo frame is hidden inside. Tap below to unwrap it — sparkles, your photos, my words, all in one frame for July 4. 🎂✨
          </p>
          <button
            onClick={() => setOpened(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-black shadow-glow transition hover:scale-105"
            style={{ background: "var(--gradient-gold)" }}
          >
            <Sparkles className="h-4 w-4" /> Open My Surprise Frame
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        ref={frameRef}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[2rem] border-4 border-double border-amber-300/60 p-6 shadow-glow"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(244,114,182,0.28), transparent 55%), radial-gradient(ellipse at 80% 90%, rgba(251,191,36,0.22), transparent 55%), linear-gradient(160deg, #2a0a1c, #1a0613 50%, #0a0410)",
        }}
      >
        {Array.from({ length: 80 }).map((_, i) => (
          <span
            key={i}
            className="pointer-events-none absolute rounded-full"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              width: 2 + (i % 4),
              height: 2 + (i % 4),
              background: i % 3 === 0 ? "#fde68a" : i % 3 === 1 ? "#fda4af" : "#fff",
              boxShadow: "0 0 12px currentColor",
              color: i % 3 === 0 ? "#fde68a" : i % 3 === 1 ? "#fda4af" : "#fff",
              opacity: 0.6 + (i % 4) * 0.1,
              animation: `sparkle ${1 + (i % 5) * 0.3}s ease-in-out ${i * 0.04}s infinite`,
            }}
          />
        ))}

        <div className="relative z-10 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-amber-200/90">January 2024 — and every year after</p>
          <h3 className="mt-2 font-serif text-3xl font-bold text-gradient-gold md:text-5xl">
            Happy Birthday, Misri 🎂
          </h3>
          <div className="mx-auto mt-3 inline-block rounded-full border border-amber-300/50 bg-amber-300/10 px-5 py-1.5 text-sm font-semibold text-amber-100">
            ⭐ July 4 · Her Day ⭐
          </div>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-3 gap-3">
          {PHOTOS.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.7, rotate: i % 2 ? 5 : -5 }}
              animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 3 : -3 }}
              transition={{ delay: i * 0.08, type: "spring", stiffness: 120 }}
              className="overflow-hidden rounded-lg bg-amber-50 p-1.5 shadow-2xl"
            >
              <img
                src={src}
                alt={`Misri memory ${i + 1}`}
                crossOrigin="anonymous"
                className="aspect-square w-full rounded object-cover"
              />
            </motion.div>
          ))}
        </div>

        <div className="relative z-10 mt-6 rounded-2xl border border-amber-200/30 bg-black/40 p-5 text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-rose-200/80">From Reddy · her boyfriend 💞</p>
          <p className="mt-2 font-serif text-base italic text-amber-100 md:text-lg">
            "Naa life lo prati birthday cake meeda nee peru raasi, prati candle blow chesinappudu nee kosame wish chesta. You're my forever wish, Misri. 🤍🎂"
          </p>
          <p className="mt-3 font-serif text-sm text-rose-200/90">
            ❤ Happy Birthday to my dear Misri — may God grant you a long life, success, and all the happiness you deserve. ❤
          </p>
        </div>
      </motion.div>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={handleDownload}
          className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-black shadow-glow transition hover:scale-105"
          style={{ background: "var(--gradient-gold)" }}
        >
          <Download className="h-4 w-4" /> Download Frame
        </button>
        <button
          onClick={() => setOpened(false)}
          className="rounded-full bg-white/10 px-5 py-3 text-xs text-amber-100 hover:bg-white/20"
        >
          Close Surprise
        </button>
      </div>
    </div>
  );
}

// VK Craft Creations–style birthday collage frame for Misri.
function CraftCollageFrame() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [downloadingFormat, setDownloadingFormat] = useState<"png" | "jpg" | "jpeg" | null>(null);

  // 17 portrait-ish photos for the gold grid (top: 3, then 4, then 4, then 5 bottom = 16, plus 1 hero variant)
  const grid = [
    misriPortrait.url,
    misriFestival.url,
    misriDeloitteLaugh.url,
    meMisri.url,
    misriChanviSelfie.url,
    misriBabyLove.url,
    misriPpt1.url,
    misriPpt2.url,
    misriChicken.url,
    misriDeloitteDay1.url,
    misriDscHostel.url,
    newPhoto5Deloitte.url,
    newPhoto6Diet.url,
    newPhoto1Chicken.url,
    misriMall.url,
    misriChild.url,
    abhishekamPic1.url,
  ];

  const download = async (format: "png" | "jpg" | "jpeg") => {
    if (downloadingFormat || !frameRef.current) return;

    setDownloadingFormat(format);
    try {
      const canvas = document.createElement("canvas");
      // A4 portrait at a print-friendly 150 DPI. The export uses the same
      // composition as the frame above instead of recreating a different,
      // shortened version of it.
      canvas.width = 1240;
      canvas.height = 1754;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas is unavailable.");

      await document.fonts.ready;
      const renderedImages = Array.from(frameRef.current.querySelectorAll<HTMLImageElement>("img"));
      const loadPhoto = (image: HTMLImageElement) => new Promise<HTMLImageElement | null>((resolve) => {
        if (image.complete && image.naturalWidth > 0) {
          resolve(image);
          return;
        }
        const finish = () => resolve(image.naturalWidth > 0 ? image : null);
        image.addEventListener("load", finish, { once: true });
        image.addEventListener("error", finish, { once: true });
        window.setTimeout(finish, 10000);
      });
      // The first 16 images are the colour photo grid; the final 3 are the
      // visible black-and-white strip. Reusing the rendered images keeps the
      // export on the same asset URLs that the visitor can already see.
      const renderedPhotos = await Promise.all(renderedImages.map(loadPhoto));
      const photos = renderedPhotos.slice(0, 16);
      const timelessPhotos = renderedPhotos.slice(16, 19);

      const background = ctx.createRadialGradient(600, 300, 40, 600, 850, 1100);
      background.addColorStop(0, "#1d160d");
      background.addColorStop(0.42, "#090807");
      background.addColorStop(1, "#020202");
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#050505";
      ctx.lineWidth = 34;
      ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
      ctx.strokeStyle = "#d4aa50";
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);
      ctx.strokeStyle = "#6f511d";
      ctx.lineWidth = 2;
      ctx.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);

      for (let i = 0; i < 76; i += 1) {
        ctx.globalAlpha = 0.25 + (i % 4) * 0.14;
        ctx.fillStyle = i % 3 === 0 ? "#f8de83" : i % 3 === 1 ? "#ef9bac" : "#ffffff";
        ctx.beginPath();
        ctx.arc(55 + ((i * 137) % 1130), 55 + ((i * 211) % 1640), 1.5 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const centerText = (text: string, x: number, y: number) => ctx.fillText(text, x, y);
      const wrapText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number) => {
        const words = text.split(" ");
        let line = "";
        let lineY = y;
        words.forEach((word, index) => {
          const next = line ? `${line} ${word}` : word;
          if (ctx.measureText(next).width > maxWidth && line) {
            ctx.fillText(line, x, lineY);
            line = word;
            lineY += lineHeight;
          } else {
            line = next;
          }
          if (index === words.length - 1 && line) ctx.fillText(line, x, lineY);
        });
        return lineY;
      };

      ctx.textAlign = "center";
      ctx.fillStyle = "#f3d475";
      ctx.font = "italic 700 64px 'Great Vibes', Georgia";
      centerText("July ♡", 250, 125);
      ctx.fillStyle = "#f4e6bd";
      ctx.font = "700 20px Georgia";
      centerText("HER BEAUTIFUL DAY", 250, 165);

      const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
      ctx.font = "700 14px Arial";
      weekdays.forEach((day, index) => {
        ctx.fillStyle = index === 0 ? "#ef718d" : "#eadcae";
        centerText(day, 92 + index * 52, 205);
      });
      ctx.font = "17px Arial";
      for (let day = 1; day <= 31; day += 1) {
        const cell = day + 2;
        const x = 92 + (cell % 7) * 52;
        const y = 242 + Math.floor(cell / 7) * 34;
        if (day === 4) {
          ctx.fillStyle = "#d62f59";
          ctx.beginPath();
          ctx.arc(x, y - 6, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 17px Arial";
        } else {
          ctx.fillStyle = "#f5edd6";
          ctx.font = "17px Arial";
        }
        centerText(String(day), x, y);
      }

      ctx.fillStyle = "#f7e7bc";
      ctx.font = "italic 29px Georgia";
      centerText("You are", 730, 115);
      ctx.font = "italic 700 42px 'Great Vibes', Georgia";
      ctx.fillStyle = "#e8bd55";
      centerText("Beautiful", 730, 155);
      ctx.font = "italic 24px Georgia";
      ctx.fillStyle = "#f7e7bc";
      centerText("for who you are,", 730, 185);
      ctx.fillStyle = "#e8bd55";
      ctx.font = "italic 700 42px 'Great Vibes', Georgia";
      centerText("Brilliant", 730, 225);
      ctx.fillStyle = "#f7e7bc";
      ctx.font = "italic 24px Georgia";
      centerText("for your mind,", 730, 255);
      ctx.fillStyle = "#e8bd55";
      ctx.font = "italic 700 42px 'Great Vibes', Georgia";
      centerText("Loved", 730, 295);
      ctx.fillStyle = "#f7e7bc";
      ctx.font = "italic 24px Georgia";
      centerText("for your heart.", 730, 325);
      ctx.fillStyle = "#ec7696";
      ctx.font = "46px Georgia";
      centerText("♡", 730, 375);

      // Small dreamcatcher motif from the on-page top-right decoration.
      ctx.strokeStyle = "#d4af50";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(1060, 175, 54, 0, Math.PI * 2);
      ctx.arc(1060, 175, 43, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 10; i += 1) {
        const angle = (i / 10) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(1060, 175);
        ctx.lineTo(1060 + Math.cos(angle) * 50, 175 + Math.sin(angle) * 50);
        ctx.stroke();
      }
      [1028, 1060, 1092].forEach((x, i) => {
        ctx.beginPath();
        ctx.moveTo(x, 230);
        ctx.lineTo(x, 300 + i * 18);
        ctx.stroke();
      });

      const drawPhoto = (image: HTMLImageElement | null, x: number, y: number, width: number, height: number, monochrome = false) => {
        ctx.fillStyle = "#d8ad4a";
        ctx.fillRect(x - 5, y - 5, width + 10, height + 10);
        ctx.fillStyle = "#050505";
        ctx.fillRect(x - 2, y - 2, width + 4, height + 4);
        if (!image) {
          ctx.fillStyle = "#261c12";
          ctx.fillRect(x, y, width, height);
          ctx.fillStyle = "#e7c86a";
          ctx.font = "700 24px Georgia";
          centerText("Misri", x + width / 2, y + height / 2);
          return;
        }
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
        const sourceWidth = width / scale;
        const sourceHeight = height / scale;
        ctx.save();
        if (monochrome) ctx.filter = "grayscale(1) contrast(1.05) brightness(0.98)";
        ctx.drawImage(image, (image.naturalWidth - sourceWidth) / 2, 0, sourceWidth, sourceHeight, x, y, width, height);
        ctx.restore();
      };

      // The visible middle card and its three-photo strip.
      ctx.fillStyle = "rgba(0,0,0,0.78)";
      ctx.strokeStyle = "rgba(212,170,80,0.75)";
      ctx.lineWidth = 2;
      ctx.fillRect(70, 410, 330, 188);
      ctx.strokeRect(70, 410, 330, 188);
      ctx.textAlign = "center";
      ctx.fillStyle = "#f1d273";
      ctx.font = "italic 700 34px 'Great Vibes', Georgia";
      centerText("Never", 235, 450);
      ctx.fillStyle = "#fff7e5";
      ctx.font = "16px Georgia";
      wrapText("stop believing in yourself, because you are capable of amazing things.", 235, 480, 285, 22);
      ctx.font = "italic 15px Georgia";
      wrapText("Keep shining, keep smiling and never stop being you. ♡", 235, 550, 285, 22);

      const topPhotoWidth = 205;
      [0, 1, 2].forEach((index) => drawPhoto(photos[index] ?? null, 435 + index * 240, 410, topPhotoWidth, 170));

      // Four rows from the visible frame: 4 + 4 + 5 photos, plus the first 3 above.
      const rowFourWidth = 235;
      [3, 7].forEach((start, row) => {
        for (let column = 0; column < 4; column += 1) {
          drawPhoto(photos[start + column] ?? null, 70 + column * 280, 615 + row * 205, rowFourWidth, 165);
        }
      });
      for (let column = 0; column < 5; column += 1) {
        drawPhoto(photos[11 + column] ?? null, 70 + column * 222, 1025, 185, 145);
      }

      // This strip was missing from the old exporter, even though it is part
      // of the visible frame.
      ctx.fillStyle = "#d8ad4a";
      ctx.font = "14px 'Great Vibes', Georgia";
      centerText("~ Timeless · Black & White ~", 620, 1205);
      ctx.fillStyle = "#0a0a0a";
      ctx.fillRect(70, 1225, 1100, 260);
      ctx.strokeStyle = "#f5f5f5";
      ctx.lineWidth = 4;
      ctx.strokeRect(70, 1225, 1100, 260);
      [0, 1, 2].forEach((index) => {
        drawPhoto(timelessPhotos[index] ?? photos[[0, 3, 6][index]] ?? null, 105 + index * 365, 1260, 300, 185, true);
        ctx.fillStyle = "#ffffff";
        ctx.font = "italic 17px 'Great Vibes', Georgia";
        centerText(["Grace", "Us", "Bliss"][index], 255 + index * 365, 1470);
      });
      ctx.fillStyle = "#f3d8df";
      ctx.font = "italic 16px Georgia";
      centerText("Some moments look most beautiful in black & white — pure, timeless, forever.", 620, 1515);

      ctx.fillStyle = "#f1d273";
      ctx.font = "italic 700 39px 'Great Vibes', Georgia";
      centerText("Happy Birthday ♡", 620, 1580);
      ctx.fillStyle = "#ed9cad";
      ctx.font = "italic 700 46px 'Great Vibes', Georgia";
      centerText("Misritha Jyothi Pothabathula", 620, 1630);
      ctx.fillStyle = "#fff4df";
      ctx.font = "15px Georgia";
      wrapText("You are not just a year older, you are a year better, stronger and more beautiful than ever.", 620, 1665, 1030, 22);
      ctx.fillStyle = "#ed9cad";
      ctx.font = "italic 14px Georgia";
      centerText("Keep dreaming, keep achieving and keep inspiring everyone around you. The world is so lucky to have you in it. ♡", 620, 1715);

      const mimeType = format === "png" ? "image/png" : "image/jpeg";
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mimeType, 0.95));
      if (!blob) throw new Error("The frame image could not be created.");

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `misritha-craft-birthday-frame-july-4.${format}`;
      link.href = url;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (error) {
      console.error("Unable to download the birthday frame", error);
      window.alert("Download could not start. Please allow downloads for this site and try once more.");
    } finally {
      setDownloadingFormat(null);
    }
  };

  const goldBorder =
    "p-[3px] rounded-md bg-[linear-gradient(135deg,#f7e189,#c9962a_45%,#f3d271_75%,#7a5418)] shadow-[0_4px_14px_rgba(0,0,0,0.6)]";

  return (
    <div className="mx-auto max-w-3xl">
      <div
        ref={frameRef}
        className="relative overflow-hidden rounded-[8px] border-[14px] border-black p-5 md:p-7"
        style={{
          background:
            "radial-gradient(ellipse at 20% 12%, rgba(255,215,128,0.10), transparent 55%), radial-gradient(ellipse at 80% 90%, rgba(255,180,200,0.06), transparent 60%), #050505",
        }}
      >
        {/* gold inner border */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-2 rounded-[6px]"
          style={{ boxShadow: "inset 0 0 0 2px rgba(212,170,80,0.55), inset 0 0 0 4px rgba(0,0,0,0.9), inset 0 0 0 5px rgba(212,170,80,0.35)" }}
        />

        {/* sparkle stars (decorative, pure CSS) */}
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="pointer-events-none absolute text-amber-200"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              fontSize: 6 + (i % 4) * 2,
              opacity: 0.35 + (i % 4) * 0.15,
              textShadow: "0 0 6px #fde68a",
            }}
          >
            ✦
          </span>
        ))}

        {/* TOP ROW · calendar + quote + dreamcatcher */}
        <div className="relative grid grid-cols-12 gap-3">
          {/* July calendar */}
          <div className="col-span-5 text-amber-100">
            <p
              className="text-center font-serif text-3xl md:text-4xl"
              style={{
                fontFamily: "'Great Vibes', 'Allura', cursive",
                background: "linear-gradient(180deg,#f8e29a,#c79a35)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "0 0 18px rgba(247,213,108,0.35)",
              }}
            >
              July <span className="text-rose-300">♡</span>
            </p>
            <div className="mt-2 grid grid-cols-7 gap-[2px] text-center text-[10px] md:text-[11px]">
              {["SUN","MON","TUE","WED","THU","FRI","SAT"].map((d, i) => (
                <div key={d} className={`font-bold ${i === 0 ? "text-rose-400" : "text-amber-100/85"}`}>{d}</div>
              ))}
              {/* July 1 2026 is Wednesday → 3 leading blanks */}
              {Array.from({ length: 3 }).map((_, i) => <div key={`b-${i}`} />)}
              {Array.from({ length: 31 }).map((_, i) => {
                const day = i + 1;
                if (day === 4) {
                  return (
                    <div key={day} className="relative flex items-center justify-center">
                      <span className="absolute text-rose-500" style={{ fontSize: 22, lineHeight: 1 }}>❤</span>
                      <span className="relative font-bold text-white">{day}</span>
                    </div>
                  );
                }
                return <div key={day} className="text-amber-50/90">{day}</div>;
              })}
            </div>
          </div>

          {/* quote */}
          <div className="col-span-4 text-center text-[11px] leading-snug text-amber-50/95 md:text-[13px]">
            <p>You are</p>
            <p className="font-serif italic text-amber-200" style={{ fontSize: "1.4em" }}>Beautiful</p>
            <p>for who you are,</p>
            <p className="font-serif italic text-amber-200" style={{ fontSize: "1.4em" }}>Brilliant</p>
            <p>for your mind,</p>
            <p>And <span className="font-serif italic text-amber-200" style={{ fontSize: "1.3em" }}>Loved</span> <span className="text-rose-300">♡</span></p>
            <p>for your heart.</p>
            <p className="mt-1 text-2xl text-rose-400" style={{ textShadow: "0 0 10px rgba(244,114,182,0.7)" }}>♡</p>
          </div>

          {/* dreamcatcher */}
          <div className="col-span-3 flex justify-center text-amber-300" aria-hidden>
            <svg viewBox="0 0 120 180" className="h-28 w-auto md:h-36" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="60" cy="55" r="40" stroke="#e6c45a" />
              <circle cx="60" cy="55" r="32" stroke="#e6c45a" opacity="0.65" />
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i / 12) * Math.PI * 2;
                return <line key={i} x1="60" y1="55" x2={60 + Math.cos(a) * 38} y2={55 + Math.sin(a) * 38} stroke="#d4af50" opacity="0.55" />;
              })}
              {/* hanging feathers */}
              {[40, 60, 80].map((x, i) => (
                <g key={i}>
                  <line x1={x} y1="95" x2={x} y2={140 + i * 8} stroke="#d4af50" />
                  <path d={`M${x - 5} ${145 + i * 8} q5 10 10 0 q-5 18 -10 0 z`} fill="#e6c45a" />
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* MIDDLE: quote card + top photo strip */}
        <div className="mt-3 grid grid-cols-12 gap-3">
          {/* Never stop believing card */}
          <div className="col-span-4 self-start rounded-md border border-amber-300/40 bg-black/70 p-3 text-center text-[10px] leading-snug text-amber-50/95 md:text-[11px]">
            <p className="font-serif text-2xl italic text-amber-200">Never</p>
            <p>stop believing in yourself, because you are capable of amazing things.</p>
            <p className="mt-1">
              Keep <span className="font-serif italic text-rose-300">shining</span>, keep smiling and never stop being you. <span className="text-rose-400">♡</span>
            </p>
          </div>

          {/* top 3 photos */}
          <div className="col-span-8 grid grid-cols-3 gap-2">
            {grid.slice(0, 3).map((src, i) => (
              <div key={i} className={goldBorder}>
                <div className="overflow-hidden rounded-[3px] bg-black">
                  <img src={src} alt="Misri" crossOrigin="anonymous" className="aspect-[4/5] w-full object-cover object-top" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 cols row */}
        <div className="mt-2 grid grid-cols-4 gap-2">
          {grid.slice(3, 7).map((src, i) => (
            <div key={i} className={goldBorder}>
              <div className="overflow-hidden rounded-[3px] bg-black">
                <img src={src} alt="Misri" crossOrigin="anonymous" className="aspect-[4/5] w-full object-cover object-top" />
              </div>
            </div>
          ))}
        </div>

        {/* 4 cols row */}
        <div className="mt-2 grid grid-cols-4 gap-2">
          {grid.slice(7, 11).map((src, i) => (
            <div key={i} className={goldBorder}>
              <div className="overflow-hidden rounded-[3px] bg-black">
                <img src={src} alt="Misri" crossOrigin="anonymous" className="aspect-[4/5] w-full object-cover object-top" />
              </div>
            </div>
          ))}
        </div>

        {/* 5 cols bottom row */}
        <div className="mt-2 grid grid-cols-5 gap-2">
          {grid.slice(11, 16).map((src, i) => (
            <div key={i} className={goldBorder}>
              <div className="overflow-hidden rounded-[3px] bg-black">
                <img src={src} alt="Misri" crossOrigin="anonymous" className="aspect-[4/5] w-full object-cover object-top" />
              </div>
            </div>
          ))}
        </div>

        {/* Black & White vintage strip — classic timeless frame */}
        <div className="relative mt-4">
          <p
            className="mb-2 text-center text-[10px] uppercase tracking-[0.5em] text-amber-100/80"
            style={{ fontFamily: "'Great Vibes', cursive", letterSpacing: "0.35em", fontSize: 14 }}
          >
            ~ Timeless · Black & White ~
          </p>
          <div className="grid grid-cols-3 gap-3 rounded-md border-[3px] border-white/85 bg-[#0a0a0a] p-3 shadow-[0_4px_18px_rgba(0,0,0,0.7)]">
            {[misriPortrait.url, meMisri.url, misriFestival.url].map((src, i) => (
              <div
                key={i}
                className="relative overflow-hidden rounded-[2px] border-[2px] border-white/90 bg-black p-[3px] shadow-[0_2px_10px_rgba(255,255,255,0.08)]"
                style={{ transform: `rotate(${(i - 1) * 1.2}deg)` }}
              >
                <img
                  src={src}
                  alt="Misri · B&W"
                  crossOrigin="anonymous"
                  className="aspect-[4/5] w-full object-cover object-top"
                  style={{ filter: "grayscale(100%) contrast(1.05) brightness(0.98)" }}
                />
                <p
                  className="mt-1 text-center text-[9px] italic text-white/85"
                  style={{ fontFamily: "'Great Vibes', cursive", fontSize: 12 }}
                >
                  {["Grace", "Us", "Bliss"][i]}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[10px] italic text-rose-200/80">
            Some moments look most beautiful in black & white — pure, timeless, forever.
          </p>
        </div>



        {/* floral corners */}
        <div className="pointer-events-none absolute left-1 bottom-20 text-5xl" aria-hidden>🌸</div>
        <div className="pointer-events-none absolute right-1 bottom-20 text-5xl" aria-hidden>🌹</div>
        <div className="pointer-events-none absolute left-2 bottom-1 text-4xl" aria-hidden>🌷</div>
        <div className="pointer-events-none absolute right-2 bottom-1 text-4xl" aria-hidden>💐</div>

        {/* Title */}
        <div className="relative mt-5 text-center">
          <p
            className="font-serif text-2xl md:text-4xl"
            style={{
              fontFamily: "'Great Vibes', 'Allura', cursive",
              background: "linear-gradient(180deg,#f8e29a,#c79a35)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 14px rgba(247,213,108,0.35)",
            }}
          >
            Happy Birthday <span className="text-rose-300">♡</span>
          </p>
          <p
            className="mt-1 text-3xl md:text-5xl"
            style={{
              fontFamily: "'Great Vibes', 'Allura', cursive",
              background: "linear-gradient(180deg,#ffb6c1,#d63384)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 18px rgba(244,114,182,0.45)",
            }}
          >
            Misritha Jyothi Pothabathula
          </p>
          <p className="mt-3 text-[11px] leading-relaxed text-amber-50/95 md:text-[13px]">
            You are not just a year older,
            <br />
            you are a year better, stronger and more beautiful than ever.
            <br />
            <span className="italic text-rose-300">Keep dreaming, keep achieving and keep inspiring everyone around you.</span>
            <br />
            The world is so lucky to have you in it. <span className="text-rose-400">♡</span>
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {(["png", "jpg", "jpeg"] as const).map((format) => (
          <button
            key={format}
            onClick={() => download(format)}
            disabled={Boolean(downloadingFormat)}
            aria-busy={downloadingFormat === format}
            className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-xs font-semibold uppercase tracking-wide text-black shadow-glow transition hover:scale-105 disabled:cursor-wait disabled:opacity-70 md:px-5 md:text-sm"
            style={{ background: "var(--gradient-gold)" }}
          >
            <Download className="h-4 w-4" />
            {downloadingFormat === format ? "Preparing…" : `Download ${format.toUpperCase()}`}
          </button>
        ))}
      </div>
    </div>
  );
}



function ForeverConfession() {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="mx-auto max-w-2xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass relative overflow-hidden rounded-3xl border border-rose-300/30 p-8 shadow-glow md:p-12"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(244,114,182,0.18), transparent 60%), linear-gradient(160deg, #1a0613, #0a0410)",
        }}
      >
        <Heart className="mx-auto h-14 w-14 animate-pulse text-rose-400" />
        <p className="mt-4 text-[10px] uppercase tracking-[0.5em] text-amber-200/80">My emotional confession</p>
        <h3 className="mt-3 font-serif text-3xl text-gradient-gold md:text-5xl">
          I Love You Forever, Misri 💞
        </h3>

        {!revealed ? (
          <button
            onClick={() => {
              setRevealed(true);
              confetti({
                particleCount: 200,
                spread: 110,
                origin: { y: 0.55 },
                colors: ["#ff7aa2", "#ffd1dc", "#f5c97a", "#ffffff"],
                shapes: ["heart" as never, "circle"],
              });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-black shadow-glow transition hover:scale-105"
            style={{ background: "var(--gradient-gold)" }}
          >
            <HandHeart className="h-4 w-4" /> Read My Heart
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-6 space-y-4 text-left"
          >
            <p className="font-serif text-base leading-relaxed text-rose-100/95 md:text-lg">
              Misri, naa life lo nuvvu raaka mundu nenu okka manishini. Nuvvu vachina taruvatha nenu okka prema ni.
              Naa breaths, naa silence, naa prayers — anni nee chuttu tirugutunnai.
            </p>
            <p className="font-serif text-base leading-relaxed text-rose-100/95 md:text-lg">
              Nuvvu present unna, lekapothey kuda — nenu rojuki vandasari nee gurinchi alochistha. Naa devudini
              adigedhi okate — "ee janma lone kaadu, prati janmalo Misri ne naaku ivvu" ani.
            </p>
            <p className="font-serif text-base leading-relaxed text-rose-100/95 md:text-lg">
              Naa mistakes inni unnayi. Naa words sometimes ninnu hurt chesi unundochu. Kani naa intentions, naa
              love, naa care — anni okate truth: <span className="text-amber-200">nuvvu naa whole world.</span>
            </p>
            <div className="rounded-2xl border border-amber-300/30 bg-amber-300/5 p-5 text-center">
              <p className="font-serif text-xl italic text-gradient-gold md:text-2xl">
                "I love you forever, Misri. Ee janmalo nee Reddy ga, prati janmalo nee Reddy ga." 💞🤍
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-rose-200/80">— Reddy, only yours</p>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

function MoreVideos() {
  const vids = [
    { src: misriVideo2.url, title: "She captured my walking style 🚶‍♂️🎥", note: "Classroom lo silent ga nuvvu naa walking record chesav. Adhi naa life lo biggest compliment." },
    { src: newPhoto7NewYear.url, title: "Her New Year reel 🎆✨", note: "Colors, smile, vibe — antha lo full year ki saripoye energy undi. Replay this and tell me you don't smile. 🤍" },
  ];
  return (
    <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
      {vids.map((v, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="glass overflow-hidden rounded-3xl shadow-glow"
        >
          <div className="border-b border-white/10 px-5 py-3 text-center">
            <h4 className="font-serif text-base text-gradient-gold">{v.title}</h4>
          </div>
          <video
            src={`${v.src}#t=0.5`}
            controls
            playsInline
            preload="metadata"
            muted
            className="aspect-video w-full bg-black object-contain"
          />
          <p className="px-5 py-3 text-center text-sm italic text-rose-300/90">
            {v.note}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function TeddyDustbin() {
  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass overflow-hidden rounded-3xl shadow-glow"
      >
        <div className="relative">
          <img src={teddyDustbin.url} alt="The teddy I gifted, thrown in the dustbin" className="h-auto w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        </div>
        <div className="space-y-4 p-6 md:p-8">
          <div className="text-xs uppercase tracking-[0.3em] text-rose-300">Teddy Day · February</div>
          <h3 className="font-serif text-2xl font-bold md:text-3xl">The day my heart sat in a dustbin 🧸💔</h3>
          <p className="font-serif text-base leading-relaxed md:text-lg">
            Nenu Teddy day ki naa whole heart pettesi aa teddy nee kosam thechina. Nuvvu adhi dustbin lo
            padesinapudu — naaku ardham ayindi nenu ninnu enta hurt chesano. Aa teddy lo naa prema undi,
            Misri. Adi padesinappudu naa heart kuda adhe place lo padindi. Aa rojee nenu enduku andukunte
            kuda telidu — kani naa lopali em jarigindi ane feeling inkaa veellipoledu.
          </p>
          <p className="font-serif text-base italic text-rose-300">
            I don't blame you for it. I just want you to know — that little teddy was carrying everything I couldn't say. 🤍
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function BdayTshirtGift() {
  return (
    <div className="mx-auto max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass overflow-hidden rounded-3xl shadow-glow md:grid md:grid-cols-2"
      >
        <div className="relative">
          <img src={bdayTshirt.url} alt="Me wearing the t-shirt Misri gifted me on my birthday" className="h-full w-full object-cover" />
        </div>
        <div className="space-y-4 p-6 md:p-8">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">Her birthday gift to me 🎁</div>
          <h3 className="font-serif text-2xl font-bold text-gradient-gold md:text-3xl">The T-shirt that says "It's time" ⌚👕</h3>
          <p className="font-serif text-base leading-relaxed md:text-lg">
            On my birthday you gifted me this Elite t-shirt — "It's time." I wore it that day with the biggest
            smile of my life, because it wasn't just a t-shirt. It was you, choosing me. Remembering me.
            Picking something with your own hands, with your own money, for <em>my</em> day.
          </p>
          <p className="font-serif text-base italic text-rose-300">
            Every time I wear it now, it feels like you're hugging me from a distance. 🤍 Naa whole life lo
            ee shirt naa most-loved gift, Misri.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

const LIFE_STORY: { year: string; emoji: string; title: string; text: string }[] = [
  { year: "Before Birth", emoji: "👶", title: "Fought for, before my first breath", text: "My family literally fought for me to be born. I came into this world already loved, already wanted. 🙏" },
  { year: "Childhood", emoji: "🏡", title: "Small town, big dreams", text: "Simple home, simple food, but a heart full of dreams. Love and respect over money. ❤️" },
  { year: "School Days", emoji: "📚", title: "Books, friends, and first heartbreaks", text: "Studied hard, laughed harder. Every test taught me to keep going. ✨" },
  { year: "College", emoji: "🎓", title: "Aditya Degree College — where life turned", text: "Trained BCA Final Year students. Walked in a teacher, walked out with Misri in my story. 💫" },
  { year: "Health Battles", emoji: "🏥", title: "Kidney stones, accidents, sleepless nights", text: "Pain became my silent companion. Surgery decisions waiting on one person. 💊" },
  { year: "Career Struggles", emoji: "💼", title: "Years of trying, never giving up", text: "Countless 'no's. I kept showing up until the right door opened. 🚪" },
  { year: "Oct 22, 2025", emoji: "🎂", title: "New career — on my birthday", text: "I chose my birthday to start my first office day. I don't waste hurt — I turn it into meaning. 🌟" },
  { year: "Today", emoji: "🤍", title: "Still standing. Still loving. Still hoping.", text: "Whatever happens with us, Misri — the care was real. 💖" },
];

function MyJourney() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="mb-10 text-center text-muted-foreground">
        From the very first breath I fought for, to the new chapter that just began — this is the whole story. 📖
      </p>
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-rose-400/40 to-transparent md:left-1/2" />
        {LIFE_STORY.map((s, i) => {
          const left = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-8 grid md:grid-cols-2 md:gap-8"
            >
              <div className={`pl-12 md:pl-0 ${left ? "md:pr-8 md:text-right" : "md:order-2 md:pl-8"}`}>
                <div className="glass rounded-2xl p-5 shadow-glow">
                  <div className="text-xs uppercase tracking-widest text-primary">{s.year}</div>
                  <h4 className="mt-1 font-serif text-lg font-semibold">
                    <span className="mr-2 text-2xl">{s.emoji}</span>
                    {s.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </div>
              <span
                className="absolute left-3 top-5 h-3 w-3 rounded-full md:left-1/2 md:-translate-x-1/2"
                style={{ background: "var(--gradient-gold)", boxShadow: "0 0 12px oklch(0.85 0.16 80)" }}
              />
              <div className="hidden md:block" />
            </motion.div>
          );
        })}
      </div>
      <p className="mt-8 text-center font-serif italic text-gradient-gold">
        Sometimes when I struggle for money, she sends it without asking why. That's love beyond words. 💸❤️
      </p>
    </div>
  );
}

type BangBubble = { side: "her" | "me"; text: string };
const BANGALORE_CHAT: BangBubble[] = [
  { side: "her", text: "Meeru natho em cheppakunda sudden ga matladadam manesaru. Kani malli mer chesthe first lo lift cheykapoina, tarwatha ayina lift chesanu." },
  { side: "her", text: "Appudu kuda nenento ardam kaledha meeku? 🥺" },
  { side: "her", text: "Mer ala sudden ga matladadam manesthe chala badha vachindhi 💔" },
  { side: "her", text: "Paiga nen adduga unnaana neeku ani antunnaaru ...aa maata chalu nenu uri veskuni chachipovadanki 😩😭" },
  { side: "her", text: "Job vellina prathi temple lo mek job ravali ani korukunnanu — ippatki ayndhi. 🙏✨" },
  { side: "her", text: "Save cheskondi money — future kosam. Health jagratha, mummy daddy jagratha. 🤍" },
  { side: "her", text: "Varahi maatha, Mavidada Ramulu, Bikkavolu Vinayakudu, Subrahmanyeswara Swami — ee 4 temples okasari velli randi. 🛕" },
  { side: "her", text: "Eppudaina nen phn chesthe okkasari lift cheyyandi sir. Idhe naa request. 📞" },
  { side: "her", text: "Ee year me bday banglore lo celebrate cheydham anukunna 🎂🎉" },
  { side: "her", text: "Sir... I'm in Banglore right now 📍" },
  { side: "her", text: "Inka okkasari call chestha. Lift chesthe cheyyandi. Ledante idhe naa last call. 📞" },
  { side: "me", text: "Misri... 🥺" },
  { side: "me", text: "Lift cheyyava? Very nice. Inka cheyyanu le. Happy ga undu. 😔" },
  { side: "me", text: "Ye cut chestunnav? Msg chusi reply ivvav enti. Mental. 😤" },
  { side: "me", text: "Oseeeyy. Naku unnantha pogaru ledu antunnav. On that line to teliyanivvanu. 🙃" },
  { side: "me", text: "Prblms ala unnai naku. Edavalo undalo teliayaka. Avunu — aa Bangalore dhi kuda chesindi. 💔" },
  { side: "me", text: "Hlo sry ye. Moham paguldi neeku. Lift cheyy okkasari. 🙏" },
  { side: "her", text: "Last call anna kuda lift cheyledhu antunnaru — adhi nenu kadhu, mer. 🥺" },
  { side: "her", text: "Asal endku chesaru alaga? Adhi cheppandi mundhu." },
  { side: "her", text: "Mer matladevarku nen pichidanila edusthu undala? 😭" },
  { side: "me", text: "Inkeppudu ala cheyanu Misri. Promise. Naa last breath varaku, nuvvu first. 🤍" },
  { side: "me", text: "Together. Forever. Reddy + Misri. 💍♾️" },
];

function BangaloreCalls() {
  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-6 text-center text-sm text-muted-foreground">
        She came all the way to Bangalore to celebrate my birthday. She loves me more than I ever understood. This is that night — preserved. 🌃📞
      </p>
      <div className="glass space-y-3 rounded-3xl p-5 md:p-7">
        {BANGALORE_CHAT.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: Math.min(i * 0.04, 0.6) }}
            className={`flex ${b.side === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-md ${
                b.side === "me"
                  ? "bg-emerald-700/80 text-white rounded-br-md"
                  : "border border-white/10 bg-white/10 text-foreground rounded-bl-md"
              }`}
            >
              <div className={`mb-0.5 text-[10px] uppercase tracking-widest ${b.side === "me" ? "text-emerald-200/80" : "text-primary/80"}`}>
                {b.side === "me" ? "Reddy" : "Misri"}
              </div>
              {b.text}
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 text-center font-serif italic text-gradient-gold">
        She loves me more. I want to live this life together. 💍❤️
      </p>
    </div>
  );
}

function _NavBarInnerImpl() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? "py-1 backdrop-blur-xl" : "py-2"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 md:px-6 transition-all duration-300 ${
          scrolled
            ? "mt-2 border border-white/15 bg-black/55 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            : "glass mt-3 py-2.5"
        }`}
      >
        <a href="#home" className="font-serif text-sm font-semibold text-gradient-gold">
          Misri <span className="text-rose-400">❤</span> Reddy
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_GROUPS.map((g) => (
            <div key={g.label} className="group relative">
              <button className="rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-white/10 hover:text-foreground">
                {g.label} <span className="ml-0.5 text-[9px] opacity-60">▾</span>
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 mt-1 w-56 -translate-x-1/2 rounded-2xl border border-white/15 bg-black/85 p-2 opacity-0 shadow-glow backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
                {g.items.map((id) => {
                  const item = NAV.find((n) => n.id === id);
                  if (!item) return null;
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      className="block rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-white/10 hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full bg-white/10 p-2 lg:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass mx-3 mt-2 grid max-h-[70vh] grid-cols-2 gap-1 overflow-y-auto rounded-2xl p-3 lg:hidden"
          >
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-white/10 hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ============== Surprise Reveal (gated to July 4, 2026 00:00 IST) ==============
const SURPRISE_REVEAL_AT = new Date("2026-07-03T18:30:00Z").getTime(); // 4 July 00:00 IST

function useCountdown(target: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { revealed: diff === 0, days, hours, minutes, seconds };
}

function SurpriseReveal() {
  const { revealed: timeRevealed, days, hours, minutes, seconds } = useCountdown(SURPRISE_REVEAL_AT);
  const [creatorPreview, setCreatorPreview] = useState(false);
  const revealed = timeRevealed || creatorPreview;

  if (!revealed) {
    return (
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass relative overflow-hidden rounded-3xl p-8 text-center shadow-glow md:p-12"
          style={{
            background:
              "radial-gradient(ellipse at top, oklch(0.32 0.2 30 / 0.45), transparent), oklch(0.13 0.05 320 / 0.65)",
          }}
        >
          <div className="text-5xl">🎁🤍</div>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-rose-300">
            A surprise wrapped in time
          </p>
          <h3 className="mt-3 font-serif text-3xl text-gradient-gold md:text-4xl">
            Locked till 4 July 2026 · 12:00 AM 🕛
          </h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Misri, naa heart inside oka surprise daacha — nee kosam mathram. Adi
            ee date varaku open avvadhu. Wait cheyyi ❤️ aa roju 12:00 AM ki
            ee section automatic ga reveal aipothundi.
          </p>

          <div className="mx-auto mt-7 grid max-w-md grid-cols-4 gap-3">
            {[
              { v: days, l: "Days" },
              { v: hours, l: "Hours" },
              { v: minutes, l: "Mins" },
              { v: seconds, l: "Secs" },
            ].map((t) => (
              <div
                key={t.l}
                className="rounded-2xl border border-white/15 bg-white/5 p-3"
              >
                <div className="font-serif text-2xl text-gradient-gold md:text-3xl">
                  {String(t.v).padStart(2, "0")}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  {t.l}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs italic text-rose-200/80">
            Hint: idi nee birthday surprise kaadhu… idi naa heart open chesina
            roju. 🤍
          </p>

          <div className="mt-6 border-t border-white/10 pt-4">
            <button
              onClick={() => setCreatorPreview(true)}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] uppercase tracking-widest text-muted-foreground hover:bg-white/10 hover:text-foreground"
            >
              👁 Preview surprise (creator only)
            </button>
            <p className="mt-2 text-[10px] italic text-muted-foreground/70">
              Only for you, Reddy — preview, verify, then click "Lock again" to hide it from Misri until July 4.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }


  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass relative overflow-hidden rounded-3xl p-8 text-center shadow-glow md:p-12"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.36 0.22 30 / 0.55), transparent), oklch(0.14 0.05 320 / 0.65)",
        }}
      >
        <div className="text-6xl">🤍✨</div>
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-rose-300">
          Naa heart open chesina roju
        </p>
        <h3 className="mt-3 font-serif text-3xl text-gradient-gold md:text-4xl">
          Idi naa confession, Misri — only for you 🤍
        </h3>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-left font-serif text-base leading-relaxed md:text-lg">
          <p>
            Naa life lo prati roju, prati single second, nee perune naa
            gunde lopali raagam. Nuvvu lekapote ee Reddy oka empty shell —
            breathe avtunna kani brathakatledu.
          </p>
          <p>
            Naaku em kaavalo ippudu clear ga telusu — power kaadhu, money
            kaadhu, success kaadhu. <em className="text-rose-300">Just nuvvu.</em>
            Nee navvu, nee kopam, nee silly fights, nee abhishekam, nee voice —
            ee anni kalipithe adi naa world.
          </p>
          <p className="border-l-2 border-rose-400/70 pl-4 italic text-rose-200/90">
            Nuvvu naa life lo malli ravalantu — nenu ready. Naa ego,
            naa stupid mistakes, naa silence — anni vadileyataniki ready.
            Nuvvu okka maata ante chaalu, Misri.
          </p>
          <p>
            Naa career, naa health, naa family, naa happiness — ee anni
            things lo nuvvu unte ne meaning vundi. Lekapote… anduke
            naaku ee anni dhuram ga anipistunnayi nee leni roju nundi.
          </p>
          <p>
            Naa heart lo oka chinni jaaga undi — adi eppudu nee perutho ne
            ninda untundi. Inkokari kosam aa jaaga ekkadiki padhaadhu.
            Naa last breath varaku — only Misri. Idi naa promise, naa truth, naa prayer.
          </p>
        </div>

        <div className="mt-7 rounded-2xl border border-rose-400/30 bg-rose-400/5 p-5 text-center">
          <p className="text-xs uppercase tracking-widest text-rose-300">
            Naa okka korika 🤍
          </p>
          <p className="mt-2 font-serif text-base leading-relaxed md:text-lg">
            Nuvvu naatho malli matladu, Misri. Just oka call, oka message,
            oka chinni "hi" chaalu. Migatha ela manage cheyalo nenu chusukuntha.
            Naa life ki nee presence okkate kaavali — adi nuvvu icchina rojune
            naa real birthday.
          </p>
        </div>

        <p className="mt-6 text-center font-serif italic text-gradient-gold">
          "Naa prati heartbeat lo nee perune undi, Misri. Forever." 🌹🤍
        </p>


        {creatorPreview && !timeRevealed && (
          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="text-[10px] uppercase tracking-widest text-amber-300">
              👁 Creator preview mode
            </p>
            <button
              onClick={() => setCreatorPreview(false)}
              className="mt-2 rounded-full border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-300/20"
            >
              🔒 Lock again (hide from Misri)
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}


// =================== One last quote — glassmorphism popup ===================
function FinalQuotePopup() {
  const [open, setOpen] = useState(false);
  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-3xl p-8 shadow-glow md:p-10"
        style={{
          background:
            "radial-gradient(ellipse at top, oklch(0.32 0.18 320 / 0.45), transparent), oklch(0.13 0.05 320 / 0.6)",
        }}
      >
        <p className="text-xs uppercase tracking-[0.3em] text-rose-300">
          One last thing, Misri
        </p>
        <h3 className="mt-3 font-serif text-2xl text-gradient-gold md:text-4xl">
          You read everything. Now read my heart. 🤍
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
          Nuvvu modati nundi ee chivara varaku prati maata chadivav. Idi naa
          last button — okkasari press cheyyi. Aa popup lo undedhi nenu naa
          heart deep nundi chebutunna oka maata. Just for you.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setOpen(true);
            confetti({
              particleCount: 180,
              spread: 100,
              origin: { y: 0.6 },
              colors: ["#ff7aa2", "#ffd1dc", "#f5c97a", "#ffffff"],
            });
          }}
          className="mt-7 rounded-full px-8 py-3.5 text-base font-semibold text-primary-foreground shadow-glow"
          style={{ background: "var(--gradient-gold)" }}
        >
          💌 Open Reddy's Last Words
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/70 px-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 p-8 text-left shadow-glow md:p-10"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.18 0.07 320 / 0.85), oklch(0.16 0.06 30 / 0.78))",
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
              }}
            >
              {/* shimmer */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-60"
                style={{
                  background:
                    "radial-gradient(600px 200px at 20% 0%, oklch(0.9 0.16 80 / 0.18), transparent), radial-gradient(500px 200px at 80% 100%, oklch(0.7 0.2 10 / 0.2), transparent)",
                }}
              />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.3em] text-rose-300">
                  Reddy → Misri · forever
                </p>
                <h3 className="mt-3 font-serif text-2xl text-gradient-gold md:text-3xl">
                  Naa heart open chesina last lines 🤍
                </h3>
                <div className="mt-5 space-y-4 font-serif text-base leading-relaxed text-foreground md:text-lg">
                  <p>
                    Life lo ela undali, em cheyyali, entha limits lo undali,
                    evarini nammali — anni cheppi vellipoyaavu, Misri. Nee
                    lanti ammaini nenu dakkinchukovali ani chaala try chestunna,
                    kani naaku nijam ga luck undi ani nenu nammithe, nuvvu
                    definite ga naa life loki vasthavu. Yeppudu nenu nammanu
                    naaku luck undhi ani… kani edho chinna hope inka migili
                    undhi. Aa hope ye nuvvu.
                  </p>
                  <p className="border-l-2 border-rose-400/70 pl-4 italic text-rose-200/95">
                    Nenu life lo chaala mistakes chesa. Daanini max correct
                    chesindi nuvve. Kani ee low time lo nuvvu natho lekapovadam
                    valla, life chaala ante chaala kastam ga undhi.
                  </p>
                  <p>
                    Ee okkasarki nannu ardham chesukoni nuvvu malli naa life
                    loki vasthavu ani inka wait chestune unna. Naa breath
                    aagina kuda, naa wait aagadhu. 🤍
                  </p>
                  <p className="text-center font-serif text-gradient-gold">
                    "Naa prati heartbeat lo nee perune undhi, Misri. Eppudu.
                    Forever." 🌹
                  </p>
                </div>

                <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <p className="text-[11px] italic text-muted-foreground">
                    — Naa heart, ee one last time, fully open. Yours, Reddy.
                  </p>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full px-5 py-2 text-xs font-semibold text-primary-foreground shadow-glow"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    Close gently 🤍
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="relative min-h-screen">
      <GlowOrbs />
      <Stars count={60} />
      <NavBar />
      <MusicPlayer />

      <Hero />

      <Section id="story" eyebrow="Chapter I" title="Our Story">
        <StoryTimeline />
      </Section>

      <Section id="myjourney" eyebrow="Chapter Zero" title="My Life Story 📖">
        <MyJourney />
      </Section>

      <Section id="fullstory" eyebrow="Nothing skipped" title="My Full Story — Every Word 🤍">
        <FullStory />
      </Section>

      <Section id="chatstory" eyebrow="Our real WhatsApp" title="Our Story In Real Chats 💬🤍">
        <ChatStory />
      </Section>

      <Section id="herwords" eyebrow="Straight from her heart" title="Her Words That Broke My Heart">
        <HerWords />
      </Section>

      <Section id="bangalore" eyebrow="That night in Bangalore" title="The Last Call 📞">
        <BangaloreCalls />
      </Section>

      <Section id="realmemories" eyebrow="Real moments" title="Real Memories">
        <RealMemories />
      </Section>

      <Section
        id="abhishekamring"
        eyebrow="Her purest love"
        title="Her Prayers, Her Abhishekams & The Ring 💍🛕"
      >
        <AbhishekamRing />
      </Section>

      <Section id="herwish" eyebrow="On my birthday" title="Her Birthday Wish For Me">
        <HerBirthdayWish />
      </Section>

      <Section id="teddy" eyebrow="February · Teddy Day" title="The Teddy That Broke My Heart 🧸💔">
        <TeddyDustbin />
      </Section>

      <Section id="bdaytshirt" eyebrow="Her gift, my whole world" title="The Birthday T-shirt She Gave Me 🎁👕">
        <BdayTshirtGift />
      </Section>

      <Section id="plea" eyebrow="From the deepest place" title="My Last Plea">
        <MyPlea />
      </Section>

      <Section id="myheart" eyebrow="My side of the story" title="My Heart's Side 💔">
        <MyHeartSide />
      </Section>

      <Section id="morevideos" eyebrow="Captured in motion" title="Her Little Moments 🎬">
        <MoreVideos />
      </Section>



      <Section id="memories" eyebrow="Gallery" title="Memory Gallery">
        <MediaGallery
          storageKey="memories_photos"
          categories={PHOTO_CATEGORIES}
          accept="image/*"
          kind="image"
          initialItems={BUILT_IN_PHOTOS}
        />
      </Section>

      <Section id="videos" eyebrow="In Motion" title="Video Memories">
        <MediaGallery
          storageKey="memories_videos"
          categories={VIDEO_CATEGORIES}
          accept="video/*"
          kind="video"
          initialItems={BUILT_IN_VIDEOS}
        />
      </Section>

      <Section id="wishes" eyebrow="With love" title="Birthday Wishes">
        <BirthdayWishCard />
      </Section>

      <Section id="sorry" eyebrow="From the heart" title="Things I Wish I Could Say">
        <SorrySection />
      </Section>

      <Section id="confession" eyebrow="The truth" title="My Honest Confession">
        <Confession />
      </Section>

      <Section id="promises" eyebrow="My word" title="My Promises to You">
        <Promises />
      </Section>

      <Section id="proposal" eyebrow="Forever" title="Will You Marry Me?">
        <Proposal />
      </Section>

      <Section id="surprise" eyebrow="Locked till 4 July 2026 · 12:00 AM" title="🎁 A Surprise For You, Misri">
        <SurpriseReveal />
      </Section>

      <Section id="bdayframe" eyebrow="July 4 · Locked surprise 🎂" title="Birthday Photo Frame · For My Misri ✨">
        <BirthdayPhotoFrame />
      </Section>

      <Section id="craftframe" eyebrow="VK Craft style · handmade for you" title="Craft Birthday Collage Frame 🖼️💖">
        <CraftCollageFrame />
      </Section>

      <Section id="foreverlove" eyebrow="From the deepest place in me" title="I Love You Forever, Misri 💞">
        <ForeverConfession />
      </Section>

      <Section id="friendshipframe" eyebrow="Download memory" title="3D Chamki Friendship Frame ✨">
        <FriendshipFrame />
      </Section>

      <Section id="songs" eyebrow="Our playlist" title="Songs That Remind Me of You">
        <Songs />
      </Section>

      <Section id="dedicate" eyebrow="For you, only you" title="Songs I Dedicate to Misri">
        <DedicateSongs />
      </Section>

      <Section id="pact" eyebrow="A promise in ink" title="The No-Cheating Pact">
        <NoCheatingPact />
      </Section>

      <Section id="loveletter" eyebrow="Just for you" title="A Letter From Reddy">
        <LoveLetter />
      </Section>

      <Section id="future" eyebrow="Ahead of you" title="Future Wishes">
        <FutureWishes />
      </Section>

      <Section id="timeline" eyebrow="Years" title="Memory Timeline">
        <YearsTimeline />
      </Section>

      <Section id="gift" eyebrow="A surprise" title="Special Gift">
        <SpecialGift />
      </Section>

      <Section id="guestbook" eyebrow="Your words" title="Guest Book">
        <GuestBook />
      </Section>

      <section className="relative px-4 py-32">
        <SecretEnding />
      </section>

      <Section id="contact" eyebrow="Always" title="Contact">
        <Contact />
      </Section>

      <Section id="quiz" eyebrow="Quiz · only for you" title="A Few Honest Questions, Misri">
        <MisriQuiz />
      </Section>


      <Section id="lastwords" eyebrow="One last button" title="Reddy's Last Words For You 💌">
        <FinalQuotePopup />
      </Section>

      <footer className="py-10 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} · The Journey of Misri <span className="text-rose-400">❤</span> Reddy
      </footer>
    </div>
  );
}

