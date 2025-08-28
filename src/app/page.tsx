import { auth, signIn } from '@/auth'
import Image from 'next/image'

export default async function Home() {
  const session = await auth()

  console.log(session)

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <form
          action={async () => {
            'use server'
            await signIn('laravel-provider')
          }}
        >
          <button type="submit">Signin with Laravel</button>
        </form>

        {session ? <pre>{JSON.stringify(session, null, 2)}</pre> : null}
      </main>
    </div>
  )
}
