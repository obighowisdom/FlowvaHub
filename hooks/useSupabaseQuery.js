import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase/supabase'

export function useSupabaseQuery(table, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const {
    select = '*',
    orderBy = null,
    ascending = true,
    filter = null,
    limit = null,
    enabled = true, 
  } = options

  useEffect(() => {
    if (!enabled) return

    async function fetchData() {
      try {
        setLoading(true)
        setError(null)

        let query = supabase.from(table).select(select)

        // Apply filters if provided
        if (filter) {
          Object.entries(filter).forEach(([key, value]) => {
            query = query.eq(key, value)
          })
        }

        // Apply ordering if provided
        if (orderBy) {
          query = query.order(orderBy, { ascending })
        }

        // Apply limit if provided
        if (limit) {
          query = query.limit(limit)
        }

        const { data, error } = await query

        if (error) throw error

        setData(data)
      } catch (err) {
        setError(err.message)
        console.error('Supabase query error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [table, select, orderBy, ascending, filter, limit, enabled])

  return { data, loading, error }
}