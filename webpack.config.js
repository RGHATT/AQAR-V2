const createExpoWebpackConfigAsync = require("@expo/webpack-config");
const path = require("path");

module.exports = async function (env, argv) {
  // Create the base Expo webpack config
  const expoConfig = await createExpoWebpackConfigAsync(
    {
      ...env,
      babel: {
        dangerouslyAddModulePathsToTranspile: ["@rneui/base", "@rneui/themed"],
      },
    },
    argv
  );

  // Merge additional configurations if needed
  const finalConfig = {
    ...expoConfig,
    resolve: {
      ...expoConfig.resolve,
      alias: {
        ...expoConfig.resolve.alias,
        "react-native-maps": "@teovilla/react-native-web-maps",
      },
      fallback: {
        crypto: require.resolve("crypto-browserify"),
        stream: require.resolve("stream-browserify"),
      },
    },
    module: {
      ...expoConfig.module,
      rules: [
        ...expoConfig.module.rules,
        {
          test: /\.ttf$/,
          loader: "url-loader", // or "file-loader"
          include: path.resolve(
            __dirname,
            "node_modules/react-native-vector-icons"
          ),
        },
      ],
    },
  };

  return finalConfig;
};
