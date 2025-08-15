import { DiffResult, SearchResult } from '../types';

export function parseDiff(raw: any): DiffResult[] {
  // TODO: implement real parser
  return raw as DiffResult[];
}

export function parseSearch(raw: any): SearchResult[] {
  // TODO: implement real parser
  return raw as SearchResult[];
}
