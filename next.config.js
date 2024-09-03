// @ts-check
const runtimeCaching = require('next-pwa/cache');
const withPWA = require('next-pwa')({
  dest: 'public',
    disable: false,
    register: true,
    skipWaiting: true,
    runtimeCaching,
})
/** @type {import('next').NextConfig} */
const nextConfig = withPWA({
    reactStrictMode: false,
    swcMinify: true,
  })
   
  module.exports = nextConfig