
export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  level: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}
