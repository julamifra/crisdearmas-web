import { createClient } from '@supabase/supabase-js'
import { supabasePublishableKey, supabaseUrl } from './config.js'

export const adminClient = supabaseUrl && supabasePublishableKey
  ? createClient(supabaseUrl, supabasePublishableKey, { auth: { detectSessionInUrl: false } })
  : null

export async function adminRpc(name, params, signal) {
  const request = adminClient.rpc(name, params)
  const { data, error } = await (signal ? request.abortSignal(signal) : request)
  if (error) throw error
  return data
}
