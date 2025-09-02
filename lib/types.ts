export type PollOption = {
  id: string;
  label: string;
  votes: number;
};

export type Poll = {
  id: string;
  title: string;
  description?: string;
  options: PollOption[];
};

export type User = {
  id: string;
  email: string;
  name?: string;
};

 
