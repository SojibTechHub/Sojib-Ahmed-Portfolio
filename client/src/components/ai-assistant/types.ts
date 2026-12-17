import { PROFILE_INFO } from '../../utils/constants';

export type ChatRole = 'user' | 'assistant';

export interface ChatMessageData {
  id: string;
  role: ChatRole;
  content: string;
}

export const ASSISTANT_NAME = 'Sojib';
export const ASSISTANT_TITLE = 'Sojib AI Assistant';
export const ASSISTANT_AVATAR_SRC = PROFILE_INFO.photo;
export const CHAT_WINDOW_ID = 'sojib-ai-assistant-chat';
export const MAX_MESSAGE_LENGTH = 2_000;
