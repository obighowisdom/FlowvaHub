import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/supabase'

export function useDailyStreak() {
  const [streak, setStreak] = useState(0)
  const [claimedDays, setClaimedDays] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch user's streak data
  const fetchStreak = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      // Get this week's claims
      const startOfWeek = getStartOfWeek()
      const endOfWeek = getEndOfWeek()

      const { data: claims, error: claimsError } = await supabase
        .from('daily_claims')
        .select('*')
        .eq('user_id', user.id)
        .gte('claim_date', startOfWeek)
        .lte('claim_date', endOfWeek)
        .order('claim_date', { ascending: true })

      if (claimsError) throw claimsError

      // Calculate streak and claimed days
      const currentStreak = await calculateStreak(user.id)
      const claimedDayLetters = claims.map(claim => getDayLetter(claim.day_of_week))

      setStreak(currentStreak)
      setClaimedDays(claimedDayLetters)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching streak:', err)
    } finally {
      setLoading(false)
    }
  }

  // Calculate consecutive streak
  const calculateStreak = async (userId) => {
    try {
      const { data: claims, error } = await supabase
        .from('daily_claims')
        .select('claim_date')
        .eq('user_id', userId)
        .order('claim_date', { ascending: false })

      if (error) throw error
      if (!claims || claims.length === 0) return 0

      let streakCount = 0
      const today = new Date().toISOString().split('T')[0]
      let checkDate = new Date(today)

      for (let i = 0; i < claims.length; i++) {
        const claimDate = claims[i].claim_date
        const expectedDate = checkDate.toISOString().split('T')[0]

        if (claimDate === expectedDate) {
          streakCount++
          checkDate.setDate(checkDate.getDate() - 1)
        } else {
          break
        }
      }

      return streakCount
    } catch (err) {
      console.error('Error calculating streak:', err)
      return 0
    }
  }

  // Claim daily points
  const claimDailyPoints = async () => {
    try {
      setError(null)

      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const today = new Date().toISOString().split('T')[0]
      const dayOfWeek = new Date().toLocaleDateString('en-US', { weekday: 'long' })

      // Check if already claimed today
      const { data: existingClaim } = await supabase
        .from('daily_claims')
        .select('*')
        .eq('user_id', user.id)
        .eq('claim_date', today)
        .single()

      if (existingClaim) {
        throw new Error('You have already claimed points today!')
      }

      // Insert claim (5 points per day)
      const { data, error } = await supabase
        .from('daily_claims')
        .insert({
          user_id: user.id,
          claim_date: today,
          points: 5,
          day_of_week: dayOfWeek
        })
        .select()
        .single()

      if (error) throw error

      // Refresh data
      await fetchStreak()

      return { success: true, data }
    } catch (err) {
      setError(err.message)
      console.error('Error claiming points:', err)
      return { success: false, error: err.message }
    }
  }

  // Check if today is claimed
  const isTodayClaimed = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
    const todayLetter = getDayLetter(today)
    return claimedDays.includes(todayLetter)
  }

  useEffect(() => {
    fetchStreak()
  }, [])

  return {
    streak,
    claimedDays,
    loading,
    error,
    claimDailyPoints,
    isTodayClaimed,
    refreshStreak: fetchStreak
  }
}

// Helper functions
function getStartOfWeek() {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? -6 : 1)
  const monday = new Date(now.setDate(diff))
  return monday.toISOString().split('T')[0]
}

function getEndOfWeek() {
  const now = new Date()
  const day = now.getDay()
  const diff = now.getDate() - day + (day === 0 ? 0 : 7)
  const sunday = new Date(now.setDate(diff))
  return sunday.toISOString().split('T')[0]
}

function getDayLetter(dayOfWeek) {
  const dayMap = {
    'Monday': 'M',
    'Tuesday': 'T',
    'Wednesday': 'W',
    'Thursday': 'T',
    'Friday': 'F',
    'Saturday': 'S',
    'Sunday': 'S'
  }
  return dayMap[dayOfWeek] || ''
}