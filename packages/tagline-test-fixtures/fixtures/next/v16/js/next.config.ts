import type { NextConfig } from 'next';
import { withTagline } from '@tagline/next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default withTagline({
  debug: false,
  overlay: true,
})(nextConfig);
