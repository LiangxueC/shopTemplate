import { useShop } from '../context/ShopContext';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function isToday(dayLabel) {
  return WEEKDAYS[new Date().getDay()] === dayLabel;
}

export default function HoursTable() {
  const shop = useShop();

  return (
    <section id="hours" className="hours">
      <h2 className="section-title">Hours</h2>
      <ul className="hours__list">
        {shop.hours.map((h) => (
          <li key={h.day} className={`hours__row ${isToday(h.day) ? 'hours__row--today' : ''}`}>
            <span className="hours__day">{h.day}</span>
            <span className="hours__time">
              {h.closed ? 'Closed' : `${h.open} – ${h.close}`}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
