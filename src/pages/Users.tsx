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
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { EditUserModal } from '@/components/users/EditUserModal'
import { AddUserModal } from '@/components/users/AddUserModal'
import { ResetPasswordModal } from '@/components/users/ResetPasswordModal'
import { UserActions } from '@/components/users/UserActions'
import { ShieldAlert, Users as UsersIcon, Search, Plus } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export interface CombinedUser {
  id: string
  name: string | null
  email: string
  role: string | null
  isActive: boolean
  photo_url?: string | null
}

export default function Users() {
  const { role } = useAuth()
  const [users, setUsers] = useState<CombinedUser[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState<CombinedUser | null>(null)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [resetModalOpen, setResetModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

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

      const combined = profilesRes.data.map((p: any) => ({
        id: p.id,
        name: p.name,
        email: p.email,
        role: rolesMap.get(p.id) || null,
        isActive: p.is_active ?? false,
        photo_url: p.photo_url,
      }))

      setUsers(combined)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (role === 'admin' || role === 'superusuario') {
      fetchUsers()
    }
  }, [role])

  if (role !== 'admin' && role !== 'superusuario') {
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

  const filteredUsers = users.filter((user) => {
    const term = searchTerm.toLowerCase()
    return (
      (user.name?.toLowerCase() || '').includes(term) || user.email.toLowerCase().includes(term)
    )
  })

  return (
    <div className="flex flex-col h-full animate-fade-in-up space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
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
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              type="search"
              placeholder="Buscar usuário..."
              className="pl-9 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button onClick={() => setAddModalOpen(true)} className="w-full sm:w-auto">
            <Plus className="w-4 h-4 mr-2" />
            Adicionar Usuário
          </Button>
        </div>
      </div>

      <Card className="shadow-sm border-slate-200 overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50">
              <TableRow>
                <TableHead className="font-semibold text-slate-700">Nome / Foto</TableHead>
                <TableHead className="font-semibold text-slate-700">E-mail</TableHead>
                <TableHead className="font-semibold text-slate-700">Role</TableHead>
                <TableHead className="font-semibold text-slate-700 text-center">Status</TableHead>
                <TableHead className="w-[80px] font-semibold text-slate-700 text-right">
                  Ações
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id} className="transition-colors hover:bg-slate-50">
                  <TableCell className="font-medium text-slate-900">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9 border border-slate-100 shadow-sm">
                        <AvatarImage src={user.photo_url || ''} className="object-cover" />
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </AvatarFallback>
                      </Avatar>
                      <span>
                        {user.name || (
                          <span className="text-slate-400 italic font-normal">Não informado</span>
                        )}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-600">{user.email}</TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 capitalize border border-slate-200">
                      {user.role || 'Sem atribuição'}
                    </span>
                  </TableCell>
                  <TableCell className="text-center">
                    {user.isActive ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Ativo
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                        Inativo
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <UserActions
                      user={user}
                      onEdit={(u) => {
                        setSelectedUser(u)
                        setEditModalOpen(true)
                      }}
                      onResetPassword={(u) => {
                        setSelectedUser(u)
                        setResetModalOpen(true)
                      }}
                      onStatusChange={fetchUsers}
                    />
                  </TableCell>
                </TableRow>
              ))}
              {!loading && filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    {searchTerm
                      ? 'Nenhum usuário encontrado para a busca.'
                      : 'Nenhum usuário encontrado na base de dados.'}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <EditUserModal
        user={selectedUser}
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        onSuccess={fetchUsers}
      />
      <ResetPasswordModal
        user={selectedUser}
        open={resetModalOpen}
        onOpenChange={setResetModalOpen}
      />
      <AddUserModal open={addModalOpen} onOpenChange={setAddModalOpen} onSuccess={fetchUsers} />
    </div>
  )
}
