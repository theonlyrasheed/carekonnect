import { create } from "zustand";
import { IChatHistory, IChatMessage } from "@/interfaces/lex-ai";

interface ITriggerChatHistoryState {
  isChatHistoryVisible: boolean;
  setIsChatHistoryVisible: (visible?: boolean) => void;
}

const useTriggerChatHistory = create<ITriggerChatHistoryState>((set) => ({
  isChatHistoryVisible: false,
  setIsChatHistoryVisible: (visible?: boolean) =>
    set((state) => ({
      isChatHistoryVisible: visible !== undefined ? visible : !state.isChatHistoryVisible,
    })),
}));

interface IChatState {
  currentChatId: string;
  chatHistories: IChatHistory[];
  messages: IChatMessage[];
  setCurrentChatId: (chatId: string) => void;
  setChatHistories: (chats: IChatHistory[] | ((prev: IChatHistory[]) => IChatHistory[])) => void;
  setMessages: (messages: IChatMessage[] | ((prev: IChatMessage[]) => IChatMessage[])) => void;
  createNewChat: (toggleSidebar?: boolean) => void;
  switchChat: (chatId: string) => void;
  updateChatHistory: (chatId: string, newMessages: IChatMessage[]) => void;
  deleteChat: (chatId: string) => void;
  sendMessage: (text: string) => void;
}

const initialChatHistory: IChatHistory = {
  id: "default",
  title: "New Chat",
  lastMessage: "How can I help you today?",
  timestamp: new Date(),
  messages: [
    {
      id: "1",
      text: "Hello! I'm Lex AI, your healthcare assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ],
};

const useChatStore = create<IChatState>((set, get) => ({
  currentChatId: "default",
  chatHistories: [initialChatHistory],
  messages: initialChatHistory.messages,
  
  setCurrentChatId: (chatId) => set({ currentChatId: chatId }),
  setChatHistories: (chats) => set((state) => ({ 
    chatHistories: typeof chats === 'function' ? chats(state.chatHistories) : chats 
  })),
  setMessages: (messages) => set((state) => ({ 
    messages: typeof messages === 'function' ? messages(state.messages) : messages 
  })),
  
  createNewChat: (toggleSidebar = false) => {
    const newChatId = `chat_${Date.now()}`;
    const newChat: IChatHistory = {
      id: newChatId,
      title: "New Chat",
      lastMessage: "How can I help you today?",
      timestamp: new Date(),
      messages: [
        {
          id: "1",
          text: "Hello! I'm Lex AI, your healthcare assistant. How can I help you today?",
          isUser: false,
          timestamp: new Date(),
        },
      ],
    };

    set((state) => ({
      chatHistories: [newChat, ...state.chatHistories],
      currentChatId: newChatId,
      messages: newChat.messages,
    }));
    
    // Only toggle the sidebar if explicitly requested
    if (toggleSidebar) {
      useTriggerChatHistory.getState().setIsChatHistoryVisible(false);
    }
  },
  
  switchChat: (chatId) => {
    const { chatHistories } = get();
    const chat = chatHistories.find((c) => c.id === chatId);
    if (chat) {
      set({ 
        currentChatId: chatId,
        messages: chat.messages 
      });
    }
    // Close the sidebar after selecting a chat
    useTriggerChatHistory.getState().setIsChatHistoryVisible();
  },
  
  updateChatHistory: (chatId, newMessages) => {
    set((state) => ({
      chatHistories: state.chatHistories.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: newMessages,
              lastMessage: newMessages[newMessages.length - 1]?.text || "",
              timestamp: new Date(),
              title:
                newMessages.find((m) => m.isUser)?.text?.slice(0, 30) + "..." ||
                "New Chat",
            }
          : chat
      )
    }));
  },
  
  deleteChat: (chatId) => {
    set((state) => {
      const remainingChats = state.chatHistories.filter((chat) => chat.id !== chatId);
      
      // Don't delete the last chat
      if (remainingChats.length === 0) {
        return state;
      }
      
      // If we're deleting the current chat, switch to another one
      if (state.currentChatId === chatId) {
        const newCurrentChat = remainingChats[0];
        return {
          chatHistories: remainingChats,
          currentChatId: newCurrentChat.id,
          messages: newCurrentChat.messages
        };
      }
      
      return {
        chatHistories: remainingChats,
        currentChatId: state.currentChatId,
        messages: state.messages
      };
    });
  },
  
  sendMessage: (text) => {
    const { currentChatId, messages } = get();
    
    const userMessage: IChatMessage = {
      id: `msg_${Date.now()}`,
      text,
      isUser: true,
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    set({ messages: updatedMessages });

    // Simulate AI response
    setTimeout(() => {
      const healthcareResponses = [
        "I understand your concern. Let me help you with that healthcare-related question.",
        "Based on your query, I can assist you with booking an appointment with the right specialist.",
        "That's a great question about your health. Here's what I can tell you...",
        "I'd be happy to help you find the right healthcare service. Let me guide you through the options.",
        "For your safety, I recommend consulting with a healthcare professional about this. I can help you book an appointment.",
        "Let me provide you with some general healthcare information, but please consult with a doctor for personalized advice.",
        "I can help you understand your symptoms better and guide you to the appropriate care.",
        "That's important to address. Would you like me to help you find a nearby healthcare provider?",
      ];

      const aiResponse: IChatMessage = {
        id: `msg_${Date.now() + 1}`,
        text: healthcareResponses[Math.floor(Math.random() * healthcareResponses.length)],
        isUser: false,
        timestamp: new Date(),
      };

      const finalMessages = [...updatedMessages, aiResponse];
      set({ messages: finalMessages });
      get().updateChatHistory(currentChatId, finalMessages);
    }, 1000);
  }
}));

export { useTriggerChatHistory, useChatStore };