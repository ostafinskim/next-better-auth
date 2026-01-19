'use client'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import SignInTab from './_components/sign-in-tab'
import SignUpTab from './_components/sing-up-tab'
import { SocialAuthButtons } from './_components/social-auth-buttons'

export default function LoginPage() {
  /*
    client way to redirect already logedin
  */
  const router = useRouter()
  useEffect(() => {
    authClient.getSession().then((session) => {
      if (session.data !== null) router.push('/')
    })
  }, [router])
  return (
    <>
      <Tabs defaultValue='signin' className='mx-auto w-full my-6 px-4'>
        <TabsList>
          <TabsTrigger value='signin'>Sign In</TabsTrigger>
          <TabsTrigger value='signup'>Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value='signin'>
          <Card>
            <CardHeader>
              <CardTitle>Sign In</CardTitle>
            </CardHeader>
            <CardContent>
              <SignInTab></SignInTab>
            </CardContent>
            <Separator />
            <CardFooter>
              <SocialAuthButtons />
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value='signup'>
          <Card>
            <CardHeader>
              <CardTitle>Sign Up</CardTitle>
            </CardHeader>
            <CardContent>
              <SignUpTab></SignUpTab>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  )
}
