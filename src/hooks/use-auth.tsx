import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'

export type UserRole = 'surgeon' | 'finance' | 'opme' | 'nursing' | 'admin' | 'superusuario' | null

interface AuthContextType {
  user: User | null
  session: Session | null
  role: UserRole
  name: string | null
  photoUrl: string | null
  isActive: boolean | null
  signUp: (email: string, password: string) => Promise<{ error: any }>
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<{ error: any }>
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within an AuthProvider')
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [role, setRole] = useState<UserRole>(null)
  const [name, setName] = useState<string | null>(null)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [isActive, setIsActive] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (!session?.user) {
        setLoading(false)
      }
    })

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      if (!session?.user) {
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (user?.id) {
      const fetchUserData = async () => {
        try {
          const [roleRes, profileRes] = await Promise.all([
            supabase.from('user_roles').select('role').eq('user_id', user.id).maybeSingle(),
            supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
          ])

          if (!roleRes.error && roleRes.data) {
            setRole(roleRes.data.role as UserRole)
          } else {
            setRole(null)
          }

          if (!profileRes.error && profileRes.data) {
            const profile = profileRes.data as any
            setIsActive(profile.is_active ?? false)
            setName(profile.name ?? null)
            setPhotoUrl(profile.photo_url ?? null)
          } else {
            setIsActive(false)
            setName(null)
            setPhotoUrl(null)
          }
        } catch (e) {
          console.error('Error fetching user data:', e)
          setRole(null)
          setIsActive(false)
          setName(null)
          setPhotoUrl(null)
        } finally {
          setLoading(false)
        }
      }
      fetchUserData()
    } else {
      setRole(null)
      setIsActive(null)
      setName(null)
      setPhotoUrl(null)
    }
  }, [user?.id])

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/` },
    })
    return { error }
  }

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return { error }
  }

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  }

  return (
    <AuthContext.Provider
      value={{ user, session, role, name, photoUrl, isActive, signUp, signIn, signOut, loading }}
    >
      {children}
    </AuthContext.Provider>
  )
}
