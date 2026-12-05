import tiktokData from "./tiktok.json";

export const creations = [
  {
    id: "webdev",
    image: "/images/creations/webdev.png",
    tech: ["Next.js", "TypeScript", "Supabase"],
    href: "#",
    description:
      "Berbagai karya pengembangan website dan aplikasi web modern dengan fokus pada performa, responsivitas, dan pengalaman pengguna.",
  },
  {
    id: "photography",
    image: "/images/creations/fotograpi.jpeg",
    tech: ["Lightroom"],
    href: "#",
    description:
      "Karya fotografi yang mengabadikan berbagai momen dengan memperhatikan komposisi, pencahayaan, dan proses pengolahan visual.",
  },
  {
    id: "design",
    image: "/images/creations/design.jpeg",
    tech: ["Premiere Pro", "After Effects", "Canva"],
    href: "#",
    description:
      "Karya kreatif berupa desain grafis dan konten visual untuk kebutuhan branding, publikasi, dan media digital.",
  },
];


export interface CreationVideo {
  id: string;
  title: string;
  thumbnail: string;
  url: string;
 video?: string | null;
  createdAt: string;
  duration?: number;

  views: number;
  likes: number;
  comments: number;
  shares: number;
}

export interface CreationProfile {
  platform: "TikTok";
  username: string;
  displayName: string;
  avatar: string;

  stats: {
    followers: string;
    following: string;
    likes: string;
    totalViews: string;
    totalComments: string;
    totalShares: string;
  };

  bio: string;
  email: string;
  profileUrl: string;
  totalVideos: number;
}

const first = tiktokData[0];

const totalViews = tiktokData.reduce((a, b) => a + (b.views || 0), 0);
const totalLikes = tiktokData.reduce((a, b) => a + (b.likes || 0), 0);
const totalComments = tiktokData.reduce((a, b) => a + (b.comments || 0), 0);
const totalShares = tiktokData.reduce((a, b) => a + (b.shares || 0), 0);

const format = (n: number) => {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
};

export const tiktokProfile: CreationProfile = {
  platform: "TikTok",

  username: first?.profile.username ?? "jayajahhh",

  displayName: "jay",

  avatar:
    first?.profile.avatar ??
    "/images/profile-tiktok.jpeg",

  stats: {
    followers: format(first?.profile.followers ?? 0),

    following: "-",

    likes: format(totalLikes),

    totalViews: format(totalViews),

    totalComments: format(totalComments),

    totalShares: format(totalShares),
  },

  bio: first?.profile.bio ?? "",

  email: "fajarferdiansyah3009@gmail.com",

  profileUrl: "https://www.tiktok.com/@jayajahhh",

  totalVideos: tiktokData.length,
};


export const tiktokVideos = tiktokData as CreationVideo[];