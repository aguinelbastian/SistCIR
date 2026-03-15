import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

const supabase = createClient(supabaseUrl, supabaseServiceKey)

interface UserData {
  email: string
  password: string
  role: string
}

serve(async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
    })
  }

  try {
    const users: UserData[] = await req.json()

    const results = []

    for (const user of users) {
      const { data, error } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true,
        user_metadata: {
          user_role: user.role,
        },
      })

      if (error) {
        results.push({
          email: user.email,
          success: false,
          error: error.message,
        })
      } else {
        await supabase.from('user_roles').insert({
          user_id: data.user.id,
          role: user.role,
        })

        results.push({
          email: user.email,
          success: true,
          user_id: data.user.id,
        })
      }
    }

    return new Response(JSON.stringify(results), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
})
