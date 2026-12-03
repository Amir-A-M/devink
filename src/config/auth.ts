import 'server-only'

export const authAvailable = Boolean(process.env.API_URL?.trim())
