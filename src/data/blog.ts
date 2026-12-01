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
]

export const findPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug)

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "2026-11-22" becomes "22 November 2026". Done by hand so the server and the browser always print the same text. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}
