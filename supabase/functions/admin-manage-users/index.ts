import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

// Headers CORS obrigatórios para requisições vindas do frontend
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Tratamento de Preflight request (CORS)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // 1. Inicializa o cliente Supabase com a chave de ADMIN (Bypass de RLS)
    const supabaseAdmin = createClient(supabaseUrl!, supabaseServiceKey!)

    // 2. Verifica quem está fazendo a requisição (Segurança)
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) throw new Error('Token de autorização ausente.')

    const token = authHeader.replace('Bearer ', '')
    const {
      data: { user: requestingUser },
      error: authError,
    } = await supabaseAdmin.auth.getUser(token)

    if (authError || !requestingUser) {
      throw new Error('Não autorizado. Token inválido.')
    }

    // 3. Recebe os dados do frontend
    const { targetUserId, newEmail, newRole, newPassword, isActive, photoUrl } = await req.json()

    if (!targetUserId || !newEmail) {
      throw new Error('ID do usuário alvo e novo e-mail são obrigatórios.')
    }

    // 4. Monta e executa a atualização no auth.users via API Admin
    const updatePayload: any = {
      email: newEmail,
      email_confirm: true, // Força a confirmação automática para não bloquear o usuário
    }

    if (newPassword && newPassword.trim() !== '') {
      updatePayload.password = newPassword.trim()
    }

    const { data: updatedUser, error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
      targetUserId,
      updatePayload,
    )

    if (updateError) throw updateError

    // 5. Atualiza a função (role) na tabela user_roles
    if (newRole) {
      const { error: roleError } = await supabaseAdmin
        .from('user_roles')
        .upsert({ user_id: targetUserId, role: newRole })

      if (roleError) throw roleError
    }

    // 6. Atualiza o status (isActive) e foto na tabela profiles
    const profileUpdates: any = {}
    if (isActive !== undefined) profileUpdates.is_active = isActive
    if (photoUrl !== undefined) profileUpdates.photo_url = photoUrl

    if (Object.keys(profileUpdates).length > 0) {
      const { error: profileError } = await supabaseAdmin
        .from('profiles')
        .update(profileUpdates)
        .eq('id', targetUserId)

      if (profileError) throw profileError
    }

    return new Response(JSON.stringify({ success: true, user: updatedUser.user }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }
})
