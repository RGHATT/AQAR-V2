export default {
  expo: {
    web: {
      build: {
        babel: {
          include: ["@rneui/themed", "@rneui/base"],
        },
      },
      favicon: "./assets/favicon.png",
    },
  },
};
