import { ContactFormController } from "@/components/ContactFormController";
import { loadPageMarkup, type PageKey } from "@/lib/site";

export function SitePage({ page }: { page: PageKey }) {
  const markup = loadPageMarkup(page);

  return (
    <>
      <main
        className="prosig-page-content"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      {page === "contact" ? <ContactFormController /> : null}
    </>
  );
}
