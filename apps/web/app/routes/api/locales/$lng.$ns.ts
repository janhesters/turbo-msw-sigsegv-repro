import { data } from "react-router";

export async function loader({
  params,
}: {
  params: { lng: string; ns: string };
}) {
  try {
    const { default: translations } = await import(
      `~/locales/${params.lng}/${params.ns}.json`
    );
    return data(translations);
  } catch {
    return data({}, { status: 404 });
  }
}
