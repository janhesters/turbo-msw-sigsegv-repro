import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("success", "routes/success.tsx"),
  route("api/locales/:lng/:ns", "routes/api/locales/$lng.$ns.ts"),
] satisfies RouteConfig;
