if (typeof window === "object") {
  window.process = {
    ...(window.process ?? {}),
    cwd: () => "/",
  };
}
