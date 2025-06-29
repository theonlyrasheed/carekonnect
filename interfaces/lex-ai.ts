export interface IChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  typing?: boolean;
}

export interface IChatHistory {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
  messages: IChatMessage[];
}

export interface ISuggestion {
  id: string;
  text: string;
  category?: string;
}