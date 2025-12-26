import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/supabase'

export function usePointBalance() {
  const [balance, setBalance] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch user's point balance
  const fetchBalance = async () => {
    try {
      setLoading(true)
      setError(null)

      // Get current user
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setBalance(0)
        setLoading(false)
        return
      }

      // Fetch user's total points
      const { data, error } = await supabase
        .from('user_points')
        .select('total_points')
        .eq('user_id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        // PGRST116 = no rows returned (user has no points yet)
        throw error
      }

      setBalance(data?.total_points || 0)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching balance:', err)
      setBalance(0)
    } finally {
      setLoading(false)
    }
  }

  // Real-time subscription to balance changes
  useEffect(() => {
    fetchBalance()

    // Subscribe to changes in user_points table
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const channel = supabase
        .channel('user_points_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'user_points',
            filter: `user_id=eq.${user.id}`
          },
          (payload) => {
            console.log('Points changed:', payload)
            if (payload.new?.total_points !== undefined) {
              setBalance(payload.new.total_points)
            }
          }
        )
        .subscribe()

      return () => {
        supabase.removeChannel(channel)
      }
    }

    getUser()
  }, [])

  return {
    balance,
    loading,
    error,
    refreshBalance: fetchBalance
  }
}