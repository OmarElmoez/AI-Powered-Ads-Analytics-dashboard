export type TPlatform = 'meta' | 'google'

export type TAccount = {
  id: string,
  accountName: string,
  accountId: string
}

export type TTableData = {
  adAccountId: string,
  platform: string,
  name: string,
  email: string
}