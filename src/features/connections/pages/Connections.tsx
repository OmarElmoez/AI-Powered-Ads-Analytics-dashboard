import { Card, CardAction, CardFooter, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import ShopifyIcon from '../assests/shopify-icon.svg?react'
import GoogleIcon from '../assests/google-ads-icon.svg?react'
import MetaIcon from '../assests/meta-logo.svg?react'
import { Button } from "@/components/ui/button.tsx";


const Connections = () => {
  return (
    <>
      <header className="flex gap-4 [&>div]:flex-1">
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

        <Card>
          <CardHeader className="justify-center gap-4">
            <GoogleIcon className="mx-auto" />
            <CardTitle>Google Ads</CardTitle>
          </CardHeader>
          <CardFooter>
            <CardAction className="w-full">
              <Button variant="outline" color="secondary" className="w-full">Connect</Button>
            </CardAction>
          </CardFooter>
        </Card>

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
    </>
  )
}

export default Connections