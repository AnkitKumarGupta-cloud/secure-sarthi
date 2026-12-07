/** Blog guides. Original text, written in plain words. The policy document and LIC’s own notices are always the final authority. */

export interface BlogSection {
  heading: string
  paragraphs: string[]
  points?: string[]
}

export interface BlogPost {
  slug: string
  title: string
  /** Shorter version used in the page title so it fits in search results. */
  seoTitle: string
  description: string
  category: string
  published: string
  modified: string
  readMins: number
  intro: string
  sections: BlogSection[]
  faqs: Array<{ q: string; a: string }>
  related: Array<{ label: string; to: string }>
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'revive-lapsed-lic-policy',
    title: 'How to Revive a Lapsed LIC Policy: Steps, Cost and Time Limit',
    seoTitle: 'How to Revive a Lapsed LIC Policy: Steps & Cost',
    description:
      'A lapsed LIC policy can often be revived. Learn the grace period, the usual time limit, what revival costs and the steps to follow, from an LIC agent in Bengaluru.',
    category: 'Policy servicing',
    published: '2026-11-22',
    modified: '2026-11-22',
    readMins: 5,
    intro:
      'Missing a premium does not mean the policy is gone. In most cases a lapsed LIC policy can be brought back, but the cost grows the longer you wait, so it helps to know the steps.',
    sections: [
      {
        heading: 'What “lapsed” actually means',
        paragraphs: [
          'A policy lapses when a premium is not paid by the end of the grace period. LIC usually allows a grace period of 30 days for yearly, half-yearly and quarterly premiums, and 15 days for monthly premiums. Your policy document confirms the exact days for your plan.',
          'While the policy is lapsed, the risk cover stops. If you have already paid premiums for the minimum period the plan requires, the policy may instead become “paid-up”, which keeps a reduced benefit. Which of the two applies depends on the plan and on how many premiums you have paid.',
        ],
      },
      {
        heading: 'How long you have to revive',
        paragraphs: [
          'For most traditional plans, revival is allowed within a set number of years from the first unpaid premium, commonly five years, and always before the policy’s maturity date. Treat that as the usual rule, not a promise for every plan, and check your own policy terms.',
          'The earlier you act, the simpler it is. A long gap can mean medical evidence is asked for, and the amount due is larger.',
        ],
      },
      {
        heading: 'What revival costs',
        paragraphs: [
          'You pay all the overdue premiums together with interest on them. LIC sets the interest rate and it can change over time, so the exact figure has to come from LIC for your policy and date.',
          'From time to time LIC runs special revival campaigns that reduce or waive part of the late fee for eligible policies. Ask whether one is running before you pay.',
        ],
      },
      {
        heading: 'Steps to revive',
        paragraphs: ['The process is short when the papers are ready.'],
        points: [
          'Keep your policy number, ID proof and date of birth ready.',
          'Ask for the policy status and a revival quotation from the servicing branch or your agent.',
          'Fill in the revival request and the declaration of good health. Medical reports are added only when LIC asks for them.',
          'Pay the revival amount and keep the receipt.',
          'Check that the policy shows as in force again, and note the next due date.',
        ],
      },
      {
        heading: 'Stopping it from happening again',
        paragraphs: [
          'Set a reminder a week before each due date, or move the premium to an auto-debit mandate. If cash flow is tight, switching to a mode that matches your income, for example half-yearly instead of yearly, often works better than letting the policy lapse.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is my life cover active while the policy is lapsed?',
        a: 'In general no. The risk cover stops when the policy lapses and starts again once the policy is revived, so do not delay if the policy is meant to protect your family.',
      },
      {
        q: 'Can I revive a policy after several years?',
        a: 'Often yes, within the revival period set in your policy, which is commonly up to five years from the first unpaid premium. The amount due and the health requirements go up with the gap.',
      },
      {
        q: 'Do I need a medical test to revive?',
        a: 'A short delay usually needs only a declaration of good health. A longer delay, or a policy with a large cover, can mean medical reports as well. LIC decides this case by case.',
      },
    ],
    related: [
      { label: 'Revival and servicing help', to: '/?section=services' },
      { label: 'Compare LIC plans', to: '/plans' },
    ],
  },
  {
    slug: 'change-nominee-lic-policy',
    title: 'How to Change the Nominee in Your LIC Policy',
    seoTitle: 'How to Change the Nominee in Your LIC Policy',
    description:
      'Why the nominee matters, when to update it and how to change the nominee in an LIC policy after marriage, a birth or a death in the family. Plain steps from an LIC agent.',
    category: 'Policy servicing',
    published: '2026-11-22',
    modified: '2026-11-22',
    readMins: 4,
    intro:
      'The nominee is the person LIC pays if the claim becomes due. Many policies still carry a nominee chosen years ago, so a quick check can save your family real trouble later.',
    sections: [
      {
        heading: 'What a nominee is',
        paragraphs: [
          'Under Section 39 of the Insurance Act, 1938, a policyholder can nominate the person who should receive the policy money after the policyholder’s death. The nominee is named when you buy the policy and can be changed afterwards.',
          'A nomination is not a will. For a large policy, or a family with complicated arrangements, a lawyer can tell you how the two work together.',
        ],
      },
      {
        heading: 'When to update it',
        paragraphs: ['Review the nomination after any of these changes.'],
        points: [
          'Marriage, or the birth or adoption of a child.',
          'The death of the person you named.',
          'A separation or a change in who depends on you.',
          'A nominee who is a minor, because an adult appointee must then be named to receive the money for the child.',
        ],
      },
      {
        heading: 'How to change it',
        paragraphs: [
          'The change is made by a written request to the branch that services your policy, with your policy details and ID. The new nomination is then recorded on the policy as an endorsement. Ask your agent or the branch whether your policy also allows the change to be made online.',
          'You can name more than one nominee and set each person’s share, which is useful when you want to split the benefit between, for example, a spouse and a child.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [
          'The most common one is leaving an old nominee in place. Others are writing a nominee’s name differently from their ID, leaving out the relationship, and forgetting to name an appointee for a minor. Each of these can slow a claim even when it is genuine.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I change the nominee whenever I want?',
        a: 'Yes, as long as the policy is in force and you are the policyholder. Each change is recorded by LIC and the latest valid one is used.',
      },
      {
        q: 'What if there is no nominee?',
        a: 'The claim can still be settled, but it usually needs proof of who the legal heirs are, such as a legal heir or succession certificate. That takes longer than a claim with a clear nominee.',
      },
      {
        q: 'Does the nominee become the owner of the money?',
        a: 'That depends on who the nominee is and on the law that applies to the case. It is one reason to talk to a lawyer when the amount is large.',
      },
    ],
    related: [
      { label: 'How to make an LIC claim', to: '/claims#claim-process' },
      { label: 'Claim documents checklist', to: '/claims#claim-documents' },
    ],
  },
  {
    slug: 'lic-loan-against-policy',
    title: 'LIC Loan Against Policy: How It Works and What to Check',
    seoTitle: 'LIC Loan Against Policy: How It Works',
    description:
      'Which LIC policies qualify for a loan, how the loan amount and interest work, and what happens if you do not repay. A plain guide from an LIC agent in Bengaluru.',
    category: 'Policy servicing',
    published: '2026-11-22',
    modified: '2026-11-22',
    readMins: 5,
    intro:
      'If you need money for a short time, a loan against your LIC policy can be simpler than a personal loan. It also comes with trade-offs, so it is worth understanding before you apply.',
    sections: [
      {
        heading: 'Which policies qualify',
        paragraphs: [
          'A loan is available on many LIC savings plans once the policy has built up a surrender value, which for regular-premium plans usually needs a few years of premiums paid. Pure term plans have no surrender value, so they do not offer loans.',
        ],
      },
      {
        heading: 'How the amount and interest work',
        paragraphs: [
          'The loan is a percentage of the policy’s surrender value, not of the sum assured, so a young policy gives a small loan. LIC sets the percentage and the interest rate, and both can change, so ask for the current figures on the day you apply.',
          'The policy stays in force and is held as security. Interest builds up on the loan, and anything still owed is deducted from the death claim or the maturity amount.',
        ],
      },
      {
        heading: 'What to check before you borrow',
        paragraphs: [],
        points: [
          'Whether the premiums on the policy are up to date, since the loan needs an in-force policy.',
          'The interest rate and how often it is charged.',
          'How much the loan reduces the maturity or claim payment if it is not repaid.',
          'Whether a cheaper source of money, such as a recurring deposit break or a bank loan, fits better.',
        ],
      },
      {
        heading: 'Steps to apply',
        paragraphs: [
          'Ask for a loan quotation from the branch or your agent, then submit the loan form with the policy bond, ID proof and bank details. LIC checks the policy, you sign the loan agreement, and the money goes to your bank account. For some eligible policies the first steps can also be done online.',
        ],
      },
      {
        heading: 'The risk to keep in mind',
        paragraphs: [
          'If the loan and its interest grow larger than the surrender value, the policy can be terminated and you can lose the cover you were paying for. Paying the interest regularly, even when you cannot repay the principal, keeps that from happening.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will the policy’s life cover continue during the loan?',
        a: 'Yes, the policy stays in force while premiums are paid. The unpaid loan and interest are deducted from the amount paid at the end.',
      },
      {
        q: 'Can I take a loan on any LIC policy?',
        a: 'No. The policy must have a surrender value, so pure term plans do not qualify, and a young policy may not have reached that point yet.',
      },
      {
        q: 'Can I repay the loan early?',
        a: 'Yes, you can repay all or part of it at any time, which reduces the interest you owe. Ask the branch how to pay it in.',
      },
    ],
    related: [
      { label: 'Revive a lapsed policy', to: '/blog/revive-lapsed-lic-policy' },
      { label: 'Talk to me about your policy', to: '/contact' },
    ],
  },
  {
    slug: 'lic-endowment-vs-money-back',
    title: 'LIC Endowment vs Money Back Plan: Which One Fits Your Goal?',
    seoTitle: 'LIC Endowment vs Money Back Plan: Which to Pick',
    description:
      'LIC endowment and money back plans compared in plain words: how each pays, who each suits and the questions to ask before you choose. Advice from an LIC agent in Bengaluru.',
    category: 'Choosing a plan',
    published: '2026-11-22',
    modified: '2026-11-22',
    readMins: 5,
    intro:
      'Both are traditional LIC savings plans with life cover. The real difference is when the money comes back to you, so the best choice starts with your goal, not the plan name.',
    sections: [
      {
        heading: 'How an endowment plan pays',
        paragraphs: [
          'An endowment plan gives you a lump sum at the end of the term, made up of the sum assured plus any bonuses declared. If the policyholder dies during the term, the family receives the death benefit. It suits a single goal with a date on it, such as a child’s higher education or a home down payment.',
        ],
      },
      {
        heading: 'How a money back plan pays',
        paragraphs: [
          'A money back plan returns parts of the sum assured at fixed points during the term and pays the balance, with bonuses, at the end. The life cover usually continues through the term. It suits people who expect regular needs along the way, such as school fees at different stages.',
        ],
      },
      {
        heading: 'How to choose',
        paragraphs: [],
        points: [
          'One big goal at a known date: look at endowment first.',
          'Smaller needs at intervals: look at money back first.',
          'Need the biggest cover for the lowest cost: a pure term plan usually does that better than either.',
          'Not sure you can keep paying for the full term: pick the premium you can hold comfortably, not the highest one offered.',
        ],
      },
      {
        heading: 'An honest note on returns',
        paragraphs: [
          'These are steady, guaranteed-style plans meant for safety and discipline, not for high growth. Compare what you pay in with what comes out, and ask for the benefit illustration before you decide. If a plan sounds too good, check the brochure.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which is better for a child’s future?',
        a: 'It depends on when the money is needed. A single large expense later suits endowment, while a series of smaller expenses suits money back. LIC also has plans designed for children, which are worth comparing.',
      },
      {
        q: 'Do both plans give life cover?',
        a: 'Yes. Both include a death benefit during the term, though the exact amount depends on the plan and its terms.',
      },
      {
        q: 'Can I see the exact numbers for my age?',
        a: 'Yes. The premium calculator on this site gives an illustrative estimate, and I can get an exact quotation for you on a call or on WhatsApp.',
      },
    ],
    related: [
      { label: 'LIC endowment plans', to: '/plans/endowment' },
      { label: 'LIC money back plans', to: '/plans/moneyback' },
      { label: 'Premium calculator', to: '/?section=calculator' },
    ],
  },
  {
    slug: 'check-lic-policy-status-pay-premium-online',
    title: 'How to Check LIC Policy Status and Pay Premium Online Safely',
    seoTitle: 'Check LIC Policy Status & Pay Premium Online',
    description:
      'How to check your LIC policy status, register on LIC’s customer portal and pay premiums online, plus the warning signs of payment fraud. Plain steps from an LIC agent.',
    category: 'Policy servicing',
    published: '2026-11-22',
    modified: '2026-11-22',
    readMins: 4,
    intro:
      'Knowing whether your policy is in force, and paying on time, protects both your cover and your benefits. Most of it can be done from your phone, as long as you use the right places.',
    sections: [
      {
        heading: 'Check the status of your policy',
        paragraphs: [
          'Register on LIC’s official customer portal at licindia.in with your policy number and personal details, then log in to see your policies. The status will show whether each policy is in force, lapsed, paid-up or matured, along with the next due date and the premium amount.',
          'If you do not have the policy number handy, the old premium receipt or the policy bond has it. Your agent or the servicing branch can also tell you the status.',
        ],
      },
      {
        heading: 'Pay your premium online',
        paragraphs: [
          'Premiums can be paid through LIC’s official website and its official mobile app, and also through major banks and recognised payment apps. Save the receipt every time, because it is your proof of payment and is needed when you claim a tax benefit.',
        ],
      },
      {
        heading: 'Avoid payment fraud',
        paragraphs: ['A few simple rules keep your money safe.'],
        points: [
          'Open the LIC website by typing the address yourself, not from a link in a message.',
          'Never share your OTP, card PIN or bank password with anyone, including someone who says they are from LIC.',
          'Be careful with calls that promise bonuses, refunds or a “new policy” for a payment.',
          'If something feels wrong, call the branch before you pay.',
        ],
      },
      {
        heading: 'Never miss a due date again',
        paragraphs: [
          'Put the due dates in your phone calendar a week early. If you would like me to remind you before each one, tell me on a call or on WhatsApp and I will do it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What if I paid but the status has not changed?',
        a: 'Payments can take a short while to show. Keep the receipt, wait a day or two and then ask the branch or your agent to check.',
      },
      {
        q: 'Is it safe to pay through a payment app?',
        a: 'Recognised apps and banks are widely used for LIC premiums. Always confirm that the policy number and amount on the screen are correct before you pay.',
      },
      {
        q: 'What should I do if my policy has already lapsed?',
        a: 'Do not wait. A lapsed policy can often be revived within the period in your policy terms, and the cost rises with time.',
      },
    ],
    related: [
      { label: 'Revive a lapsed policy', to: '/blog/revive-lapsed-lic-policy' },
      { label: 'Claim status help', to: '/claims#claim-track' },
    ],
  },
  {
    slug: 'lic-premium-due-date-grace-period',
    title: 'LIC Premium Due Date and Grace Period: What Happens If You Pay Late',
    seoTitle: 'LIC Premium Due Date and Grace Period Explained',
    description:
      'How the LIC premium due date and grace period work, what happens if you pay late and how to avoid a lapse. Plain answers from an LIC agent in Bengaluru.',
    category: 'Policy servicing',
    published: '2026-12-07',
    modified: '2026-12-07',
    readMins: 4,
    intro:
      'Most LIC policies do not lapse because of one big mistake. They lapse because a due date slipped by. Knowing how the due date and the grace period work makes it easy to stay covered.',
    sections: [
      {
        heading: 'How the due date works',
        paragraphs: [
          'Your due date comes from the date the policy started and the premium mode you chose: yearly, half-yearly, quarterly or monthly. It repeats on the same day of every period, and your premium receipt or policy schedule shows the next one.',
          'Online payments can take a little while to show, so paying a few days early is safer than paying on the last evening.',
        ],
      },
      {
        heading: 'What the grace period gives you',
        paragraphs: [
          'If you miss the due date, LIC usually allows a grace period of 30 days for yearly, half-yearly and quarterly premiums, and 15 days for monthly premiums. Your policy document confirms the days for your plan.',
          'During the grace period the policy normally stays in force and you pay the same premium, usually with no late fee. If the life assured were to die in this window, the claim is generally paid with the unpaid premium deducted. Treat that as the usual rule and check your own policy terms.',
        ],
      },
      {
        heading: 'What happens after the grace period',
        paragraphs: [
          'If the premium is still unpaid when the grace period ends, the policy lapses and the risk cover stops. If you had already paid premiums for the minimum period your plan requires, commonly three years for traditional plans, it may become paid-up instead. That keeps a reduced benefit and ends further premiums.',
          'A lapsed policy can often be revived within the period in your policy terms, but you then pay the overdue premiums with interest.',
        ],
      },
      {
        heading: 'Simple ways to never miss it',
        paragraphs: ['A few habits take care of almost every missed date.'],
        points: [
          'Set a calendar reminder a week before the due date.',
          'Use an auto-debit mandate so the premium is collected on its own.',
          'Choose a premium mode that matches when money reaches you, such as half-yearly or quarterly instead of yearly.',
          'Keep your mobile number and email updated with LIC so reminders reach you.',
          'Pay through a recognised route and keep the receipt.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a late fee within the grace period?',
        a: 'Normally no. A late fee comes in when a policy has lapsed and is being revived. Your policy terms are the final word.',
      },
      {
        q: 'Does the grace period apply to every LIC plan?',
        a: 'Most regular-premium plans carry one. A single-premium policy has no later due dates, so it does not apply there. Your policy document shows the exact days.',
      },
      {
        q: 'Can I change my premium mode to avoid missing payments?',
        a: 'Often yes, usually from the next due date, and the premium amount changes with the mode. Ask your agent or the branch which options your plan allows.',
      },
    ],
    related: [
      { label: 'Revive a lapsed policy', to: '/blog/revive-lapsed-lic-policy' },
      { label: 'Pay your premium online', to: '/blog/check-lic-policy-status-pay-premium-online' },
    ],
  },
  {
    slug: 'how-much-life-cover-do-i-need',
    title: 'How Much Life Insurance Cover Do You Need? A Simple Way to Work It Out',
    seoTitle: 'How Much Life Insurance Cover Do You Need?',
    description:
      'Work out how much life cover your family needs with a quick income rule and a step-by-step method, with a worked example. From an LIC agent in Bengaluru.',
    category: 'Choosing a plan',
    published: '2026-12-07',
    modified: '2026-12-07',
    readMins: 5,
    intro:
      'The right life cover is the amount that lets your family carry on as before if your income stops. It is a calculation, not a guess, and you can do the first version in ten minutes.',
    sections: [
      {
        heading: 'The quick rule of thumb',
        paragraphs: [
          'A common starting point is a cover of 10 to 15 times your yearly income. For someone earning ₹8 lakh a year, that points to roughly ₹80 lakh to ₹1.2 crore.',
          'The rule is easy to remember, but it ignores your loans, your children’s ages and what you have already saved, so use it only as a first estimate.',
        ],
      },
      {
        heading: 'A better method: add up what the family would need',
        paragraphs: [
          'Start with the yearly household expenses your income pays for. Then work through four steps.',
        ],
        points: [
          'Multiply those expenses by the number of years your family would depend on you, for example until the children finish studying.',
          'Add loans that would still be outstanding, such as a home or car loan.',
          'Add big future goals, such as your children’s education and marriage.',
          'Subtract savings, investments and any life cover you already have.',
        ],
      },
      {
        heading: 'A worked example',
        paragraphs: [
          'Take a family that spends ₹6 lakh a year and wants 15 years of support. That is ₹90 lakh. Add a ₹20 lakh home loan and ₹25 lakh for the children’s education, and the need is ₹1.35 crore. If the family already has ₹15 lakh in savings and existing cover, the extra cover needed is about ₹1.2 crore.',
          'These figures are only an illustration. Costs rise with inflation, so round your own result up rather than down.',
        ],
      },
      {
        heading: 'Things that change the number',
        paragraphs: ['Your situation moves the figure up or down.'],
        points: [
          'A second earner in the family can lower the cover needed.',
          'Young children or a dependent parent raise it.',
          'Cover for a homemaker is worth considering where the insurer allows it, because replacing their work has a real cost.',
          'Review the number after marriage, a child, a new loan or a big pay rise.',
        ],
      },
      {
        heading: 'Choosing the plan after the number',
        paragraphs: [
          'Once you know the amount, pick the type of plan. A pure term plan gives the most cover for the premium. Endowment, money back and child plans combine cover with savings, so the same premium buys less cover. Many families take a term plan for protection and a savings plan for a particular goal.',
          'For an illustrative premium at different covers, try the premium calculator on this site, then talk through the result with me.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is 10 times my income enough?',
        a: 'It can be a reasonable minimum for a young earner with few loans. A family with a large loan or young children usually needs more, so run the longer calculation.',
      },
      {
        q: 'Should I count my employer’s group cover?',
        a: 'Treat it with caution. It usually ends when you leave the job, so many people do not rely on it fully.',
      },
      {
        q: 'Can I increase my cover later?',
        a: 'You can buy another policy later, but the premium then depends on your age and health at that time, so buying earlier is usually cheaper.',
      },
    ],
    related: [
      { label: 'Premium calculator', to: '/?section=calculator' },
      { label: 'Compare LIC plans', to: '/plans' },
      { label: 'Talk to me about your cover', to: '/contact' },
    ],
  },
  {
    slug: 'term-insurance-vs-endowment-plan',
    title: 'Term Insurance vs Endowment Plan: Which One Suits You?',
    seoTitle: 'Term Insurance vs Endowment Plan: Which to Choose',
    description:
      'Term insurance vs endowment plan in plain words: what each pays, how the premiums differ and who each one suits. From an LIC agent in Bengaluru.',
    category: 'Choosing a plan',
    published: '2026-12-07',
    modified: '2026-12-07',
    readMins: 5,
    intro:
      'Both protect your family, but they do different jobs. A term plan is built for cover, and an endowment plan mixes cover with a savings payout at the end. The right choice depends on which job you need done.',
    sections: [
      {
        heading: 'What each one pays',
        paragraphs: ['The difference starts with what happens if you live to the end of the term.'],
        points: [
          'Term plan: pays the sum assured to your family if you die during the term. If you live to the end, nothing is paid, unless you chose a variant that returns the premiums.',
          'Endowment plan: pays on death during the term, and pays a maturity amount if you survive to the end. Bonuses or guaranteed additions may be added, depending on the plan.',
        ],
      },
      {
        heading: 'How the premium compares',
        paragraphs: [
          'A term plan costs much less for the same cover, because it pays out in only one situation. An endowment plan costs more because part of the premium builds the maturity benefit. For the same yearly premium, a term plan can often give several times the cover.',
        ],
      },
      {
        heading: 'Who each one suits',
        paragraphs: [
          'A term plan suits anyone whose family depends on their income, especially with loans or young children. It is the efficient way to buy a large cover.',
          'An endowment plan suits someone who wants a disciplined, low-risk way to build a fixed sum for a goal, and who is comfortable with modest returns and a long commitment.',
        ],
      },
      {
        heading: 'Using both',
        paragraphs: [
          'You do not have to choose only one. A common approach is to buy enough term cover to protect the family first, then add an endowment or money back plan for a specific goal such as a child’s education.',
          'What to avoid is buying a savings plan and treating its small cover as enough protection. Work out the cover you need first, then decide how much goes into savings.',
        ],
      },
      {
        heading: 'Questions to ask yourself',
        paragraphs: ['Your answers usually point to the right mix.'],
        points: [
          'Who depends on my income, and for how long?',
          'How much cover would they need if my income stopped?',
          'Do I want a payout if I live to the end of the term?',
          'Can I commit to paying premiums for the whole term?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the maturity amount in an endowment plan guaranteed?',
        a: 'It depends on the plan. Some plans give guaranteed benefits, while others add bonuses that are not guaranteed. The plan brochure shows which parts are which.',
      },
      {
        q: 'Does LIC offer term plans?',
        a: 'Yes, LIC offers term plans as well as savings plans. Ask me which one fits your age, health and budget.',
      },
      {
        q: 'What if I already have an endowment policy?',
        a: 'Keep it if it still serves its goal, and check whether your total cover is enough. You can add a term plan alongside it instead of replacing it.',
      },
    ],
    related: [
      { label: 'LIC endowment plans', to: '/plans/endowment' },
      { label: 'How much cover do you need?', to: '/blog/how-much-life-cover-do-i-need' },
      { label: 'Premium calculator', to: '/?section=calculator' },
    ],
  },
  {
    slug: 'lic-surrender-value-explained',
    title: 'LIC Surrender Value: What You Get If You Stop a Policy Early',
    seoTitle: 'LIC Surrender Value Explained: What You Get',
    description:
      'What LIC surrender value is, when a policy qualifies, how the amount is worked out and the options to try first. Plain answers from an LIC agent in Bengaluru.',
    category: 'Policy servicing',
    published: '2026-12-07',
    modified: '2026-12-07',
    readMins: 5,
    intro:
      'Surrendering means ending your policy before it matures and taking whatever payout the plan allows. It is a one-way step, so it pays to understand the number and the alternatives first.',
    sections: [
      {
        heading: 'What surrender value is',
        paragraphs: [
          'Surrender value is the amount LIC pays if you end a policy early, at your own request. It is usually lower than the premiums you have paid, especially in the early years, because part of each premium has already gone to cover and costs.',
          'Once you surrender, the policy ends. The life cover stops and the maturity and other future benefits are gone.',
        ],
      },
      {
        heading: 'When a policy qualifies',
        paragraphs: [
          'Most traditional plans need premiums to have been paid for a minimum period, commonly the first three years, before a surrender value is payable. Some plans differ, and single-premium plans have their own rules, so your policy document is the final word.',
          'A policy that has not reached that point usually has no surrender value yet.',
        ],
      },
      {
        heading: 'How the amount is worked out',
        paragraphs: [
          'Two figures come into it. The guaranteed surrender value is a set share of the premiums you have paid. It usually leaves out the first year’s premium, taxes and any rider premiums, and the share rises the longer the policy has run.',
          'LIC may also offer a special surrender value, which is worked out from the benefits the policy has built up, including bonuses on plans that pay them. You are generally paid the higher of the two.',
          'IRDAI revised the surrender value rules in 2024, so newer policies can have better values than older ones. LIC can give the exact figure for your policy and date.',
        ],
      },
      {
        heading: 'Options to look at first',
        paragraphs: ['Surrender is often not the only way to solve the problem you have.'],
        points: [
          'Take a loan against the policy if you only need cash for a while. The policy and its cover stay in place.',
          'Change the premium mode if the problem is cash flow and not the policy itself.',
          'Make the policy paid-up if you can stop paying but want to keep a reduced benefit.',
          'Compare what you would lose, mainly the life cover and the maturity benefit, with what you would gain.',
        ],
      },
      {
        heading: 'How to apply',
        paragraphs: ['If you decide to go ahead, the steps are short.'],
        points: [
          'Ask for a surrender value quotation for the date you have in mind.',
          'Submit the surrender request with the original policy bond, your ID proof and bank details.',
          'Check the amount before you sign, and keep the acknowledgement.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will I get back all the premiums I paid?',
        a: 'Usually not. In the early years the surrender value is only part of what you paid, and it grows the longer the policy runs.',
      },
      {
        q: 'Is it better to surrender or to keep paying?',
        a: 'It depends on your goal and how long the policy has left. A policy close to maturity is often worth keeping, while one that no longer fits your needs deserves a proper review. I can go through the figures with you.',
      },
      {
        q: 'Can I surrender a pension or child plan?',
        a: 'The rules differ by plan, and some plans limit early exit. Check your policy terms or ask the branch.',
      },
    ],
    related: [
      { label: 'Loan against your policy', to: '/blog/lic-loan-against-policy' },
      { label: 'Revive a lapsed policy', to: '/blog/revive-lapsed-lic-policy' },
      { label: 'Talk to me about your policy', to: '/contact' },
    ],
  },
  {
    slug: 'documents-needed-to-buy-lic-policy',
    title: 'Documents Needed to Buy an LIC Policy: A Simple Checklist',
    seoTitle: 'Documents Needed to Buy an LIC Policy: Checklist',
    description:
      'The documents you usually need to buy an LIC policy: age, identity and address proof, photos, bank details and income proof. A checklist from an LIC agent in Bengaluru.',
    category: 'Choosing a plan',
    published: '2026-12-07',
    modified: '2026-12-07',
    readMins: 4,
    intro:
      'Having the papers ready is what makes buying a policy quick. The exact list depends on the plan, your age and the cover you choose, but most buyers need the same few things.',
    sections: [
      {
        heading: 'The basic documents',
        paragraphs: ['Keep these ready before you apply.'],
        points: [
          'A filled and signed proposal form, with every answer true and complete.',
          'Proof of age, such as a birth certificate, school leaving certificate or passport.',
          'Proof of identity, such as Aadhaar, PAN card, passport or voter ID.',
          'Proof of address, such as Aadhaar, passport or a recent utility bill.',
          'Recent passport-size photographs.',
          'Bank account details, with a cancelled cheque or a passbook page, for premium payments and later payouts.',
          'Your PAN, or Form 60 if you do not have one.',
        ],
      },
      {
        heading: 'Extra papers for a larger cover',
        paragraphs: [
          'For a higher sum assured, LIC may ask for proof of income, such as salary slips, bank statements or income tax returns, to show that the cover matches your earnings. Self-employed buyers usually show returns or business accounts.',
          'Some policies also need medical reports. Whether you need a test depends on your age, the cover and your answers about your health.',
        ],
      },
      {
        heading: 'KYC today',
        paragraphs: [
          'Many buyers complete KYC with Aadhaar-based verification or the central KYC record instead of paper copies, which makes the process faster. Ask what is accepted in your case.',
        ],
      },
      {
        heading: 'Details that must match everywhere',
        paragraphs: [
          'Name, date of birth and address should be spelt the same on every document. A small mismatch can delay the policy or cause trouble at claim time, so fix errors before you apply.',
          'Write the nominee’s full name, date of birth and relationship carefully, because that is who LIC will pay. You can change it later if life changes.',
        ],
      },
      {
        heading: 'Before you sign',
        paragraphs: ['A few minutes here prevents most regrets.'],
        points: [
          'Read the benefit illustration and the brochure, not just the summary.',
          'Answer the health and habit questions honestly, since wrong answers can put a claim at risk.',
          'Check the premium, the term and the due dates on the proposal.',
          'Note the free-look period, commonly 15 to 30 days after you receive the policy. Your policy document states it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I buy a policy without a PAN card?',
        a: 'Often yes, with Form 60, but PAN may be needed for larger premiums or payouts. Ask before you apply.',
      },
      {
        q: 'Do I need a medical test?',
        a: 'Not always. It depends on your age, the sum assured and your health answers. LIC tells you if a test is required.',
      },
      {
        q: 'Can I buy a policy for my child?',
        a: 'Yes, a parent or guardian can propose a policy on a child’s life under child plans. You will need the child’s age proof and your own identity, address and bank documents.',
      },
    ],
    related: [
      { label: 'Change the nominee', to: '/blog/change-nominee-lic-policy' },
      { label: 'Compare LIC plans', to: '/plans' },
      { label: 'Talk to me', to: '/contact' },
    ],
  },
  {
    slug: 'lic-maturity-claim-process',
    title: 'LIC Maturity Claim: Documents, Steps and How Long It Takes',
    seoTitle: 'LIC Maturity Claim: Documents, Steps and Time',
    description:
      'How to claim your LIC maturity amount: what to do before the maturity date, the documents to submit and how the payment reaches your bank. From an LIC agent in Bengaluru.',
    category: 'Claims',
    published: '2026-12-07',
    modified: '2026-12-07',
    readMins: 5,
    intro:
      'A maturity claim is the happy kind of claim, when the policy ends and the money is due to you. A little preparation before the date means the payment arrives without chasing.',
    sections: [
      {
        heading: 'Know your maturity date',
        paragraphs: [
          'The policy schedule shows the date of maturity, and the payout normally falls due on that date. Put it on your calendar a few months ahead, especially for a policy bought many years ago.',
          'LIC usually sends an intimation and a discharge form some months before the date, but letters can go to an old address, so do not wait for one to arrive.',
        ],
      },
      {
        heading: 'Get these ready early',
        paragraphs: ['Most maturity claims need the same short list.'],
        points: [
          'Your policy number and the original policy bond. If it is lost, ask the branch about a duplicate or an indemnity bond.',
          'The signed discharge voucher, which is LIC’s form for the maturity payment.',
          'Your identity and address proof, and a recent photograph if asked.',
          'Bank details, with a cancelled cheque or the first page of the passbook, so the money goes to the right account.',
          'Your PAN, if LIC asks for it for the payout.',
        ],
      },
      {
        heading: 'The steps',
        paragraphs: ['The process is short when the papers are complete.'],
        points: [
          'Check the policy status and the exact amount due with the servicing branch or your agent.',
          'Fill in the discharge voucher and attach the documents.',
          'Submit them at the servicing branch, or through any digital route LIC offers for your policy, before the maturity date.',
          'Keep the acknowledgement.',
          'Watch your bank account on and after the maturity date.',
        ],
      },
      {
        heading: 'How the money reaches you',
        paragraphs: [
          'Payment is normally made by direct transfer to the bank account you give, so the account should be active and in the policyholder’s name. Insurers are expected to pay a maturity amount on time, and if a delay is on LIC’s side, interest is generally due for the delay under IRDAI rules. Ask for the details if that happens.',
        ],
      },
      {
        heading: 'If something goes wrong',
        paragraphs: ['Keep every receipt and reply, then move up one step at a time.'],
        points: [
          'Ask the branch for the reason for the delay in writing.',
          'Escalate to the branch manager and then to LIC’s grievance channel.',
          'If it is still unresolved, you can approach the Insurance Ombudsman.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does a maturity claim take?',
        a: 'When the papers are complete and submitted on time, payment is usually made on or soon after the maturity date. Missing or mismatched documents are the common reason for delay.',
      },
      {
        q: 'What if I lose the policy bond?',
        a: 'Tell the branch at once. LIC can issue a duplicate policy document or ask for an indemnity form, and this takes longer, so start early.',
      },
      {
        q: 'Can the nominee claim the maturity amount?',
        a: 'The nominee’s role starts after the policyholder’s death. If the policyholder is alive at maturity, the payment goes to the policyholder.',
      },
    ],
    related: [
      { label: 'How to make an LIC claim', to: '/claims#claim-process' },
      { label: 'Claim documents checklist', to: '/claims#claim-documents' },
      { label: 'Claim status help', to: '/claims#claim-track' },
    ],
  },
]

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug)

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "2026-11-22" becomes "22 November 2026". Done by hand so the server and the browser always print the same text. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
