import type { NextConfig } from 'next'

export default {
  output: 'export',
  basePath: process.env.NODE_ENV === 'production' ? '/2-anos' : '',
} satisfies NextConfig
