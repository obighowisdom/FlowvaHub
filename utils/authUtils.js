import { supabase } from '@/lib/supabase/supabase'

// Check if user is authenticated
export async function isAuthenticated() {
  const { data: { user } } = await supabase.auth.getUser()
  return !!user
}

// Get current user
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser()
  return error ? null : user
}

// Require authentication (redirect if not logged in)
export async function requireAuth(redirectTo = '/login') {
  const user = await getCurrentUser()
  
  if (!user && typeof window !== 'undefined') {
    window.location.href = redirectTo
    return null
  }
  
  return user
}
