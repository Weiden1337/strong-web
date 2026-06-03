import { BRAND } from "./brand-styles.mjs";

export const CAROUSEL_SLIDES = [
  {
    id: "01-cover",
    html: (logoUrl) => `
      <div class="inner" style="padding:72px 64px;display:flex;flex-direction:column;justify-content:space-between;height:100%;">
        <div class="pill">Digital-студия · Казахстан</div>
        <div>
          <div class="title">Сайты под ключ<br><span style="color:${BRAND.cyan}">Strong Web</span></div>
          <p class="subtitle">Помогаем бизнесу получать клиентов, автоматизировать процессы и выглядеть профессионально в интернете.</p>
        </div>
        <div class="logo-row">
          <img src="${logoUrl}" alt="" />
          <div class="logo-name">Strong<span>Web</span></div>
        </div>
      </div>
    `,
  },
  {
    id: "02-hook",
    html: () => `
      <div class="inner" style="padding:72px 64px;display:flex;flex-direction:column;justify-content:center;height:100%;gap:36px;">
        <div class="pill">Почему это важно</div>
        <div class="title">Сайт работает<br>на вас <span style="color:${BRAND.cyan}">24/7</span></div>
        <p class="subtitle">Пока вы спите — клиенты находят вас в Google, оставляют заявки и пишут в WhatsApp.</p>
        <div class="card">
          <p style="font-size:22px;line-height:1.5;color:${BRAND.muted};">Без сайта бизнес теряет доверие, заявки и продажи каждый день.</p>
        </div>
      </div>
    `,
  },
  {
    id: "03-card",
    html: () => `
      <div class="inner" style="padding:72px 64px;display:flex;flex-direction:column;justify-content:center;height:100%;gap:28px;">
        <div class="pill">Пакет 01</div>
        <div class="title" style="font-size:48px;">Сайт-визитка</div>
        <div class="price">70 000 ₸</div>
        <ul class="list">
          <li>До 5 страниц</li>
          <li>Адаптив под телефоны</li>
          <li>Форма заявки + WhatsApp</li>
        </ul>
        <p class="subtitle">Для мастеров, услуг и малого бизнеса.</p>
      </div>
    `,
  },
  {
    id: "04-landing",
    html: () => `
      <div class="inner" style="padding:72px 64px;display:flex;flex-direction:column;justify-content:center;height:100%;gap:28px;">
        <div class="pill">Пакет 02</div>
        <div class="title" style="font-size:48px;">Landing Page</div>
        <div class="price">85 000 ₸</div>
        <ul class="list">
          <li>Структура под продажи</li>
          <li>Базовая SEO-настройка</li>
          <li>Интеграция заявок</li>
        </ul>
        <p class="subtitle">Для рекламы, таргета и запуска продукта.</p>
      </div>
    `,
  },
  {
    id: "05-multi",
    html: () => `
      <div class="inner" style="padding:72px 64px;display:flex;flex-direction:column;justify-content:center;height:100%;gap:28px;">
        <div class="pill">Пакет 03</div>
        <div class="title" style="font-size:48px;">Многостраничный сайт</div>
        <div class="price">от 120 000 ₸</div>
        <ul class="list">
          <li>Несколько разделов</li>
          <li>Корпоративная структура</li>
          <li>Масштабирование под бренд</li>
        </ul>
        <p class="subtitle">Для компаний, брендов и онлайн-проектов.</p>
      </div>
    `,
  },
  {
    id: "06-includes",
    html: () => `
      <div class="inner" style="padding:64px 56px;display:flex;flex-direction:column;justify-content:center;height:100%;gap:24px;">
        <div class="pill">В каждый пакет входит</div>
        <div class="title" style="font-size:44px;">Что вы получаете</div>
        <ul class="list" style="gap:10px;">
          <li style="font-size:20px;">Уникальный дизайн</li>
          <li style="font-size:20px;">Frontend + backend</li>
          <li style="font-size:20px;">SEO-оптимизация</li>
          <li style="font-size:20px;">Домен и хостинг</li>
          <li style="font-size:20px;">Формы заявок</li>
          <li style="font-size:20px;">Интеграция WhatsApp</li>
        </ul>
      </div>
    `,
  },
  {
    id: "07-cta",
    html: (logoUrl) => `
      <div class="inner" style="padding:72px 64px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;height:100%;gap:32px;">
        <img src="${logoUrl}" alt="" style="width:96px;height:96px;object-fit:contain;" />
        <div class="title" style="font-size:46px;">Готовы начать?</div>
        <p class="subtitle">Напишите в WhatsApp — обсудим ваш проект и подберём пакет.</p>
        <div class="cta">WhatsApp · ${BRAND.phone}</div>
        <p style="font-size:18px;color:${BRAND.muted};letter-spacing:0.12em;text-transform:uppercase;">Strong Web · сайты и автоматизация</p>
      </div>
    `,
  },
];
