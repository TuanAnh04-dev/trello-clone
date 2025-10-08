export interface Project {
  id: string;
  name: string;
  description: string;
  backgroundType: string;
  backgroundGradient: string;
  isHidden: boolean;
  isFavorite: boolean;
  ownerProjectManagerId: string; // tham chiếu tới ProjectManager
  backgroundImageId: string; // tham chiếu tới BackgroundImage
  managerUsers: string[]; // danh sách userId qua ProjectManager
  created_at: string; // có thể để Date nếu parse
  updated_at: string; // có thể để Date nếu parse
}
