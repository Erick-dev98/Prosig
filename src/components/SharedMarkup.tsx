import { HeaderController } from "@/components/HeaderController";
import { loadSharedMarkup } from "@/lib/site";

export function Header() {
  return (
    <>
      <div
        className="prosig-shared-markup"
        dangerouslySetInnerHTML={{ __html: loadSharedMarkup("prosig-header.html") }}
      />
      <HeaderController />
    </>
  );
}

export function Footer() {
  return (
    <div
      className="prosig-shared-markup"
      dangerouslySetInnerHTML={{ __html: loadSharedMarkup("prosig-footer.html") }}
    />
  );
}
