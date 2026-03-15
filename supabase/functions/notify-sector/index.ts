import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const telegramBotToken = Deno.env.get('TELEGRAM_BOT_TOKEN')
const supabaseUrl = Deno.env.get('SUPABASE_URL')
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
const resendApiKey = Deno.env.get('RESEND_API_KEY')

const supabase = createClient(supabaseUrl!, supabaseServiceKey!)

serve(async (req) => {
  try {
    const payload = await req.json()
    console.log('1. Payload recebido do banco:', JSON.stringify(payload))

    const record = payload.record
    if (!record || !record.status) {
      throw new Error('Payload inválido: registro ou status ausente.')
    }

    const status = record.status
    let sectorName = ''

    // MÁQUINA DE ESTADOS E ROTEAMENTO
    if (status === 'requested') {
      sectorName = 'Financeiro'
    } else if (status === 'budget_approved') {
      sectorName = 'OPME'
    } else if (status === 'materials_separated') {
      sectorName = 'Enfermagem_Robotica'
    } else if (status === 'nursing_confirmed') {
      // FLUXO DE E-MAIL PARA O CIRURGIÃO
      console.log('2. Status nursing_confirmed: Iniciando disparo de e-mail para o cirurgião.')

      const surgeonId = record.surgeon_id
      if (!surgeonId) throw new Error('surgeon_id ausente no registro da cirurgia.')

      // Bypass de schema para ler o e-mail do cirurgião na tabela auth.users
      const { data: userData, error: userError } = await supabase.auth.admin.getUserById(surgeonId)

      if (userError || !userData.user) {
        throw new Error(`Erro ao buscar dados do cirurgião no auth: ${userError?.message}`)
      }

      const surgeonEmail = userData.user.email
      console.log(`3. E-mail do cirurgião recuperado: ${surgeonEmail}`)

      // Disparo via API do Resend
      const emailResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'SistCIR Notificações <onboarding@resend.dev>', // E-mail padrão de teste do Resend
          to: surgeonEmail,
          subject: `✅ Confirmação de Cirurgia Robótica: Paciente ${record.patient_name}`,
          html: `
            <div style="font-family: sans-serif; color: #333;">
              <h2>Sua cirurgia foi confirmada!</h2>
              <p>Doutor(a), o agendamento da cirurgia robótica passou por todas as etapas de validação (Financeiro, OPME e Enfermagem) e está <b>confirmado</b>.</p>
              <hr />
              <ul>
                <li><b>Paciente:</b> ${record.patient_name}</li>
                <li><b>Prontuário:</b> ${record.medical_record}</li>
                <li><b>Status Atual:</b> Agendamento Confirmado</li>
              </ul>
              <hr />
              <p><small>Este é um e-mail automático do sistema SistCIR.</small></p>
            </div>
          `,
        }),
      })

      if (!emailResponse.ok) {
        const errText = await emailResponse.text()
        throw new Error(`Falha na API do Resend: ${errText}`)
      }

      console.log('4. E-mail enviado com sucesso.')
      return new Response(JSON.stringify({ success: true, method: 'email' }), { status: 200 })
    }

    // FLUXO DE TELEGRAM PARA A OPERAÇÃO (Financeiro, OPME, Enfermagem)
    console.log(`2. Status é '${status}'. Setor a ser notificado via Telegram: '${sectorName}'`)

    const { data: sector, error } = await supabase
      .from('sectors')
      .select('telegram_chat_id')
      .eq('name', sectorName)
      .single()

    if (error || !sector || !sector.telegram_chat_id) {
      throw new Error(`Erro ao buscar ID do Telegram para o setor ${sectorName}`)
    }

    const chatId = sector.telegram_chat_id
    const message = `🔔 <b>Nova Atualização de Cirurgia</b>\n\n👤 <b>Paciente:</b> ${record.patient_name}\n📋 <b>Prontuário:</b> ${record.medical_record}\n🔄 <b>Novo Status:</b> ${status}\n\nPor favor, verifique o painel.`

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${telegramBotToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'HTML',
        }),
      },
    )

    if (!telegramResponse.ok) {
      throw new Error(`Falha no Telegram: ${await telegramResponse.text()}`)
    }

    console.log('3. Telegram enviado com sucesso.')
    return new Response(JSON.stringify({ success: true, method: 'telegram' }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('ERRO FATAL:', error.message)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
