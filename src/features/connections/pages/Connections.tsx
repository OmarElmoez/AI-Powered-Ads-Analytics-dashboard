import { Card, CardAction, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import ShopifyIcon from '../assests/shopify-icon.svg?react'
import GoogleIcon from '../assests/google-ads-icon.svg?react'
import MetaIcon from '../assests/meta-logo.svg?react'
import { Button } from "@/components/ui/button.tsx";
import { useState } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog.tsx";
import type { TPlatform } from "@/features/connections/types";
import { useSearchParams } from "react-router-dom";
import { useConnectPlatform, usePlatformAccounts } from "@/features/connections/hooks";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group.tsx";
import { Field, FieldLabel } from "@/components/ui/field.tsx";


const Connections = () => {
  // const [openGoogleDialog, setOpenGoogleDialog] = useState(false)
  // const [openMetaDialog, setOpenMetaDialog] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  const [selectedAccountId, setSelectedAccountId] = useState<string | undefined>()

  const [searchParams] = useSearchParams()
  const platform = searchParams.get('platform') as TPlatform

  const google = useConnectPlatform('google')
  const meta = useConnectPlatform('meta')

  const {
    data: accounts,
    isLoading: isFetchingAccounts,
  } = usePlatformAccounts(platform)


  return (
    <>
      <header className="flex gap-4 [&>div]:flex-1">
        {/* ==================== SHOPIFY ==================== */}
        <Card>
          <CardHeader className="justify-center gap-4">
            <ShopifyIcon className="mx-auto" />
            <CardTitle>Shopify</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction className="w-full">
              <Button variant="outline" color="secondary" className="w-full">Connect</Button>
            </CardAction>
          </CardFooter>
        </Card>

        {/* ==================== GOOGLE ==================== */}
        <Card>
          <CardHeader className="justify-center gap-4">
            <GoogleIcon className="mx-auto" />
            <CardTitle>Google Ads</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction className="w-full" onClick={() => google.mutate()}>
              <Button variant="outline" color="secondary" className="w-full">
                {google.isPending ? <LoadingSpinner size={4} /> : "Connect"}
              </Button>
            </CardAction>
          </CardFooter>
        </Card>

        {/* ==================== META ==================== */}
        <Card>
          <CardHeader className="justify-center gap-4">
            <MetaIcon className="mx-auto w-6 h-6" />
            <CardTitle>Meta Ads</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction className="w-full" onClick={() => meta.mutate()}>
              <Button variant="outline" color="secondary" className="w-full">
                {meta.isPending ? <LoadingSpinner size={4} /> : "Connect"}
              </Button>
            </CardAction>
          </CardFooter>
        </Card>
      </header>

      {/* ==================== GOOGLE DIALOG ==================== */}
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Choose your account?</DialogTitle>
          </DialogHeader>
          {isFetchingAccounts && <LoadingSpinner size={10} />}
          {!isFetchingAccounts && <RadioGroup
            value={selectedAccountId}
            onValueChange={setSelectedAccountId}
            className="flex flex-col gap-3"
          >
            {accounts?.map((account:any) => {
              const id = `account-${account.id}`

              return (
                <Field orientation="horizontal" key={account.id}>
                  <RadioGroupItem value={account.id} id={id}/>

                  <FieldLabel
                    htmlFor={id}
                    className="font-normal"
                  >
                    {account.name}
                  </FieldLabel>
                </Field>
              )
            })}
          </RadioGroup>}
        </DialogContent>
      </Dialog>

      {/* ==================== META DIALOG ==================== */}
      {/*<Dialog open={openMetaDialog} onOpenChange={setOpenMetaDialog}>*/}
      {/*  <DialogContent>*/}
      {/*    <DialogHeader>*/}
      {/*      <DialogTitle>Are you absolutely sure?</DialogTitle>*/}
      {/*      <DialogDescription>*/}
      {/*        This action cannot be undone. This will permanently delete your account*/}
      {/*        and remove your data from our servers.*/}
      {/*      </DialogDescription>*/}
      {/*    </DialogHeader>*/}
      {/*  </DialogContent>*/}
      {/*</Dialog>*/}

      {/* ==================== TABLE ==================== */}
      <Table className="mt-10">
        <TableHeader>
          <TableRow>
            <TableHead>Platform</TableHead>
            <TableHead>Integration name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">
              <div className="flex items-center gap-2">
                <MetaIcon />
                <span>Meta Ads</span>
              </div>
            </TableCell>
            <TableCell>SPRWMN</TableCell>
            <TableCell>tarek@otomatika.tech</TableCell>
            <TableCell className="text-right">
              <Button variant="destructive" color="secondary" size="sm">Disconnect</Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </>
  )
}

export default Connections