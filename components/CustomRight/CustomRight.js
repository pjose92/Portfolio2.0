import Link from "next/link";
import { CustomRightContainer, CustomRightContent } from "./CustomRight.styles";

function CustomRight() {
  return (
    <CustomRightContainer>
      <CustomRightContent>
        <Link href="mailto:pjose14.jp38@yahoo.com" passHref={true}>
          <a rel="noopener noreferrer" aria-label="pjose14.jp38@yahoo.com">
            pjose14.jp38@yahoo.com
          </a>
        </Link>
      </CustomRightContent>
    </CustomRightContainer>
  );
}

export default CustomRight;
