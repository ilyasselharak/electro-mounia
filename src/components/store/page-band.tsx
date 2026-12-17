import { Breadcrumbs } from "@/components/store/breadcrumbs";
import { StandingPhoto } from "@/components/shared/standing-photo";

/** Top of every listing: title on the mint wall and, when there is a photo, the appliance standing on its edge. */
export function PageBand({ crumbs, title, text, photo, children }: { crumbs: { name: string; path: string }[]; title: string; text?: string | null; photo?: string | null; children?: React.ReactNode }) {
  return (
    <div className="bg-mint">
      <div className="container-page flex items-end justify-between gap-8">
        <div className="min-w-0 flex-1 py-5 sm:py-8">
          <Breadcrumbs items={crumbs} />
          <h1 className="display mt-4 text-[2.1rem] sm:text-[3.25rem]">{title}</h1>
          {text ? <p className="mt-3 max-w-[60ch] leading-7 sm:text-lg sm:leading-8">{text}</p> : null}
          {children}
        </div>
        {photo ? <div className="hidden h-60 w-72 shrink-0 pt-5 md:block lg:w-96"><StandingPhoto imageKey={photo} priority className="object-right-bottom rtl:object-left-bottom" /></div> : null}
      </div>
    </div>
  );
}
