ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS nickname text NOT NULL DEFAULT '';
ALTER TABLE public.profiles ADD CONSTRAINT profiles_nickname_length CHECK (char_length(nickname) <= 40);