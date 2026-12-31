import createMDX from '@next/mdx'

const withMDX = createMDX({
  extension: /\.mdx?$/,
})

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  // Events became the "Temple Programs" section of /temple.
  redirects: async () => [
    { source: '/events', destination: '/temple#programs', permanent: true },
  ],
}

export default withMDX(nextConfig)