import { adminClient, adminRpc } from './supabase/client.js'

const accessStatuses = ['authorized', 'mfa_required', 'denied']

export const isAdminAuthConfigured = Boolean(adminClient)

export function subscribeToAdminSession(onSession) {
  const { data: { subscription } } = adminClient.auth.onAuthStateChange((_event, session) => {
    onSession(session)
  })
  return () => subscription.unsubscribe()
}

export async function signInAdmin(email, password) {
  const { error } = await adminClient.auth.signInWithPassword({ email, password })
  if (error) throw error
}

export async function signOutAdmin() {
  const { error } = await adminClient.auth.signOut({ scope: 'local' })
  if (error) throw error
}

export async function getAdminAccess(signal) {
  const status = await adminRpc('admin_access', undefined, signal)
  if (!accessStatuses.includes(status)) throw new Error('Unexpected admin access status')
  if (status !== 'mfa_required') return { status, factorId: null }

  const { data, error } = await adminClient.auth.mfa.listFactors()
  if (error) throw error
  return { status, factorId: data.totp[0]?.id ?? null }
}

export async function enrollAdminMfa() {
  const { data, error } = await adminClient.auth.mfa.enroll({ factorType: 'totp', issuer: 'Psicohabit' })
  if (error) throw error
  return data
}

export async function verifyAdminMfa(factorId, code) {
  const { error } = await adminClient.auth.mfa.challengeAndVerify({ factorId, code })
  if (error) throw error
}
