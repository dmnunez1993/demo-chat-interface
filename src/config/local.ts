declare const ENV_USE_LOCAL_DEMO: string | undefined;


export const USE_LOCAL_DEMO = ENV_USE_LOCAL_DEMO
  ? ENV_USE_LOCAL_DEMO === "true"
  : false;
