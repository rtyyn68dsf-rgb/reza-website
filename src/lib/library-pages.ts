export const PAGE_SIZE = 25;

export function libraryPagePath(page: number) {
  return page === 1 ? "/onderzoeken" : `/onderzoeken/pagina/${page}`;
}
