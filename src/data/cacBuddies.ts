import { CacBuddy, StudentResponse } from '../types';

export const CAC_BUDDIES: CacBuddy[] = [
  {
    id: 'aditya',
    name: 'Aditya Sharma',
    email: 'aditya_sharma_cac@isb.edu',
    preIsbIndustry: 'Technology (Product / Internet)',
    preIsbFunction: 'Software Engineer',
    targetIndustry: 'Product Management (Technology)',
    targetFunction: 'Product Manager / Senior Product Manager',
    cluster: 'Cluster 2 (Technology & BFSI & FMCG)',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    bio: 'Ex-Microsoft Software Engineer, placed as Senior PM at a tier-1 Tech firm. Specializes in Tech-to-PM transitions, resume reviews, and case interview prep.'
  },
  {
    id: 'sneha',
    name: 'Sneha Reddy',
    email: 'sneha_reddy_cac@isb.edu',
    preIsbIndustry: 'IT Services & Outsourcing',
    preIsbFunction: 'Technical Consultant',
    targetIndustry: 'IT / Technology Consulting',
    targetFunction: 'Digital Transformation Consulting',
    cluster: 'Cluster 1 (Consulting & IB)',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    bio: 'Ex-Infosys Consultant. Transitioned into Technology Consulting at a Big 4 firm. Expert in structuring answers for IT consulting cases.'
  },
  {
    id: 'rahul',
    name: 'Rahul Verma',
    email: 'rahul_verma_cac@isb.edu',
    preIsbIndustry: 'Management Consulting',
    preIsbFunction: 'Consultant',
    targetIndustry: 'Business / Strategy Consulting',
    targetFunction: 'Management Consulting',
    cluster: 'Cluster 1 (Consulting & IB)',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    bio: 'Worked at a boutique consulting firm before ISB. Placed at McKinsey & Co. Specialist in McKinsey Problem Solving Test (PST) and case preparation.'
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    email: 'priya_nair_cac@isb.edu',
    preIsbIndustry: 'Banking & Financial Services (Non-IB)',
    preIsbFunction: 'Credit Analyst',
    targetIndustry: 'General Finance',
    targetFunction: 'Corporate Finance',
    cluster: 'Cluster 2 (Technology & BFSI & FMCG)',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    bio: 'Ex-ICICI Bank Credit Analyst. Placed in Corporate Finance leadership program. Can guide on finance fundamentals and leadership interviews.'
  },
  {
    id: 'karan',
    name: 'Karan Malhotra',
    email: 'karan_malhotra_cac@isb.edu',
    preIsbIndustry: 'FMCG / Consumer Goods',
    preIsbFunction: 'Brand Manager',
    targetIndustry: 'Brand Marketing',
    targetFunction: 'Brand / Marketing Manager',
    cluster: 'Cluster 3 (Conglomerates & Rest)',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    bio: 'Ex-HUL Brand Executive. Placed at ITC in Marketing. Expert in FMCG marketing cases, retail sales pitches, and mock placement reviews.'
  },
  {
    id: 'vikram',
    name: 'Vikram Mehta',
    email: 'vikram_mehta_cac@isb.edu',
    preIsbIndustry: 'Investment Banking & Capital Markets',
    preIsbFunction: 'IB Analyst / Associate',
    targetIndustry: 'Investment Advisory',
    targetFunction: 'Investment Banking Associate',
    cluster: 'Cluster 1 (Consulting & IB)',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    bio: 'Former Goldman Sachs analyst. Placed in Private Equity advisory. Perfect mentor for finance-heavy roles and M&A valuation prep.'
  },
  {
    id: 'riya',
    name: 'Riya Sen',
    email: 'riya_sen_cac@isb.edu',
    preIsbIndustry: 'E-commerce & D2C',
    preIsbFunction: 'Category Management',
    targetIndustry: 'Category & Product Management',
    targetFunction: 'Category Manager',
    cluster: 'Cluster 3 (Conglomerates & Rest)',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    bio: 'D2C Startup founder before ISB, placed at Amazon. Passionate about Category management, growth strategy, and supply chain.'
  },
  {
    id: 'siddharth',
    name: 'Siddharth Roy',
    email: 'siddharth_roy_cac@isb.edu',
    preIsbIndustry: 'Manufacturing & Industrial',
    preIsbFunction: 'Plant / Operations Manager',
    targetIndustry: 'Operations',
    targetFunction: 'Business Operations',
    cluster: 'Cluster 3 (Conglomerates & Rest)',
    avatarUrl: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=200',
    bio: 'Ex-Tata Motors Plant Manager. Placed in Amazon Pathways Operations program. Expert in supply chain, logistics, and behavioral STAR-format answers.'
  },
  {
    id: 'megha',
    name: 'Megha Saxena',
    email: 'megha_saxena_cac@isb.edu',
    preIsbIndustry: 'Entrepreneurship / Family Business',
    preIsbFunction: 'Founder / Co-Founder',
    targetIndustry: 'Business Strategy',
    targetFunction: 'Strategy & Corporate Development',
    cluster: 'Cluster 2 (Technology & BFSI & FMCG)',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    bio: 'Ex-Founder of a boutique design agency, placed in Corporate Strategy at Mahindra. Guidance on general management, startup exits, and resume crafting.'
  }
];

export function findMostRelevantBuddy(response: Partial<StudentResponse>): CacBuddy {
  let bestBuddy = CAC_BUDDIES[0];
  let highestScore = -1;

  for (const buddy of CAC_BUDDIES) {
    let score = 0;

    // 1. Target industry of P1 matches buddy's target industry (highest weight)
    if (response.p1Industry && response.p1Industry === buddy.targetIndustry) {
      score += 4.0;
    }

    // 2. Target function of P1 matches buddy's target function
    if (response.p1Function && response.p1Function === buddy.targetFunction) {
      score += 3.0;
    }

    // 3. Pre-ISB industry matches buddy's pre-ISB industry
    if (response.preIsbIndustry && response.preIsbIndustry === buddy.preIsbIndustry) {
      score += 2.0;
    }

    // 4. Pre-ISB function matches buddy's pre-ISB function
    if (response.preIsbFunction && response.preIsbFunction === buddy.preIsbFunction) {
      score += 1.0;
    }

    // 5. Target industry of P2 matches buddy's target industry
    if (response.p2Industry && response.p2Industry === buddy.targetIndustry) {
      score += 1.0;
    }

    // 6. Target industry of P3 matches buddy's target industry
    if (response.p3Industry && response.p3Industry === buddy.targetIndustry) {
      score += 0.5;
    }

    // 7. Same cluster preference
    if (response.p1Cluster && response.p1Cluster === buddy.cluster) {
      score += 0.5;
    }

    if (score > highestScore) {
      highestScore = score;
      bestBuddy = buddy;
    }
  }

  return bestBuddy;
}
