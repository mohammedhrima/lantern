export type Me = {
  id: number;
  email: string;
  displayName?: string;
  bio?: string;
  desk?: string;
  createdAt?: number;
};

export type Token = {
  access_token: string;
  token_type: string;
};

export type Chat = {
  id: number;
  userId: number;
  title: string;
  pinned?: number;
  archived?: number;
  preview?: string;
  volumeId?: number;
  updatedAt?: number;
};

export type Message = {
  id: number;
  chatId: number;
  role: string;
  content: string;
  tokens?: number;
  createdAt?: number;
};

export type History = {
  messages: Message[];
};

export type ChatReply = {
  response: string;
  chatId: number;
};

export type Health = {
  status: string;
  model: string;
  brain?: string;
  volumes?: number;
  lamps?: number;
};

export type Volume = {
  id: number;
  userId: number;
  slug: string;
  title: string;
  author: string;
  year: number;
  pages: number;
  room: string;
  status: string;
  tone: string;
  blurb: string;
  about: string;
  rating: number;
};

export type Lamp = {
  id: number;
  userId: number;
  name: string;
  model: string;
  temperature: number;
  contextChars: number;
  voice: string;
  notes: string;
  room: string;
};

export type Tag = {
  id: number;
  userId: number;
  name: string;
  hue: number;
  kind: string;
};

export type Note = {
  id: number;
  userId: number;
  volumeId: number;
  kind: string;
  body: string;
  pinned: number;
};

export type Stats = {
  users: number;
  sessions: number;
  chats: number;
  messages: number;
  volumes: number;
  lamps: number;
  notes: number;
  marks: number;
  tags: number;
};
