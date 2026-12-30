import ContactForm from './ContactForm.jsx';

const name = 'Demo Tanıtım';
const services = [
  ['Keşif', 'İhtiyacınızı dinler, kapsamı ve takvimi yazılı olarak netleştiririz.'],
  ['Uygulama', 'İşi küçük adımlara böler, her adımda ilerlemeyi sizinle paylaşırız.'],
  ['Destek', 'Teslimden sonra da ulaşılabilir kalır, sorunları birlikte çözeriz.'],
];

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#top" className="text-lg font-bold tracking-tight">{name}</a>
        <nav className="flex gap-5 text-sm font-medium">
          <a href="#hizmetler" className="hover:underline">Hizmetler</a>
          <a href="#iletisim" className="hover:underline">İletişim</a>
        </nav>
      </header>
      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-28">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl">İşinizi büyütecek adımı birlikte atalım.</h1>
          <p className="mt-6 max-w-xl text-lg text-stone-700">{name}, fikrinizi planlı ve anlaşılır bir süreçle hayata geçirir.</p>
          <a href="#iletisim" className="mt-8 inline-block rounded-lg bg-emerald-800 px-6 py-3 font-semibold text-white hover:bg-emerald-900">Teklif isteyin</a>
        </section>
        <section id="hizmetler" className="bg-emerald-950 text-emerald-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold tracking-tight">Nasıl çalışıyoruz?</h2>
            <dl className="mt-10 grid gap-10 md:grid-cols-3">
              {services.map(([title, text]) => (
                <div key={title} className="border-t border-emerald-700 pt-5">
                  <dt className="text-xl font-semibold">{title}</dt>
                  <dd className="mt-2 text-emerald-100">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="iletisim" className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Bize yazın</h2>
            <p className="mt-4 max-w-md text-stone-700">Ne yapmak istediğinizi kısaca anlatın, size uygun bir öneriyle dönelim.</p>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="border-t border-stone-200 px-6 py-8 text-center text-sm text-stone-600">© {new Date().getFullYear()} {name}</footer>
    </div>
  );
}
