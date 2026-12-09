import columnImage from './assets/colomn.png';

const navigation = [
  { href: '#about', label: 'О себе' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#news', label: 'Новости' },
  { href: '#contact', label: 'Связаться' },
];

function Navigation({ label }) {
  return (
    <nav aria-label={label}>
      <ul className="nav-list">
        {navigation.map(item => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="3D Artist Portfolio — наверх">
            3D<span>Artist</span>
          </a>
          <Navigation label="Основная навигация" />
        </div>
      </header>

      <main id="top">
        <section className="hero container" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow">Портфолио 3D-художника</p>
            <h1 id="page-title">Идеи обретают объём</h1>
            <p className="lead">
              Место для моих 3D-работ, новостей о проектах и творческих экспериментов.
            </p>
            <a className="button" href="#gallery">Смотреть галерею</a>
          </div>
          <div className="hero-art">
            <img src={columnImage} alt="3D-модель каменной колонны с красной сеткой" />
          </div>
        </section>

        <section className="section section-muted" id="about" aria-labelledby="about-title">
          <div className="container section-grid">
            <div>
              <p className="eyebrow">Знакомство</p>
              <h2 id="about-title">О себе</h2>
            </div>
            <div className="section-copy">
              <p>
                Здесь я расскажу о себе, своём подходе к 3D-графике и инструментах,
                которыми пользуюсь. Позже добавлю несколько слов о том, как создаю работы.
              </p>
              <p className="note">Текст раздела пока служит примером.</p>
            </div>
          </div>
        </section>

        <section className="section" id="gallery" aria-labelledby="gallery-title">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Работы</p>
                <h2 id="gallery-title">Галерея</h2>
              </div>
              <p>Здесь появятся мои рендеры и короткие описания к ним.</p>
            </div>
            <div className="gallery-preview" aria-label="Места для будущих рендеров">
              {[1, 2, 3].map(number => (
                <div className="preview-card" key={number}>
                  <div className="preview-image" aria-hidden="true">
                    <span>Рендер {String(number).padStart(2, '0')}</span>
                  </div>
                  <p>Место для работы</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-muted" id="news" aria-labelledby="news-title">
          <div className="container section-grid">
            <div>
              <p className="eyebrow">Обновления</p>
              <h2 id="news-title">Новости</h2>
            </div>
            <div className="section-copy">
              <p>Здесь будут появляться новые работы и заметки о проектах.</p>
              <p className="note">Публикации добавим на следующем этапе работы с данными.</p>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container section-grid">
            <div>
              <p className="eyebrow">Общение</p>
              <h2 id="contact-title">Обратная связь</h2>
            </div>
            <div className="section-copy">
              <p>Есть вопрос о работе или идея для сотрудничества? Здесь появится форма для сообщения.</p>
              <p className="note">Форму подключим отдельным шагом.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#top" aria-label="3D Artist Portfolio — наверх">
            3D<span>Artist</span>
          </a>
          <Navigation label="Навигация в подвале" />
          <p>Портфолио 3D-художника</p>
        </div>
      </footer>
    </>
  );
}
