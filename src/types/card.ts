export interface Card {
  id: string;
  board_id: string;
  list_id: string;
  creator_user_id: number;
  cover_attachment_id: number | null;
  position: number;
  name: string;
  description: string | null;
  due_date: string | null; // ISO date string nếu có
  stopwatch: string | null; // hoặc object nếu bạn muốn chi tiết hơn
  created_at: string | null;
  updated_at: string | null;
  is_due_date_completed: boolean | null;
}
