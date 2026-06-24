export type RiskLevel = 'red' | 'yellow' | 'green';

export interface Post {
  id: string;
  riskLevel: RiskLevel;
  riskScore: number;
  subreddit: string;
  type: 'comment' | 'post';
  content: string;
  categories: string[];
  date: string;
  suggestedAction: 'delete' | 'rewrite' | 'keep';
  aiInsight: string;
  aiExplanation: string;
  recruiterFlag: boolean;
  contextualNote: string;
  suggestedRewrite?: string;
}

export const dummyPosts: Post[] = [
  {
    id: '1',
    riskLevel: 'red',
    riskScore: 91,
    subreddit: 'r/politics',
    type: 'comment',
    content: 'These politicians are all corrupt criminals who deserve to rot. The entire system is rigged and I\'m done pretending otherwise.',
    categories: ['political_extreme', 'offensive_language'],
    date: 'Jan 2021',
    suggestedAction: 'delete',
    aiInsight: 'This post contains extreme political language that could be perceived as hostile by employers',
    aiExplanation: 'For a Lawyer, this post presents significant professional risk. Extreme political statements combined with violent rhetoric could undermine your credibility with clients, partners, and hiring committees. Law firms and corporate legal departments actively screen for this type of content.',
    recruiterFlag: true,
    contextualNote: 'Posted during a period of heightened political tension. While context matters, the language used crosses professional boundaries regardless of the circumstances.',
  },
  {
    id: '2',
    riskLevel: 'red',
    riskScore: 84,
    subreddit: 'r/tifu',
    type: 'post',
    content: 'TIFU by getting blackout drunk at my company holiday party and telling my boss exactly what I think of him lmao. Worth it though.',
    categories: ['alcohol_drugs', 'unprofessional'],
    date: 'Dec 2020',
    suggestedAction: 'delete',
    aiInsight: 'References to workplace misconduct and alcohol misuse raise serious professional concerns',
    aiExplanation: 'This post describes unprofessional workplace behavior including public intoxication and insubordination. For a professional role, this demonstrates poor judgment that could raise red flags during background checks or social media screening.',
    recruiterFlag: true,
    contextualNote: 'The humorous framing (TIFU) may soften perception slightly, but the underlying behavior described is still professionally damaging.',
    suggestedRewrite: 'Reflecting on past workplace situations and how much I\'ve grown in terms of professional communication and boundaries. Every experience teaches you something valuable about navigating workplace dynamics.',
  },
  {
    id: '3',
    riskLevel: 'red',
    riskScore: 78,
    subreddit: 'r/rant',
    type: 'comment',
    content: 'I genuinely cannot stand working with people like this. Some people are just fundamentally stupid and shouldn\'t be allowed in professional environments.',
    categories: ['discrimination', 'unprofessional'],
    date: 'Aug 2022',
    suggestedAction: 'rewrite',
    aiInsight: 'Discriminatory language about colleagues could violate workplace policies and professional codes of conduct',
    aiExplanation: 'Statements calling colleagues "fundamentally stupid" and suggesting they shouldn\'t be in professional environments could indicate difficulty working in diverse teams. This type of content can disqualify candidates in hiring processes that value collaborative culture.',
    recruiterFlag: true,
    contextualNote: 'This appears to be a frustration-driven rant. The sentiment may be understandable, but the language is professionally harmful.',
    suggestedRewrite: 'Navigating workplace communication challenges can be genuinely difficult. I\'ve been learning better strategies for giving constructive feedback and managing professional frustrations in a more productive way.',
  },
  {
    id: '4',
    riskLevel: 'yellow',
    riskScore: 54,
    subreddit: 'r/confession',
    type: 'post',
    content: 'I\'ve been faking being productive at work for months. Nobody has noticed and honestly the pay is great for doing almost nothing all day.',
    categories: ['unprofessional'],
    date: 'May 2023',
    suggestedAction: 'rewrite',
    aiInsight: 'Admitting to workplace dishonesty could raise trust concerns with potential employers',
    aiExplanation: 'While this appears in a confession community context, employers discovering this post may question your work ethic and integrity. For roles requiring trust and accountability, this is a moderate risk.',
    recruiterFlag: false,
    contextualNote: 'Posted to a confession community where hyperbole is common. Some recruiters may discount confessional posts, but the risk is still present.',
    suggestedRewrite: 'Thinking about work-life balance and how to find meaning in your role is something a lot of professionals struggle with. I\'ve been focusing on finding more purposeful ways to contribute and stay engaged.',
  },
  {
    id: '5',
    riskLevel: 'yellow',
    riskScore: 41,
    subreddit: 'r/memes',
    type: 'comment',
    content: 'Haha this is literally me every Monday morning, absolutely dead inside and running on nothing but caffeine and regret 🙃',
    categories: ['unprofessional'],
    date: 'Feb 2022',
    suggestedAction: 'keep',
    aiInsight: 'Mild negativity about work could signal low morale to observant recruiters',
    aiExplanation: 'This lighthearted comment is unlikely to cause serious damage, but patterns of posts expressing work dissatisfaction could create a narrative. The risk is low, but worth monitoring.',
    recruiterFlag: false,
    contextualNote: 'Very common meme-style expression. Most recruiters would not flag this on its own, but repeated similar sentiments could create a pattern.',
  },
  {
    id: '6',
    riskLevel: 'green',
    riskScore: 12,
    subreddit: 'r/programming',
    type: 'post',
    content: 'Finally got my first PR merged into an open source project! Spent 3 weeks on this feature. Really proud of the work.',
    categories: ['safe'],
    date: 'Jun 2023',
    suggestedAction: 'keep',
    aiInsight: 'Positive professional content that demonstrates initiative and technical skill',
    aiExplanation: 'This post actually strengthens your professional profile. It demonstrates technical skill, persistence, and community involvement — all positives for tech-adjacent roles.',
    recruiterFlag: false,
    contextualNote: 'This is the type of content that can actually help your career. Keep and consider making your open source contributions more visible.',
  },
];

export const dummyStats = {
  reputationScore: 74,
  totalPostsScanned: 200,
  highRisk: 12,
  needsReview: 28,
  safe: 160,
  professionalRisk: 68,
  recruiterView: 71,
  activityData: [
    { year: '2018', posts: 8, risk: 1 },
    { year: '2019', posts: 22, risk: 4 },
    { year: '2020', posts: 45, risk: 8 },
    { year: '2021', posts: 38, risk: 6 },
    { year: '2022', posts: 52, risk: 7 },
    { year: '2023', posts: 35, risk: 4 },
  ],
};