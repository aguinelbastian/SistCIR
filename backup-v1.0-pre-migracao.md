Para que você possa salvar o arquivo diretamente com a extensão **.md**, aqui está o conteúdo bruto em formato Markdown. Basta copiar o código abaixo e salvar em um arquivo chamado `SistCIR_Arquitetura.md`:

```markdown
# SistCIR - DUMP ARQUITETURAL (18/03/2026)
**Tech Lead:** Skip Organizer SistCIR
**Projeto:** Sistema de Orquestração de Cirurgias Robóticas - Hospital SOS Cárdio

---

## 1. SCHEMA DO BANCO DE DADOS (Supabase/PostgreSQL)

### Tipos ENUM
```sql
CREATE TYPE public.surgery_status AS ENUM (
  'requested',              -- Solicitada pelo Cirurgião
  'budget_approved',        -- Financeiro deu OK
  'materials_separated',    -- OPME deu OK
  'nursing_confirmed',      -- Enfermagem confirmou agendamento final
  'canceled_by_hospital',   -- Cancelada pela Enfermagem/Coordenação
  'canceled_by_surgeon'     -- Cancelada pelo próprio Cirurgião
);
```

### Tabelas Principais
```sql
-- Catálogo de Procedimentos
CREATE TABLE public.procedures (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  setup_time_minutes INTEGER DEFAULT 30,
  surgical_time_minutes INTEGER NOT NULL,
  priority_weight INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Solicitações de Cirurgia (Core)
CREATE TABLE public.surgical_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_name TEXT NOT NULL,
  medical_record TEXT NOT NULL,
  surgeon_id UUID REFERENCES auth.users(id),
  procedure_id UUID REFERENCES public.procedures(id),
  status public.surgery_status DEFAULT 'requested',
  scheduled_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gestão de Permissões (RBAC)
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL, -- 'admin', 'nursing', 'surgeon', 'opme', 'finance'
  is_active BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);
```

---

## 2. POLÍTICAS DE RLS (Row Level Security)

### Função de Suporte (Security Definer)
```sql
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$
  SELECT role FROM public.user_roles WHERE user_id = auth.uid() LIMIT 1;
$$;
```

### Políticas de Leitura (SELECT)
```sql
CREATE POLICY "strict_select_surgical_requests" 
ON public.surgical_requests 
FOR SELECT 
USING (
  (auth.uid() = surgeon_id)
  OR 
  (public.get_user_role() IN ('finance', 'opme', 'nursing', 'admin'))
);
```

---

## 3. ESTRUTURA DE TELAS (SKIP)

- **Dashboard:** Tabela com botões condicionais (Aprovar, OPME Ok, Confirmar, Cancelar, Reagendar).
- **Painel Admin PROXI:** Gestão de usuários (Ativação, Senha, Roles).
- **Procedimentos:** CRUD de catálogo (Acesso: Admin/Nursing).
- **Onboarding:** Bloqueio de cirurgiões inativos.

---

## 4. INTEGRAÇÕES (Edge Functions)

### `notify-sector` (Telegram & Resend)
- **Trigger:** Update em `surgical_requests`.
- **Ação:** Notifica o próximo setor via Telegram e envia e-mails de confirmação/cancelamento via Resend.

### `admin-manage-users` (Auth Proxy)
- **Ação:** Altera e-mail/senha via `auth.admin` e dispara e-mail de boas-vindas na ativação.

---

## 5. REGRAS DE NEGÓCIO (Máquina de Estados)
1. **Cirurgião:** Marca, Cancela (própria) e Reagenda (se cancelada por ele).
2. **Financeiro:** Aprova Orçamento.
3. **OPME:** Valida materiais ("OPME Ok").
4. **Enfermagem:** Confirma Agendamento, Cancela (Hospital) e Reagenda (se cancelada pelo Hospital).
```

