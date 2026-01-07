export type TOrganization = {
  type: string,
  title: string,
  description: string,
  available: boolean
}


export type TUser = {
  id: string,
  firstName: string,
  lastName: string,
  email: string,
  image: string | undefined,
  createdAt: string,
  updatedAt: string,
  role: "Owner" | "Member" | null,
  organization_type: "Brand" | "Agency" | null,
  agencyId: string | null,
  agency: {
    id: string,
    name: string,
    logo: string
  },
  brandId: string | null,

  brand: {
    id: string,
    name: string,
    logo: string
  }
}
