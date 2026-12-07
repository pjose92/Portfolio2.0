import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import type { NavigationLink, SectionId } from "@/types";

interface WrapperProps {
  children?: ReactNode;
}

interface NavigationListProps {
  links: NavigationLink[];
  List: ComponentType<WrapperProps>;
  ListItem: ComponentType<WrapperProps>;
  activeLink?: SectionId;
  onNavigate?: () => void;
}

function NavigationList({
  links,
  List,
  ListItem,
  activeLink,
  onNavigate,
}: NavigationListProps) {
  return (
    <List>
      {links.map(({ id, url, name, element }) => {
        const isActive = activeLink === element;

        return (
          <ListItem key={id}>
            <Link
              href={url}
              aria-label={name}
              aria-current={isActive ? "location" : undefined}
              className={isActive ? "active" : undefined}
              onClick={onNavigate}
            >
              {name}
            </Link>
          </ListItem>
        );
      })}
    </List>
  );
}

export default NavigationList;
