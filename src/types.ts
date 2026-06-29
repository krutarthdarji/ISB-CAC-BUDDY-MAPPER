export interface StudentResponse {
  timestamp: string;
  name: string;
  email: string;
  preIsbIndustry: string;
  preIsbIndustryOther?: string;
  preIsbFunction: string;
  preIsbFunctionOther?: string;
  p1Cluster: string;
  p1Industry: string;
  p1Function: string;
  p1FunctionOther?: string;
  p2Cluster: string;
  p2Industry: string;
  p2Function: string;
  p2FunctionOther?: string;
  p3Cluster: string;
  p3Industry: string;
  p3Function: string;
  p3FunctionOther?: string;
  mappedBuddyName?: string;
  mappedBuddyEmail?: string;
}

export interface CacBuddy {
  id: string;
  name: string;
  email: string;
  preIsbIndustry: string;
  preIsbFunction: string;
  targetIndustry: string;
  targetFunction: string;
  cluster: string;
  avatarUrl: string;
  bio: string;
}
