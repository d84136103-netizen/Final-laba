
export interface PoemCardData {
  title: string;
  poem: string;
  meaning: string;
  blessing: string;
  theme: 'calm' | 'joy' | 'hope' | 'peace';
}

export enum SlotState {
  IDLE = 'IDLE',
  SPINNING = 'SPINNING',
  STOPPING = 'STOPPING',
  WIN = 'WIN'
}

export interface ReelSymbol {
  icon: string;
  label: string;
  color: string;
}
