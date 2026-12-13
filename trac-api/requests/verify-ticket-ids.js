import { fetchTracApi } from '../utils/fetch-trac-api.js';
import { verifyTicketQuery } from '../utils/verify-ticket-query.js';

/**
 * Собирает список номеров тикетов, ожидающих проверки пользователем.
 *
 * @param {string} username - Логин пользователя Trac.
 * 
 * @returns {Promise<Array<number>>} Номера тикетов.
 */
export function verifyTicketIds(username) {
  // max=0 даёт все результаты без постраничного вывода.
  return fetchTracApi('ticket.query', [verifyTicketQuery(username) + '&max=0']);
}
