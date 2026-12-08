import { paraglideMiddleware } from "./paraglide/server.js";
//lol i just define request and next as any, cuz i have no clue wtf this is
export const onRequest = ({ request }: any, next:any) => {
  return paraglideMiddleware(request, () => next());
};
