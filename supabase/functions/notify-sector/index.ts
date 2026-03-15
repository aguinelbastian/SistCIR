import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const TELEGRAM_API_KEY = Deno.env.get('TELEGRAM_BOT_TOKEN')

interface NotificationPayload {
  record: {
    id: string
    patient_name: string
    medical_record: string
    status: string
  }
  old_record: {
    status: string
  }
}

const statusMessages: Record<string, string> = {
  budget_approved: '✅ Orçamento aprovado. Aguardando separação de instrumental.',
  materials_separated: '📦 Instrumental separado. Aguardando confirmação de enfermagem.',
  nursing_confirmed: '🎯 Cirurgia confirmada e agendada.',
}

const sectorMap: Record<string, string> = {
  budget_approved: '-1001234567891', // OPME
  materials_separated: '-1001234567892', // Enfermagem_Robotica
}

serve(async (req: Request) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const payload: NotificationPayload = await req.json()
    const { record, old_record } = payload

    const telegramChatId = sectorMap[record.status]
    if (!telegramChatId) {
      return new Response(JSON.stringify({ success: true, message: 'No notification needed' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    const message = `
🏥 *Atualização de Cirurgia*

📋 Paciente: ${record.patient_name}
🔖 Prontuário: ${record.medical_record}
🆔 ID Solicitação: ${record.id}

${statusMessages[record.status] || 'Status atualizado.'}

⏰ ${new Date().toLocaleString('pt-BR')}
    `.trim()

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_API_KEY}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text: message,
          parse_mode: 'Markdown',
        }),
      },
    )

    if (!telegramResponse.ok) {
      const error = await telegramResponse.text()
      console.error('Telegram error:', error)
      return new Response(JSON.stringify({ error: 'Telegram API failed', details: error }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Notification sent',
        surgical_request_id: record.id,
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    )
  } catch (error) {
    console.error('Edge Function error:', error)
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    )
  }
})
