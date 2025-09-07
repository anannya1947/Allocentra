export type Server = {
  id: string
  ip: string
  credentials: string
  model: string
  controllers: string
  drives: string
  license: string
  nic: string
  os: string
  status?: 'online' | 'offline' | 'maintenance'
}
