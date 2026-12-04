export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Span the full width of the gallery grid. */
  wide?: boolean;
};

export type Credit = {
  role: string;
  /** Big name(s) for this role. */
  names: React.ReactNode[];
  /** Smaller line under the names, e.g. people or what the work involved. */
  notes?: string[];
};

export type Project = {
  slug: string;
  title: string;
  /** Title shown in the little window frame around the cover. */
  window: string;
  year: string;
  tags: string[];
  /** One or two sentences for the home page preview card. */
  summary: React.ReactNode;
  cover: Shot;
  /** Extra windows piled around the cover at the top of the project page. */
  collage: { title: string; shot: Shot }[];
  body: React.ReactNode[];
  links: { label: string; href: string }[];
  credits: Credit[];
  /** Secondary credits, listed compactly under the main ones. */
  extraCredits?: Credit[];
  gallery: Shot[];
  galleryCaption?: string;
  /** Things the audience made during the show. */
  audience?: {
    heading: string;
    intro: string;
    items: { shot: Shot; by: string; where: string }[];
  };
};

const logo = (file: string, by: string): Shot => ({
  src: `/images/employee-onboarding/logos/${file}`,
  alt: `New Computer Art, LLC logo drawn by ${by}`,
  width: 360,
  height: 360,
});

const us: Credit = {
  role: "",
  names: ["Computer Art, LLC"],
  notes: ["viola he & Jame Coyne"],
};

export const projects: Project[] = [
  {
    slug: "giveit2me",
    title: "GiveIt2Me Malware Experience",
    window: "GiveIt2Me.app",
    year: "2026",
    tags: ["Software", "Music video"],
    summary: (
      <>
        A macOS app that takes over the computer desktop. Made as a music video
        for DJ_DAVE&rsquo;s Give it 2 me, from her debut album Hardcore
        Software.
      </>
    ),
    cover: {
      src: "/images/giveit2me/cover.jpg",
      alt: "A macOS desktop overrun by webcam windows, hex dumps and blue folders",
      width: 1120,
      height: 720,
    },
    collage: [
      {
        title: "Photo Booth",
        shot: { src: "/images/giveit2me/06.jpg", alt: "A Photo Booth window counting down", width: 1400, height: 910 },
      },
      {
        title: "cursors.log",
        shot: { src: "/images/giveit2me/07.jpg", alt: "A swarm of black cursors over stacked windows", width: 1400, height: 910 },
      },
    ],
    body: [
      <>
        A macOS app that takes over the computer desktop with windows, pop ups,
        as well as spamming the user&rsquo;s own files. Made as a music video
        for DJ_DAVE&rsquo;s song Give it 2 me, for her debut album Hardcore
        Software.
      </>,
      <>
        The music video is a native macOS app written in Swift. It plays the
        track and fires a scripted timeline of desktop events in sync with the
        song&rsquo;s playback position. We designed it as a (consensual)
        malware experience, where the app asks user permission upon launch to
        parse your information, fingerprint the device, use the camera, fetch
        location and files.
      </>,
    ],
    links: [
      { label: "Download", href: "https://djdave.xyz/give-it-2-me" },
      { label: "Watch", href: "https://www.youtube.com/watch?v=03lKVs-ZZMA" },
    ],
    credits: [
      {
        ...us,
        role: "malware & music video by",
        notes: [...us.notes!],
      },
      { role: "creative direction", names: ["DJ_DAVE"] },
    ],
    extraCredits: [
      { role: "music", names: [<em key="song">Give it 2 me</em>, "DJ_DAVE"] },
      { role: "written & produced", names: ["DJ_DAVE + Ninajirachi"] },
      { role: "mixed & mastered", names: ["Patrick O’Halloran"] },
    ],
    gallery: [
      { src: "/images/giveit2me/01.jpg", alt: "A blue terminal window over the macOS desktop", width: 1400, height: 910 },
      { src: "/images/giveit2me/02.jpg", alt: "Blue dialog boxes showing lyrics", width: 1400, height: 910 },
      { src: "/images/giveit2me/05.jpg", alt: "A 3D satellite map of Los Angeles", width: 1400, height: 910 },
      { src: "/images/giveit2me/03.jpg", alt: "The desktop background replaced with large lyrics", width: 1400, height: 910 },
      {
        src: "/images/giveit2me/09.jpg",
        alt: "Ending credits: a polaroid of DJ_DAVE captioned ‘I survived the Give It 2 Me malware experience’ next to a credits window",
        width: 1400,
        height: 910,
        wide: true,
      },
    ],
  },
  {
    slug: "employee-onboarding",
    title: "Employee Onboarding",
    window: "Onboarding_DAY1.ppt",
    year: "2026",
    tags: ["Performance", "Web", "AV"],
    summary: (
      <>
        This evening we will prepare each and every one of you to be
        productive, skilled future Computer Art, LLC employees. A live,
        participatory audiovisual performance.
      </>
    ),
    cover: {
      src: "/images/employee-onboarding/cover.jpg",
      alt: "A fake Mac OS X desktop projected over the stage under a disco ball, with a packed audience",
      width: 2000,
      height: 1334,
    },
    collage: [
      {
        title: "IMG_0005.JPG",
        shot: { src: "/images/employee-onboarding/stage-5.jpg", alt: "Performer at the decks under purple light", width: 1600, height: 1067 },
      },
      {
        title: "control.html",
        shot: { src: "/images/employee-onboarding/control.jpg", alt: "The performer control page", width: 1440, height: 900 },
      },
    ],
    body: [
      <>
        WELCOME TO COMPUTER ART LLC Employee onboarding! This evening we will
        prepare each and every one of you to be productive, skilled future
        computer art LLC employees. A live participatory audio-visual
        performance by Computer Art, LLC (viola he and Jame Coyne)
      </>,
      <>
        Jame is on stage with PowerPoint pulled up, doing a presentation to
        onboard the audience as future employees of our company. The audience
        scans a QR code to clock in, and then things go wrong! we turn a stuck
        infomercial and brickbreaker into audiovisual, viola does a musical
        number, audience&rsquo;s phones get hacked, and we ask the audience to
        play mini games and help us reboot the computer!!!!
      </>,
      <>
        We built custom software for the performance: A small express +
        websocket + OSC server that serves two web pages. one as backend for
        performer control, and one draws a fake Mac OS X desktop but in the
        browser, projected in the venue. Because there&rsquo;s a lot of
        audience interaction, I deployed a central server on fly.io with a
        public URL! Audience scan a QR, log in on their phone, and use the
        phone to interact with the show. The interactions are small json
        messages sent over a websocket to fly.io, then forwarded to our laptops
        that also connect to Ableton and TouchDesigner.
      </>,
    ],
    links: [],
    credits: [{ ...us, role: "performance & software by" }],
    extraCredits: [
      { role: "written & directed", names: ["viola he"] },
      { role: "original score", names: ["viola he"] },
      {
        role: "performed at",
        names: [
          "El Rey Theatre, Los Angeles",
          "The Midway, San Francisco",
          "Elsewhere, New York",
        ],
      },
    ],
    gallery: [
      { src: "/images/employee-onboarding/stage-2.jpg", alt: "Performers on stage instructing the audience", width: 1600, height: 1067 },
      { src: "/images/employee-onboarding/powerpoint.jpg", alt: "The fake macOS desktop with PowerPoint open", width: 1600, height: 900 },
      { src: "/images/employee-onboarding/brickbreaker-2.jpg", alt: "Brickbreaker mid-game", width: 1600, height: 900 },
      { src: "/images/employee-onboarding/activity-monitor.jpg", alt: "A fake Activity Monitor", width: 1440, height: 900 },
      { src: "/images/employee-onboarding/stage-4.jpg", alt: "Both performers on stage in blue light, audience to the right", width: 1600, height: 1067, wide: true },
    ],
    galleryCaption: "Photos by Tierney Cyren and Sidney San Martin",
    audience: {
      heading: "New company logos",
      intro:
        "In the exit interview, four audience members were picked to draw a new logo for Computer Art, LLC. The audience-voted winning logo for each show is:",
      items: [
        { shot: logo("k.png", "K"), by: "K", where: "El Rey Theatre, Los Angeles" },
        { shot: logo("kit.png", "kit"), by: "kit", where: "The Midway, San Francisco" },
        { shot: logo("koax.png", "koax"), by: "koax", where: "Elsewhere, New York" },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
