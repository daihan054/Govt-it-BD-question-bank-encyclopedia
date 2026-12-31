/* '/', the site's front door. The root layout replaces every path outside /v4 with its /v4 page (mainRedirect) and draws
   nothing until then, so this route only has to exist. */
export default function Root() {
  return null;
}
