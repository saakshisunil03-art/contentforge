-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.automations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scheduled_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Workspaces policies (owners and members can access)
CREATE POLICY "workspaces_select" ON public.workspaces FOR SELECT USING (
  owner_id = auth.uid() OR 
  id IN (SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid())
);
CREATE POLICY "workspaces_insert" ON public.workspaces FOR INSERT WITH CHECK (owner_id = auth.uid());
CREATE POLICY "workspaces_update" ON public.workspaces FOR UPDATE USING (owner_id = auth.uid());
CREATE POLICY "workspaces_delete" ON public.workspaces FOR DELETE USING (owner_id = auth.uid());

-- Workspace members policies
CREATE POLICY "workspace_members_select" ON public.workspace_members FOR SELECT USING (
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid()) OR
  user_id = auth.uid()
);
CREATE POLICY "workspace_members_insert" ON public.workspace_members FOR INSERT WITH CHECK (
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);
CREATE POLICY "workspace_members_delete" ON public.workspace_members FOR DELETE USING (
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);

-- Content policies (workspace members can access)
CREATE POLICY "content_select" ON public.content FOR SELECT USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "content_insert" ON public.content FOR INSERT WITH CHECK (
  user_id = auth.uid() AND
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "content_update" ON public.content FOR UPDATE USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "content_delete" ON public.content FOR DELETE USING (
  user_id = auth.uid() OR
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);

-- Content versions policies
CREATE POLICY "content_versions_select" ON public.content_versions FOR SELECT USING (
  content_id IN (SELECT id FROM public.content)
);
CREATE POLICY "content_versions_insert" ON public.content_versions FOR INSERT WITH CHECK (
  user_id = auth.uid() AND content_id IN (SELECT id FROM public.content)
);

-- Media policies
CREATE POLICY "media_select" ON public.media FOR SELECT USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "media_insert" ON public.media FOR INSERT WITH CHECK (
  user_id = auth.uid() AND
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "media_delete" ON public.media FOR DELETE USING (
  user_id = auth.uid() OR
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);

-- Templates policies (public templates are readable by all, private by workspace members)
CREATE POLICY "templates_select" ON public.templates FOR SELECT USING (
  is_public = TRUE OR
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "templates_insert" ON public.templates FOR INSERT WITH CHECK (
  user_id = auth.uid()
);
CREATE POLICY "templates_update" ON public.templates FOR UPDATE USING (
  user_id = auth.uid() OR
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);
CREATE POLICY "templates_delete" ON public.templates FOR DELETE USING (
  user_id = auth.uid() OR
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);

-- Automations policies
CREATE POLICY "automations_select" ON public.automations FOR SELECT USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "automations_insert" ON public.automations FOR INSERT WITH CHECK (
  user_id = auth.uid() AND
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "automations_update" ON public.automations FOR UPDATE USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "automations_delete" ON public.automations FOR DELETE USING (
  user_id = auth.uid() OR
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);

-- Scheduled posts policies
CREATE POLICY "scheduled_posts_select" ON public.scheduled_posts FOR SELECT USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "scheduled_posts_insert" ON public.scheduled_posts FOR INSERT WITH CHECK (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "scheduled_posts_update" ON public.scheduled_posts FOR UPDATE USING (
  workspace_id IN (
    SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    UNION
    SELECT workspace_id FROM public.workspace_members WHERE user_id = auth.uid()
  )
);
CREATE POLICY "scheduled_posts_delete" ON public.scheduled_posts FOR DELETE USING (
  workspace_id IN (SELECT id FROM public.workspaces WHERE owner_id = auth.uid())
);

-- AI generations policies
CREATE POLICY "ai_generations_select" ON public.ai_generations FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "ai_generations_insert" ON public.ai_generations FOR INSERT WITH CHECK (user_id = auth.uid());
