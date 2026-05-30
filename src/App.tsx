import { useEffect, useRef, useState, type CSSProperties } from "react";

const whatsappUrl =
  "https://wa.me/543855963936?text=Hola%2C%20quiero%20inscribirme%20al%20curso%20Herramientas%20Inteligentes";

const podcastSrc = "/IA_para_rescatar_al_docente_del_papeleo.m4a";

const goals = [
  "Prompts estrategicos para crear contenidos educativos de alto impacto.",
  "Narrativas, infografias, presentaciones, video y audio con IA.",
  "Mini apps para asistencia, notas, boletines y tareas administrativas.",
  "Planificacion docente con metodologias agiles y tableros Kanban.",
];

const topics = [
  "IA aplicada",
  "Etica y buenas practicas",
  "Narrativas pedagogicas",
  "Infografias y presentaciones",
  "Multimedia educativa",
  "Automatizacion docente",
  "Mini apps",
  "Evaluacion de proyectos",
];

function formatTime(value: number) {
  if (!Number.isFinite(value)) {
    return "0:00";
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

function PodcastPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const updateDuration = () => setDuration(audio.duration || 0);
    const updateCurrentTime = () => setCurrentTime(audio.currentTime);
    const stopPlayback = () => setIsPlaying(false);

    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("durationchange", updateDuration);
    audio.addEventListener("timeupdate", updateCurrentTime);
    audio.addEventListener("ended", stopPlayback);

    return () => {
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("durationchange", updateDuration);
      audio.removeEventListener("timeupdate", updateCurrentTime);
      audio.removeEventListener("ended", stopPlayback);
    };
  }, []);

  const togglePlayback = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }

      return;
    }

    audio.pause();
    setIsPlaying(false);
  };

  const seek = (value: string) => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const nextTime = Number(value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section
      className="podcast-strip px-5 py-4 md:px-10"
      aria-label="Podcast incluido"
    >
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-[1fr_1.35fr] md:items-center">
        <div className="podcast-player">
          <audio ref={audioRef} preload="metadata">
            <source src={podcastSrc} type="audio/mp4" />
            Tu navegador no soporta audio embebido.
          </audio>

          <button
            type="button"
            className="podcast-toggle"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pausar podcast" : "Reproducir podcast"}
          >
            <span
              className={isPlaying ? "pause-icon" : "play-icon"}
              aria-hidden="true"
            />
          </button>

          <div className="podcast-progress">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[20px] font-black uppercase leading-none text-white">
                Escuchar ahora
              </p>
              <p className="time-readout text-[17px] font-bold text-white/70">
                {formatTime(currentTime)} / {formatTime(duration)}
              </p>
            </div>

            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={currentTime}
              onChange={(event) => seek(event.target.value)}
              aria-label="Avance del podcast"
              style={{ "--progress": `${progress}%` } as CSSProperties}
            />
          </div>

          <a
            className="podcast-download"
            href={podcastSrc}
            download
            aria-label="Descargar podcast"
          >
            ↓
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--black)] text-[var(--cream)]">
      <section className="hero-stage relative min-h-[94svh] overflow-hidden px-5 pb-8 pt-7 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col">
          <div className="logo-row reveal flex items-start justify-between gap-4">
            <img src="/image 4.png" alt="Instituto de Tecnologias Aplicadas" />
            <img
              src="/image 5.png"
              alt="Facultad de Ciencias Exactas y Tecnologias"
            />
            <img src="/image 6.png" alt="UNSE" />
          </div>

          <div className="mobile-jar-wrap reveal">
            <img src="/frasco-03.png" alt="Frasco Herramientas Inteligentes" />
          </div>

          <div className="hero-title-block hero-copy relative mt-10 max-w-[780px] md:mt-14">
            <p className="reveal text-[17px] font-extrabold uppercase text-[var(--gold)] md:text-[24px]">
              Capacitacion docente
            </p>
            <p className="outline-title reveal mt-1 text-[80px] font-black uppercase leading-[0.78] md:text-[150px]">
              Curso
            </p>
            <h1 className="reveal title-stack mt-[-6px] text-[72px] font-black uppercase leading-[0.82] md:mt-[-24px] md:text-[154px]">
              Herramientas
              <br />
              Inteligentes
            </h1>
            <p className="reveal mt-4 flex items-baseline gap-2 text-[30px] font-black uppercase text-[var(--gold)] md:text-[48px]">
              <span className="script-word text-[30px] normal-case md:text-[44px]">
                para
              </span>
              Problemas reales
            </p>
          </div>

          <p className="reveal hero-copy relative mt-8 max-w-[430px] text-[24px] font-bold leading-tight text-white md:max-w-[620px] md:text-[30px] lg:max-w-[560px]">
            Destinado a docentes, referentes TIC, directivos y estudiantes
            avanzados de carreras docentes.
          </p>

          <img
            src="/frasco-03.png"
            alt="Frasco Herramientas Inteligentes"
            className="jar-float pointer-events-none absolute bottom-[90px] right-[-170px] w-[520px] max-w-none md:bottom-[-80px] md:right-[-170px] md:w-[720px] lg:right-[-20px]"
          />

          <div className="event-box reveal relative z-10 mt-auto grid gap-4 border border-[var(--gold-dim)] bg-black/80 p-5 md:mt-16 md:max-w-[500px]">
            <p className="text-[26px] font-black uppercase">
              Inicia: <span className="font-bold text-white">8 de agosto</span>
            </p>
            <p className="text-[26px] font-black uppercase">
              Sabados:{" "}
              <span className="font-bold text-white">09:00 - 13:00 hs</span>
            </p>
            <p className="text-[26px] font-black uppercase">
              Duracion: <span className="font-bold text-white">3 meses</span>
            </p>
            <p className="text-[26px] font-black uppercase">
              Modalidad:{" "}
              <span className="font-bold text-white">Presencial / Virtual</span>
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-cta reveal relative z-20 mt-5 inline-flex w-full items-center justify-center gap-3 border border-[var(--gold)] bg-[var(--gold)] px-5 py-4 text-center text-[25px] font-black uppercase text-black transition hover:bg-transparent hover:text-[var(--gold)] md:w-fit"
          >
            Inscribirme por WhatsApp
          </a>
        </div>
      </section>

      <PodcastPlayer />

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-[54px] font-semibold uppercase leading-[0.88] md:text-[96px]">
            Que vas a lograr
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {goals.map((goal) => (
              <article
                key={goal}
                className="border border-[var(--gold-dim)] bg-white/[0.04] p-4"
              >
                <p className="text-[23px] font-bold leading-tight text-white">
                  {goal}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="concepts px-5 py-12 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-[54px] font-semibold uppercase leading-[0.88] md:text-[96px]">
            Conceptos clave
          </h2>
          <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic) => (
              <p
                key={topic}
                className="border-b border-dotted border-[var(--gold)] py-3 text-[25px] font-bold"
              >
                {topic}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-12 md:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-[54px] font-semibold uppercase leading-[0.88] md:text-[96px]">
            Dictado por
          </h2>
          <p className="mt-4 max-w-3xl text-[24px] font-bold leading-tight text-white/80">
            Somos Romina y Emil y formamos parte de Neuraz, sistemas de
            automatizacion inteligente. Con mas de 15 anos de experiencia,
            facilitamos herramientas tecnologicas y educamos sobre su uso
            responsable.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 md:gap-5">
            <article className="speaker-card border border-white/15 bg-white/[0.04] p-4">
              <div className="speaker-frame">
                <img src="/romina.png" alt="Romina Lescano" />
              </div>
              <h3 className="mt-4 text-[25px] font-black uppercase leading-none md:text-[38px]">
                Lic. Romina Lescano
              </h3>
              <p className="mt-2 text-[17px] font-bold leading-tight text-[var(--gold)] md:text-[24px]">
                Licenciada en Sistemas | Desarrolladora web
              </p>
            </article>
            <article className="speaker-card border border-white/15 bg-white/[0.04] p-4">
              <div className="speaker-frame">
                <img src="/emil.png" alt="Emil Gonzalez" />
              </div>
              <h3 className="mt-4 text-[25px] font-black uppercase leading-none md:text-[38px]">
                Dev. Emil Gonzalez
              </h3>
              <p className="mt-2 text-[17px] font-bold leading-tight text-[var(--gold)] md:text-[24px]">
                Disenador y desarrollador web
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="inscripcion" className="footer-cta px-5 py-10 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="logo-row footer-logos flex items-center justify-between gap-4">
            <img src="/image 4.png" alt="Instituto de Tecnologias Aplicadas" />
            <img
              src="/image 5.png"
              alt="Facultad de Ciencias Exactas y Tecnologias"
            />
            <img src="/image 6.png" alt="UNSE" />
          </div>
          <div className="mt-8 grid gap-5 border border-[var(--gold)] bg-black/55 p-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-[28px] font-black uppercase text-[var(--gold)]">
                Cupos limitados
              </p>
              <p className="mt-1 text-[42px] font-black uppercase leading-none md:text-[70px]">
                Reserva tu lugar
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-cta inline-flex items-center justify-center border border-[var(--gold)] bg-[var(--gold)] px-6 py-4 text-[26px] font-black uppercase text-black transition hover:bg-transparent hover:text-[var(--gold)]"
            >
              3855 963936
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
