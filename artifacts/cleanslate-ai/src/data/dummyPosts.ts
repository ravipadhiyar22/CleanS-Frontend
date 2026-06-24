export type RiskLevel = "red" | "yellow" | "green";
export type PostStatus = "unreviewed" | "deleted" | "hidden" | "kept";

export interface Post {
  id: string;
  _id: string;
  type: "comment" | "post";
  subreddit: string;
  content: string;
  postedAt: string;           // ISO date string
  date: string;               // human-readable (derived)
  riskScore: number;
  riskLevel: RiskLevel;
  riskCategories: string[];
  categories: string[];       // alias for riskCategories
  whyRiskyForThisRole: string;
  aiExplanation: string;      // alias for whyRiskyForThisRole
  wouldRecruiterFind: boolean;
  recruiterFlag: boolean;     // alias for wouldRecruiterFind
  suggestedAction: "delete" | "rewrite" | "keep";
  rewriteSuggestion?: string;
  suggestedRewrite?: string;  // alias for rewriteSuggestion
  contextualNote: string;
  status: PostStatus;
}

export const dummyPosts: Post[] = [
  {
    id: "1",
    _id: "1",
    type: "comment",
    subreddit: "r/politics",
    content:
      "These politicians are all corrupt criminals who deserve to rot. The entire system is rigged and I'm done pretending otherwise.",
    postedAt: "2021-01-15T14:30:00Z",
    date: "Jan 2021",
    riskScore: 91,
    riskLevel: "red",
    riskCategories: ["political_extreme", "offensive_language"],
    categories: ["political_extreme", "offensive_language"],
    whyRiskyForThisRole:
      "For a Software Engineer, extreme political rhetoric combined with violent language can damage your reputation with employers who value a stable, collaborative demeanor. Many tech firms screen social media before offers.",
    aiExplanation:
      "For a Software Engineer, extreme political rhetoric combined with violent language can damage your reputation with employers who value a stable, collaborative demeanor. Many tech firms screen social media before offers.",
    wouldRecruiterFind: true,
    recruiterFlag: true,
    suggestedAction: "delete",
    contextualNote:
      "Posted during a period of heightened political tension. While context matters, the language used crosses professional boundaries regardless of the circumstances.",
    status: "unreviewed",
  },
  {
    id: "2",
    _id: "2",
    type: "post",
    subreddit: "r/tifu",
    content:
      "TIFU by getting blackout drunk at my company holiday party and telling my boss exactly what I think of him lmao. Worth it though.",
    postedAt: "2020-12-20T09:15:00Z",
    date: "Dec 2020",
    riskScore: 84,
    riskLevel: "red",
    riskCategories: ["alcohol_drugs", "unprofessional"],
    categories: ["alcohol_drugs", "unprofessional"],
    whyRiskyForThisRole:
      "This post describes unprofessional workplace behavior including public intoxication and insubordination. For a professional role, this demonstrates poor judgment that could raise red flags during background checks or social media screening.",
    aiExplanation:
      "This post describes unprofessional workplace behavior including public intoxication and insubordination. For a professional role, this demonstrates poor judgment that could raise red flags during background checks or social media screening.",
    wouldRecruiterFind: true,
    recruiterFlag: true,
    suggestedAction: "delete",
    rewriteSuggestion:
      "Reflecting on past workplace situations and how much I've grown in terms of professional communication and boundaries. Every experience teaches you something valuable about navigating workplace dynamics.",
    suggestedRewrite:
      "Reflecting on past workplace situations and how much I've grown in terms of professional communication and boundaries. Every experience teaches you something valuable about navigating workplace dynamics.",
    contextualNote:
      "The humorous framing (TIFU) may soften perception slightly, but the underlying behavior described is still professionally damaging.",
    status: "unreviewed",
  },
  {
    id: "3",
    _id: "3",
    type: "comment",
    subreddit: "r/rant",
    content:
      "I genuinely cannot stand working with people like this. Some people are just fundamentally stupid and shouldn't be allowed in professional environments.",
    postedAt: "2022-08-05T16:45:00Z",
    date: "Aug 2022",
    riskScore: 73,
    riskLevel: "red",
    riskCategories: ["discrimination", "unprofessional"],
    categories: ["discrimination", "unprofessional"],
    whyRiskyForThisRole:
      "Statements calling colleagues 'fundamentally stupid' and suggesting they shouldn't be in professional environments could indicate difficulty working in diverse teams. This type of content can disqualify candidates in hiring processes that value collaborative culture.",
    aiExplanation:
      "Statements calling colleagues 'fundamentally stupid' and suggesting they shouldn't be in professional environments could indicate difficulty working in diverse teams. This type of content can disqualify candidates in hiring processes that value collaborative culture.",
    wouldRecruiterFind: true,
    recruiterFlag: true,
    suggestedAction: "rewrite",
    rewriteSuggestion:
      "Navigating workplace communication challenges can be genuinely difficult. I've been learning better strategies for giving constructive feedback and managing professional frustrations in a more productive way.",
    suggestedRewrite:
      "Navigating workplace communication challenges can be genuinely difficult. I've been learning better strategies for giving constructive feedback and managing professional frustrations in a more productive way.",
    contextualNote:
      "This appears to be a frustration-driven rant. The sentiment may be understandable, but the language is professionally harmful.",
    status: "unreviewed",
  },
  {
    id: "4",
    _id: "4",
    type: "post",
    subreddit: "r/confession",
    content:
      "I've been faking being productive at work for months. Nobody has noticed and honestly the pay is great for doing almost nothing all day.",
    postedAt: "2023-05-10T11:00:00Z",
    date: "May 2023",
    riskScore: 54,
    riskLevel: "yellow",
    riskCategories: ["unprofessional"],
    categories: ["unprofessional"],
    whyRiskyForThisRole:
      "While this appears in a confession community context, employers discovering this post may question your work ethic and integrity. For roles requiring trust and accountability, this is a moderate risk.",
    aiExplanation:
      "While this appears in a confession community context, employers discovering this post may question your work ethic and integrity. For roles requiring trust and accountability, this is a moderate risk.",
    wouldRecruiterFind: false,
    recruiterFlag: false,
    suggestedAction: "rewrite",
    rewriteSuggestion:
      "Thinking about work-life balance and how to find meaning in your role is something a lot of professionals struggle with. I've been focusing on finding more purposeful ways to contribute and stay engaged.",
    suggestedRewrite:
      "Thinking about work-life balance and how to find meaning in your role is something a lot of professionals struggle with. I've been focusing on finding more purposeful ways to contribute and stay engaged.",
    contextualNote:
      "Posted to a confession community where hyperbole is common. Some recruiters may discount confessional posts, but the risk is still present.",
    status: "unreviewed",
  },
  {
    id: "5",
    _id: "5",
    type: "comment",
    subreddit: "r/memes",
    content:
      "Haha this is literally me every Monday morning, absolutely dead inside and running on nothing but caffeine and regret 🙃",
    postedAt: "2022-02-14T08:30:00Z",
    date: "Feb 2022",
    riskScore: 38,
    riskLevel: "yellow",
    riskCategories: ["unprofessional"],
    categories: ["unprofessional"],
    whyRiskyForThisRole:
      "This lighthearted comment is unlikely to cause serious damage, but patterns of posts expressing work dissatisfaction could create a narrative. The risk is low, but worth monitoring.",
    aiExplanation:
      "This lighthearted comment is unlikely to cause serious damage, but patterns of posts expressing work dissatisfaction could create a narrative. The risk is low, but worth monitoring.",
    wouldRecruiterFind: false,
    recruiterFlag: false,
    suggestedAction: "keep",
    contextualNote:
      "Very common meme-style expression. Most recruiters would not flag this on its own, but repeated similar sentiments could create a pattern.",
    status: "unreviewed",
  },
  {
    id: "6",
    _id: "6",
    type: "post",
    subreddit: "r/programming",
    content:
      "Finally got my first PR merged into an open source project! Spent 3 weeks on this feature. Really proud of the work.",
    postedAt: "2023-06-20T15:00:00Z",
    date: "Jun 2023",
    riskScore: 8,
    riskLevel: "green",
    riskCategories: ["safe"],
    categories: ["safe"],
    whyRiskyForThisRole:
      "This post actually strengthens your professional profile. It demonstrates technical skill, persistence, and community involvement — all positives for tech-adjacent roles.",
    aiExplanation:
      "This post actually strengthens your professional profile. It demonstrates technical skill, persistence, and community involvement — all positives for tech-adjacent roles.",
    wouldRecruiterFind: false,
    recruiterFlag: false,
    suggestedAction: "keep",
    contextualNote:
      "This is the type of content that can actually help your career. Keep and consider making your open source contributions more visible.",
    status: "unreviewed",
  },
];

export const dummyStats = {
  reputationScore: 74,
  professionalScore: 68,
  recruiterScore: 71,
  totalPosts: 200,
  totalPostsScanned: 200,
  redCount: 12,
  yellowCount: 28,
  greenCount: 160,
  highRisk: 12,
  needsReview: 28,
  safe: 160,
  role: "Software Engineer",
  lastScanned: "2 hours ago",
  professionalRisk: 68,
  recruiterView: 71,
  activityData: [
    { year: "2018", posts: 8, risk: 1 },
    { year: "2019", posts: 22, risk: 4 },
    { year: "2020", posts: 45, risk: 8 },
    { year: "2021", posts: 38, risk: 6 },
    { year: "2022", posts: 52, risk: 7 },
    { year: "2023", posts: 35, risk: 4 },
  ],
};
