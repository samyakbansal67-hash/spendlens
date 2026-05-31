-- SpendLens Database Schema
-- Run this in Supabase SQL Editor (free tier)

-- Profiles
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  name text,
  avatar_url text,
  plan text default 'free' check (plan in ('free','pro','team')),
  created_at timestamptz default now()
);

-- Organizations
create table organizations (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  created_by uuid references auth.users not null,
  created_at timestamptz default now()
);

create table org_members (
  org_id uuid references organizations on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  role text default 'member' check (role in ('owner','admin','member')),
  joined_at timestamptz default now(),
  primary key (org_id, user_id)
);

-- Projects
create table projects (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations on delete cascade not null,
  name text not null,
  budget_monthly numeric(10,2) default 100.00,
  budget_daily numeric(10,2) default 10.00,
  auto_kill_loops boolean default true,
  created_at timestamptz default now()
);

-- Virtual API Keys
create table api_keys (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects on delete cascade not null,
  name text not null,
  key_prefix text not null,
  key_hash text not null unique,
  provider text not null check (provider in ('openai','anthropic','google','bedrock')),
  real_key_encrypted text not null,
  budget_daily numeric(10,2),
  budget_monthly numeric(10,2),
  allowed_models text[] default '{}',
  is_active boolean default true,
  total_spend numeric(10,4) default 0,
  total_requests integer default 0,
  created_at timestamptz default now()
);

-- Provider Pricing
create table provider_pricing (
  id uuid default gen_random_uuid() primary key,
  provider text not null,
  model text not null,
  input_cost_per_1m numeric(10,6) not null,
  output_cost_per_1m numeric(10,6) not null,
  updated_at timestamptz default now()
);

INSERT INTO provider_pricing (provider, model, input_cost_per_1m, output_cost_per_1m) VALUES
('openai', 'gpt-4o', 2.50, 10.00),
('openai', 'gpt-4o-mini', 0.15, 0.60),
('openai', 'gpt-4-turbo', 10.00, 30.00),
('openai', 'gpt-3.5-turbo', 0.50, 1.50),
('openai', 'o1-preview', 15.00, 60.00),
('openai', 'o1-mini', 3.00, 12.00),
('openai', 'text-embedding-3-small', 0.02, 0.00),
('openai', 'text-embedding-3-large', 0.13, 0.00),
('anthropic', 'claude-3-5-sonnet-20241022', 3.00, 15.00),
('anthropic', 'claude-3-haiku-20240307', 0.25, 1.25),
('anthropic', 'claude-3-opus-20240229', 15.00, 75.00),
('google', 'gemini-1.5-pro', 1.25, 5.00),
('google', 'gemini-1.5-flash', 0.075, 0.30),
('bedrock', 'claude-3-5-sonnet', 3.00, 15.00);

-- Request Logs
create table request_logs (
  id uuid default gen_random_uuid() primary key,
  api_key_id uuid references api_keys not null,
  project_id uuid references projects not null,
  model text not null,
  endpoint text not null,
  prompt_tokens integer default 0,
  completion_tokens integer default 0,
  total_tokens integer default 0,
  cost_usd numeric(10,6) not null,
  latency_ms integer,
  status text default 'success' check (status in ('success','error','budget_exceeded','loop_killed','rate_limited')),
  is_loop boolean default false,
  routed_from_model text,
  created_at timestamptz default now()
);

create index idx_request_logs_key on request_logs(api_key_id, created_at desc);
create index idx_request_logs_project on request_logs(project_id, created_at desc);
create index idx_request_logs_created on request_logs(created_at desc);

-- Alerts
create table alerts (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references projects on delete cascade not null,
  api_key_id uuid references api_keys,
  type text not null check (type in ('budget_50','budget_80','budget_100','loop_detected','model_routed','key_disabled')),
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- Subscriptions
create table subscriptions (
  id uuid default gen_random_uuid() primary key,
  org_id uuid references organizations not null,
  provider text not null check (provider in ('lemonsqueezy','razorpay')),
  provider_customer_id text,
  provider_subscription_id text,
  plan text not null default 'free' check (plan in ('free','pro','team')),
  status text default 'active' check (status in ('active','past_due','canceled','inactive')),
  current_period_start timestamptz,
  current_period_end timestamptz,
  created_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table organizations enable row level security;
alter table org_members enable row level security;
alter table projects enable row level security;
alter table api_keys enable row level security;
alter table provider_pricing enable row level security;
alter table request_logs enable row level security;
alter table alerts enable row level security;
alter table subscriptions enable row level security;

-- RLS Policies
create policy "Users see own profile" on profiles for select using (auth.uid() = id);
create policy "Users update own profile" on profiles for update using (auth.uid() = id);
create policy "Users insert own profile" on profiles for insert with check (auth.uid() = id);

create policy "Members see their orgs" on organizations for select using (
  exists (select 1 from org_members where org_id = id and user_id = auth.uid())
);
create policy "Owners insert orgs" on organizations for insert with check (
  auth.uid() = created_by
);
create policy "Owners update orgs" on organizations for update using (
  exists (select 1 from org_members where org_id = id and user_id = auth.uid() and role = 'owner')
);

create policy "Members see membership" on org_members for select using (user_id = auth.uid());
create policy "Owners manage members" on org_members for all using (
  exists (select 1 from org_members om where om.org_id = org_members.org_id and om.user_id = auth.uid() and om.role = 'owner')
);

create policy "Members see projects" on projects for select using (
  exists (select 1 from org_members where org_id = projects.org_id and user_id = auth.uid())
);
create policy "Members insert projects" on projects for insert with check (
  exists (select 1 from org_members where org_id = projects.org_id and user_id = auth.uid())
);
create policy "Members update projects" on projects for update using (
  exists (select 1 from org_members where org_id = projects.org_id and user_id = auth.uid())
);
create policy "Members delete projects" on projects for delete using (
  exists (select 1 from org_members where org_id = projects.org_id and user_id = auth.uid())
);

create policy "Members see api keys" on api_keys for select using (
  exists (select 1 from projects p join org_members om on om.org_id = p.org_id where p.id = api_keys.project_id and om.user_id = auth.uid())
);
create policy "Members manage api keys" on api_keys for all using (
  exists (select 1 from projects p join org_members om on om.org_id = p.org_id where p.id = api_keys.project_id and om.user_id = auth.uid())
);

create policy "Anyone read pricing" on provider_pricing for select using (true);

create policy "Members see request logs" on request_logs for select using (
  exists (select 1 from projects p join org_members om on om.org_id = p.org_id where p.id = request_logs.project_id and om.user_id = auth.uid())
);
create policy "Service insert logs" on request_logs for insert with check (true);
create policy "Members delete logs" on request_logs for delete using (
  exists (select 1 from projects p join org_members om on om.org_id = p.org_id where p.id = request_logs.project_id and om.user_id = auth.uid())
);

create policy "Members see alerts" on alerts for select using (
  exists (select 1 from projects p join org_members om on om.org_id = p.org_id where p.id = alerts.project_id and om.user_id = auth.uid())
);
create policy "Members manage alerts" on alerts for all using (
  exists (select 1 from projects p join org_members om on om.org_id = p.org_id where p.id = alerts.project_id and om.user_id = auth.uid())
);

create policy "Members see subscriptions" on subscriptions for select using (
  exists (select 1 from org_members where org_id = subscriptions.org_id and user_id = auth.uid())
);
create policy "Owners manage subscriptions" on subscriptions for all using (
  exists (select 1 from org_members where org_id = subscriptions.org_id and user_id = auth.uid() and role = 'owner')
);

-- Auto-create profile + personal org on signup
create or replace function handle_new_user()
returns trigger as $$
declare
  org_id uuid;
begin
  insert into profiles (id, email, name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'name', new.raw_user_meta_data->>'avatar_url');
  
  insert into organizations (name, created_by)
  values (coalesce(new.raw_user_meta_data->>'name', new.email), new.id)
  returning id into org_id;
  
  insert into org_members (org_id, user_id, role)
  values (org_id, new.id, 'owner');
  
  insert into subscriptions (org_id, provider, plan, status)
  values (org_id, 'none', 'free', 'active');
  
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
