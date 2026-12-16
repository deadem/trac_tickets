/**
 * @typedef {Object} VerificationTicket
 * Тикет, ожидающий проверки.
 *
 * @property {number} id - Номер тикета.
 * @property {string} summary - Название тикета.
 * @property {string} url - Ссылка на тикет.
 * @property {number} verificationRequestedAt - Время отдачи в проверку, в миллисекундах.
 * @property {boolean} [new] - Появился ли тикет после прошлого обновления.
 */

/**
 * Формирует список тикетов к проверке.
 *
 * @param {Array<VerificationTicket>} tickets - Тикеты страницы.
 * @param {function} onSeen - Вызывается после скрытия бейджа нового тикета.
 */
export function verificationTicketsList(tickets, onSeen) {
  const list = document.getElementById('tickets');

  list.innerHTML = '';

  tickets.forEach((ticket) => list.appendChild(ticketItem(ticket, onSeen)));
}

/**
 * Создаёт элемент списка для тикета.
 *
 * @param {VerificationTicket} ticket - Тикет из списка.
 * @param {function} onSeen - Вызывается после скрытия бейджа нового тикета.
 * @returns {HTMLElement} Элемент тикета.
 */
function ticketItem(ticket, onSeen) {
  const item = document.createElement('a');
  item.className = 'popup__ticket';
  item.href = ticket.url;
  item.target = '_blank';
  item.rel = 'noopener';

  const summary = document.createElement('span');
  summary.className = 'popup__ticket-summary';
  summary.textContent = ticket.summary;

  // Клик левой кнопкой мышки с `ctrl` или `cmd`.
  item.addEventListener('click', function (event) {
    if (!event.ctrlKey && !event.metaKey) {
      return;
    }
    event.preventDefault();
    chrome.tabs.create({ url: ticket.url, active: false });
  });

  // Клик средней кнопкой мышки.
  item.addEventListener('auxclick', function (event) {
    if (event.button != 1) {
      return;
    }
    event.preventDefault();
    chrome.tabs.create({ url: ticket.url, active: false });
  });

  item.appendChild(ticketHead(ticket, item, onSeen));
  item.appendChild(summary);

  return item;
}

/**
 * Создаёт шапку тикета: номер и бейдж.
 *
 * @param {VerificationTicket} ticket - Тикет из списка.
 * @param {HTMLElement} item - Элемент тикета.
 * @param {function} onSeen - Вызывается после скрытия бейджа нового тикета.
 * @returns {HTMLElement} Шапка тикета.
 */
function ticketHead(ticket, item, onSeen) {
  const head = document.createElement('div');
  head.className = 'popup__ticket-head';

  const id = document.createElement('span');
  id.className = 'popup__ticket-id';
  id.textContent = '#' + ticket.id;
  head.appendChild(id);

  if (ticket.new) {
    const badge = document.createElement('span');
    badge.className = 'popup__ticket-badge popup__ticket-badge--new';
    badge.textContent = 'new';
    head.appendChild(badge);

    let hoverTimer = null;
    item.addEventListener('mouseenter', function () {
      hoverTimer = setTimeout(function () {
        hoverTimer = null;
        badge.classList.add('popup__ticket-badge--hide');
        setTimeout(() => {
          ticket.new = false;
          onSeen();
        }, 300);
      }, 400);
    });
    item.addEventListener('mouseleave', function () {
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }
    });
  } else {
    const days = Math.floor((Date.now() - ticket.verificationRequestedAt) / (24 * 60 * 60 * 1000));

    if (days > 0) {
      const badge = document.createElement('span');
      badge.className = 'popup__ticket-badge';
      if (days > 10) {
        badge.classList.add('popup__ticket-badge--days-long');
      } else if (days > 5) {
        badge.classList.add('popup__ticket-badge--days-medium');
      }
      badge.textContent = days + ' дн.';
      badge.title = 'Дней с момента отправки тикета в проверку';
      head.appendChild(badge);
    }
  }

  return head;
}
