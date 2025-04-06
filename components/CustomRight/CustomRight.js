import Link from "next/link";
import { CustomRightContainer, CustomRightContent } from "./CustomRight.styles";

function CustomRight() {
  return (
    <CustomRightContainer>
      <CustomRightContent>
        <Link
          href="mailto:pjose14.jp38@yahoo.com"
          passHref={true}
          rel="noopener noreferrer"
          aria-label="pjose14.jp38@yahoo.com">
          
            pjose14.jp38@yahoo.com
          
        </Link>
      </CustomRightContent>
    </CustomRightContainer>
  );
}

export default CustomRight;
