import { TicketStatus } from './constants.js';

/**
 * Собирает строку запроса тикетов, ожидающих проверки пользователем.
 *
 * Ветка 1: статус тикета «для проверки» и я в проверяющих.
 * Ветка 2: статус тикета «для проверки», проверяющих нет и я автор.
 *
 * @param {string} username - Логин пользователя Trac.
 * 
 * @returns {string} Строка запроса Trac.
 */
export function verifyTicketQuery(username) {
  return [
    'status=' + TicketStatus.Verify,
    'custom_field_order2=~' + username,
    'or',
    'status=' + TicketStatus.Verify,
    'custom_field_order2=',
    'reporter=~' + username
  ].join('&');
}
