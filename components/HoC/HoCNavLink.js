import React from "react";

const HoCNavLink = (
  WrappedComponent,
  ListItemComponent,
  LinkComponent,
  navLinks,
  navType,
  setShowSide,
  activeLink
) => {
  const handleAsideClosing = () => {
    setShowSide((prevState) => !prevState);
  };

  return (
    <WrappedComponent>
      {navLinks &&
        navLinks.map(({ id, url, name, element }) => {
          const commonProps = {
            href: url,
            "aria-label": name,
          };

          if (navType === "AsideNav") {
            commonProps.onClick = handleAsideClosing;
          } else {
            commonProps.className = activeLink === element ? "active" : "";
          }

          return (
            <ListItemComponent key={id}>
              <LinkComponent {...commonProps}>{name}</LinkComponent>
            </ListItemComponent>
          );
        })}
    </WrappedComponent>
  );
};

export default HoCNavLink;
