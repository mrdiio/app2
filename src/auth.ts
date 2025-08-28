import NextAuth from 'next-auth'

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    {
      id: 'laravel-provider',
      name: 'Laravel Provider',
      type: 'oauth',
      authorization: {
        url: `${process.env.SSO_BACKEND_URL}/oauth/authorize`,
        params: { scope: '' },
      },
      token: `${process.env.SSO_BACKEND_URL}/oauth/token`,
      userinfo: `${process.env.SSO_BACKEND_URL}/api/user`,
      clientId: process.env.SSO_CLIENT_ID,
      clientSecret: process.env.SSO_CLIENT_SECRET,
      profile: (profile) => {
        return profile
      },
    },
  ],
})
