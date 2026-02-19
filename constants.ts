
import { Prize } from './types';

export const DEFAULT_PRIZES: Prize[] = [
  { id: 1, name: "아이패드 프로", color: "#F43F5E", weight: 1, icon: "📱" },
  { id: 2, name: "스타벅스 1만원", color: "#10B981", weight: 10, icon: "☕" },
  { id: 3, name: "꽝 (다음 기회에)", color: "#64748B", weight: 40, icon: "😢" },
  { id: 4, name: "네이버페이 5천", color: "#3B82F6", weight: 15, icon: "💳" },
  { id: 5, name: "비타500", color: "#F59E0B", weight: 25, icon: "🍹" },
  { id: 6, name: "교촌치킨", color: "#8B5CF6", weight: 5, icon: "🍗" },
  { id: 7, name: "편의점 2천원", color: "#EC4899", weight: 20, icon: "🏪" },
  { id: 8, name: "꽝 (다음 기회에)", color: "#94A3B8", weight: 40, icon: "💨" },
];

export const INITIAL_TICKETS = 5;
