
import type {
  ComponentType,
  ReactNode,
  Dispatch,
  SetStateAction,
  MouseEventHandler,
} from "react";

import type {
  NavigationLink,
  SectionId,
} from "@/types";

type NavigationType = "DefaultNav" | "AsideNav";

interface WrapperProps {
  children?: ReactNode;
}

interface NavigationLinkProps {
  href: string;
  children?: ReactNode;
  "aria-label"?: string;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-current"?: "location";
}

const HoCNavLink = (
  WrappedComponent: ComponentType<WrapperProps>,
  ListItemComponent: ComponentType<WrapperProps>,
  LinkComponent: ComponentType<NavigationLinkProps>,
  navLinks: NavigationLink[],
  navType: NavigationType,
  setShowSide: Dispatch<SetStateAction<boolean>> | null,
  activeLink?: SectionId
) => {
  // Close the mobile navigation menu.
  const handleAsideClosing = (): void => {
    setShowSide?.(false);
  };

  return (
    <WrappedComponent>
      {navLinks.map(({ id, url, name, element }) => {
        const isActive = activeLink === element;

        const commonProps: NavigationLinkProps = {
          href: url,
          "aria-label": name,
        };

        if (navType === "AsideNav") {
          commonProps.onClick = handleAsideClosing;
        } else {
          commonProps.className = isActive ? "active" : "";

          if (isActive) {
            commonProps["aria-current"] = "location";
          }
        }

        return (
          <ListItemComponent key={id}>
            <LinkComponent {...commonProps}>
              {name}
            </LinkComponent>
          </ListItemComponent>
        );
      })}
    </WrappedComponent>
  );
};

export default HoCNavLink;
