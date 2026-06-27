import { compare, genSalt, hash } from 'bcryptjs'

export async function hashPassword(password: string): Promise<string> {
  const salt = await genSalt(10)
  return hash(password, salt)
}

export async function verifyPassword(password: string, hashed: string): Promise<boolean> {
  try {
    return await compare(password, hashed)
  } catch {
    return false
  }
}
