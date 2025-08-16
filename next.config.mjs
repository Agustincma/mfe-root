import NextFederationPlugin from '@module-federation/nextjs-mf';

const nextConfig = {
  webpack(config) {
    config.plugins.push(
      new NextFederationPlugin({
        name: 'root',
        filename: 'static/chunks/remoteEntry.js', 
        remotes: {
          navbar: 'navbar@http://localhost:3001/_next/static/chunks/remoteEntry.js',
          loan: 'loan@http://localhost:3002/_next/static/chunks/remoteEntry.js',
        },
        shared: {
          react: { singleton: true, requiredVersion: false },
          'react-dom': { singleton: true, requiredVersion: false },
        },
      })
    );
    return config;
  },
};

export default nextConfig;
