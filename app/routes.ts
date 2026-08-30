import {
    type RouteConfig,
    route,
    index,
    layout,
} from "@react-router/dev/routes";

export default [
    layout("layout/Layout.tsx", [
        index("routes/home.tsx"),
        // route("hero", "hero/hero.tsx"),
    ]),
] satisfies RouteConfig;
