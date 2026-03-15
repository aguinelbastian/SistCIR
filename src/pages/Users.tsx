import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/use-auth'
import { supabase } from '@/lib/supabase/client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { EditUserModal } from '@/components/users/EditUserModal'
import { ShieldAlert, Users as UsersIcon } from 'lucide-react'

export interface CombinedUser {
  id: string
  name: string | null
  email: string
  role: string | null
}

export default function Users() {
  const { role } = useAuth()
  const [users, setUsers] = useState<CombinedUser[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState<CombinedUser | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const [profilesRes, rolesRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('user_roles').select('*'),
      ])

      if (profilesRes.error) throw profilesRes.error
      if (rolesRes.error) throw rolesRes.error

      const rolesMap = new Map(rolesRes.data.map((r) => [r.user_id, r.role]))

      const combined = profilesRes.data.map((p) => ({
        id: p.id,
        name: p.name,
        email: p.email,
        role: rolesMap.get(p.id) || null,
      }))

      setUsers(combined)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (role === 'admin') {
      fetchUsers()
    }
  }, [role])

  if (role !== 'admin') {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center text-muted-foreground animate-fade-in-up">
        <ShieldAlert className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <h2 className="text-xl font-semibold text-slate-800">Acesso Restrito</h2>
        <p className="mt-2 text-sm text-center max-w-md">
          Esta página é dedicada à gestão de usuários e só pode ser acessada por administradores do
          sistema.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <UsersIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Gestão de Usuários</h1>
          <p className="text-sm text-slate-500 mt-1">
            Visualize todos os participantes do sistema e gerencie seus acessos.
          </p>
        </div>
      </div>

      <Card className="shadow-sm border-slate-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="font-semibold text-slate-700">Nome</TableHead>
                <TableHead className="font-semibold text-slate-700">E-mail</TableHead>
                <TableHead className="font-semibold text-slate-700">Role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow
                  key={user.id}
                  onClick={() => {
                    setSelectedUser(user)
                    setModalOpen(true)
                  }}
                  className="cursor-pointer transition-colors hover:bg-slate-50"
                >
                  <TableCell className="font-medium text-slate-900">
                    {user.name || <span className="text-slate-400 italic">Não informado</span>}
                  </TableCell>
                  <TableCell className="text-slate-600">{user.email}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 capitalize border border-slate-200">
                      {user.role || 'Sem atribuição'}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
              {!loading && users.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="h-32 text-center text-muted-foreground">
                    Nenhum usuário encontrado na base de dados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <EditUserModal
        user={selectedUser}
        open={modalOpen}
        onOpenChange={setModalOpen}
        onSuccess={fetchUsers}
      />
    </div>
  )
}
