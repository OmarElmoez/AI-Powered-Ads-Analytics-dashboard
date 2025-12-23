import { Card, CardAction, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import ShopifyIcon from '../assests/shopify-icon.svg?react'
import GoogleIcon from '../assests/google-ads-icon.svg?react'
import MetaIcon from '../assests/meta-logo.svg?react'
import { Button } from "@/components/ui/button.tsx";
import { useState } from "react";
import LoadingSpinner from "@/components/shared/LoadingSpinner.tsx";
import { connectPlatform } from "@/features/connections/services";
import { isApiError } from "@/lib/api-helper.ts";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";


const Connections = () => {
  const [loadingGoogle, setLoadingGoogle] = useState(false)

  const connectGooglePlatform = async () => {
    setLoadingGoogle(true)
    const res = await connectPlatform({platform: 'google'})
    if (isApiError(res)) {
      toast.error(res.message)
      setLoadingGoogle(false)
      return;
    }
    setLoadingGoogle(false)
    console.log('from google connection: ', res)
  }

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
            <CardAction className="w-full" onClick={connectGooglePlatform}>
              <Button variant="outline" color="secondary" className="w-full">
                {loadingGoogle ? <LoadingSpinner size={4} /> : "Connect"}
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
            <CardAction className="w-full">
              <Button variant="outline" color="secondary" className="w-full">Connect</Button>
            </CardAction>
          </CardFooter>
        </Card>
      </header>

      {/* ==================== TABLE ==================== */}
      <Table>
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