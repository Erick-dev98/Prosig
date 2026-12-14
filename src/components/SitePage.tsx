import { ContactFormController } from "@/components/ContactFormController";
import { HomeHeroController } from "@/components/HomeHeroController";
import { loadPageMarkup, type PageKey } from "@/lib/site";

export function SitePage({ page }: { page: PageKey }) {
  const markup = loadPageMarkup(page);

  return (
    <>
      <main
        className="prosig-page-content"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
      {page === "home" ? <HomeHeroController /> : null}
      {page === "contact" ? <ContactFormController /> : null}
    </>
  );
}
