import { useEffect } from "react";
import { company } from "../config/site";

const DEFAULT_TITLE = `${company.name} - Custom Software Development & Digital Solutions`;

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : DEFAULT_TITLE;
  }, [title]);
};

export default usePageTitle;
