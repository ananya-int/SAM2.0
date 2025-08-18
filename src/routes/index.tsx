import React from "react";
import { Route } from "react-router-dom";

export type RouterType = {
  id: string;
  path?: string;
  element?: React.FunctionComponent;
  isIndex?: boolean;
  subRoutes?: RouterType[];
  layoutType?: "default" | "minimal";
};

/**
 * Recursive router renderer with layout support
 */
const routerRenderer = (
  routes: RouterType[],
  layoutWrapper: (
    element: React.ReactNode,
    layoutType?: string,
  ) => React.ReactNode = (el) => el,
) =>
  routes.map((routerData) => {
    let subRoutes = null;
    if (routerData.subRoutes) {
      subRoutes = routerRenderer(routerData.subRoutes, layoutWrapper);
    }
    const Element = routerData.element;
    return (
      <Route
        key={routerData.id}
        path={routerData.path}
        {...(Element && {
          element: layoutWrapper(<Element />, routerData.layoutType),
        })}
      >
        {subRoutes}
      </Route>
    );
  });
export default routerRenderer;
