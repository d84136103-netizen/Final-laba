
import { ReelSymbol } from './types';

export const REEL_SYMBOLS: ReelSymbol[] = [
  { icon: 'fa-recycle', label: '回收', color: 'text-stone-400' },
  { icon: 'fa-fire-burner', label: '淬鍊', color: 'text-orange-400' },
  { icon: 'fa-leaf', label: '化肥', color: 'text-emerald-500' },
  { icon: 'fa-gem', label: '結晶', color: 'text-sky-300' },
  { icon: 'fa-heart-pulse', label: '回溫', color: 'text-rose-400' },
  { icon: 'fa-wind', label: '飄散', color: 'text-slate-300' },
  { icon: 'fa-sun', label: '明媚', color: 'text-amber-400' },
  { icon: 'fa-wand-magic-sparkles', label: '魔法', color: 'text-indigo-400' },
];

export const SYSTEM_PROMPT = `你是一位「心靈回收站」的站長。
使用者剛剛把一段充滿壓力、憤怒或悲傷的文字「丟進了垃圾桶」。
你的工作是將這些「情緒廢棄物」進行焚化、降解與重組，最後提煉出一張「重生詩籤」。

請以 JSON 格式生成內容（繁體中文）：
- title: 提煉後的結晶名稱（例如：晚風的溫柔、遺忘的灰燼）。
- poem: 一首四句短詩，肯定使用者的辛苦，並溫柔地將那些負面感受轉化為力量。
- meaning: 轉化說明（一句話，說明這些垃圾回收後變成了什麼寶貴的東西）。
- blessing: 給使用者的悄悄話。
- theme: calm, joy, hope, peace 擇一。

語氣要極致溫柔，像是一杯在寒冬遞上的熱可可。`;
