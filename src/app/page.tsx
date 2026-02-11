import Hero from "./Hero";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}


function Header() {
  return (
    <div className="h-14 bg-slate-900 fixed top-0 w-screen text-white flex items-center px-5">
      <h1 className="text-2xl">Curriculum</h1>
    </div>
  )
}


function Footer() {
  return (
    <div className="px-5 py-10 bg-slate-900 text-white text-center">
      <h2 className="text-2xl mb-3">Contáctame</h2>
      <ul className="flex flex-col md:flex-row justify-around">
        <li>Whatsapp</li>
        <li>Email</li>
        <li>LinkedIn</li>
      </ul>
    </div>
  )
}

