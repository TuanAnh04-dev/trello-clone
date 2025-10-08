export interface List {
  id: string;
  board_id: number;
  position: number;
  name: string;
  created_at: string | null;
  updated_at: string | null;
  color: string | null;
}
