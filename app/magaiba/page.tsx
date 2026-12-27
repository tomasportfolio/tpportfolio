"use client"

import { useLanguage } from "@/components/language-context"
import { VideoScreen, VideoWindowFrame, videoCountLabel } from "@/components/video-window"
import { WindowFrame } from "@/components/video-window"

export default function Magaiba() {
  const { t, language } = useLanguage()

  return (
    <main className="py-8 px-4 md:px-12">
      <div className="marquee-container mb-6">
        <div className="marquee">
          <span>MAGAIBA // WEB3 + AI // BLOCKCHAIN // ARTIFICIAL INTELLIGENCE // INNOVATION</span>
        </div>
      </div>

      <section className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-neon-green font-cyber glitch" data-text="MAGAIBA">
          MAGAIBA
        </h1>
        <h2 className="text-xl text-neon-cyan mb-4 font-cyber">WEB3_AI_INNOVATION.exe</h2>
      </section>

      <section className="w-full mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Video on the left */}
          <VideoWindowFrame title="MAGAIBA_RECAP" footRight={videoCountLabel(1)}>
            <VideoScreen video={{ videoId: "T0jHv0bQ3Kg" }} title="Magaiba Recap" />
          </VideoWindowFrame>

          {/* Title on the right */}
          <WindowFrame title="MAGAIBA_INFO">
            <div className="flex items-center justify-center">
              <div className="text-center flex flex-col items-center">
  <img src="/magaibacoin.gif" alt="Magaiba Coin" className="mx-auto mb-4 w-24 h-24" />
  <h2 className="text-3xl md:text-4xl text-neon-green mb-6 font-cyber">
    {language === "es" ? "¿QUÉ ES MAGAIBA?" : "WHAT IS MAGAIBA?"}
  </h2>
  <p className="text-xl text-neon-cyan">
    {language === "es"
      ? "La primera memecoin argentina popular, comunitaria y gentle."
      : "The first Argentine memecoin to go global: community-driven and gentle."}
  </p>
</div>
            </div>
          </WindowFrame>
        </div>
      </section>

      <section className="w-full mt-12">
        <WindowFrame title="MAGAIBA_DETAILS">
          <div>
            {language === "es" ? (
              <>
                <p className="mb-6 text-lg font-bold">
                  $MAGAIBA fue la primera memecoin argentina que alcanzó niveles de viralidad globales. Fue creada por Juan Ruocco y Pablo Wasserman, hosts del podcast Círculo Vicioso, y dos devs anónimos. Esta "memecoin" alcanzó un market cap de U$S 16.000.000, una liquidez de U$S 350.000, y un ATH (precio) de U$S 0,02132; por ese entonces, más o menos el triple que un yen japonés.
                </p>

                <p className="mb-6 text-lg">
                  Era oyente del podcast y, cuando contaron sobre el proyecto y la decisión de crearlo a nivel comunitario, me pareció un side project divertido que mezclaba web3 con comunicación y tecnología.
                </p>

                <p className="mb-6 text-lg">
                  Participé en el proceso de comunicación de $MAGAIBA. En marzo de 2024, a semanas de la salida de Suno v3, armé "RADIO MAGAIBA": una radio online en YouTube que funcionaba 24x7 con canciones generadas con IA, curando también contenido creado por la comunidad. La transmisión principal estuvo 23 días seguidos al aire. Desde su creación, el canal suma más de 2.000 horas de visualización, más de 14.500 vistas y más de 450 suscriptores.
                </p>

                <p className="mb-6 text-lg">
                  Por cuestiones de copyright (algunas canciones creadas por la comunidad usaban samples de canciones populares) quedaron pocos videos accesibles; comparto acá:
                </p>
              </>
            ) : (
              <>
                <p className="mb-6 text-lg font-bold">
                  $MAGAIBA was the first Argentine memecoin to reach truly global virality. It was created by Juan Ruocco and Pablo Wasserman, hosts of the podcast Círculo Vicioso, along with two anonymous devs. This memecoin reached a $16,000,000 market cap, around $350,000 in liquidity, and an ATH price of $0.02132 - at the time, roughly three times the value of a Japanese yen.
                </p>

                <p className="mb-6 text-lg">
                  I was a listener of the podcast, and when they shared the project and the decision to build it as a community-driven initiative, it felt like a fun side project that mixed web3 with communication and technology.
                </p>

                <p className="mb-6 text-lg">
                  I contributed to $MAGAIBA’s communication efforts. In March 2024, weeks after Suno v3 came out, I built “RADIO MAGAIBA”: an online radio on YouTube that ran 24/7 with AI-generated songs, also curating content created by the community. Its main stream ran for 23 days straight. Since launch, the channel has accumulated over 2,000 watch hours, more than 14,500 views and more than 450 subscribers.
                </p>

                <p className="mb-6 text-lg">
                  Due to copyright issues (some community songs used samples from popular tracks), only a few videos remain accessible - sharing them here:
                </p>
              </>
            )}

            <VideoWindowFrame title="RADIO_MAGAIBA" footRight="Playlist">
              <VideoScreen
                video={{ videoId: "PLDQ8uca_QeH3eyiqXaBhIY_OUzC9gTMyB", isPlaylist: true }}
                title="Radio Magaiba Playlist"
              />
            </VideoWindowFrame>
          </div>
        </WindowFrame>
      </section>

      <section className="w-full mt-12">
        <WindowFrame title="MAGAIBA_NEWS">
          <div>
            <h3 className="text-xl text-neon-cyan mb-4">
              {language === "es" ? "MAGAIBA EN LOS MEDIOS:" : "MAGAIBA IN THE MEDIA:"}
            </h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <a
                  href="https://elplanteo.com/magaiba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  El Planteo: Magaiba
                </a>
              </li>
              <li>
                <a
                  href="https://corta.com/economia/que-magaiba-memecoin-argentina-n22698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Corta: ¿Qué es Magaiba? La memecoin argentina
                </a>
              </li>
              <li>
                <a
                  href="https://www.ellitoral.com/internet-y-tecnologia/memecoin-creado-argentinos-base-lagarto-nacional-vale-peso-magaiba-bitcoin-criptomoneda-cotizacion-vale-dolar-precio-circulo-vicioso_0_nFGoEaQC11.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  El Litoral: Memecoin creado por argentinos en base al lagarto nacional
                </a>
              </li>
              <li>
                <a
                  href="https://actualidad.rt.com/actualidad/502277-criptomoneda-argentina-magaiba-surgir-meme-valor-subir-350-por-ciento"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  RT: Criptomoneda argentina surgida como meme sube más de 350 % en un día
                </a>
              </li>
              <li>
                <a
                  href="https://www.iproup.com/economia-digital/46400-magaiba-la-memecoin-argentina-surgida-de-un-podcast-que-es-furor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  iProup: Magaiba, la memecoin argentina surgida de un podcast que es furor
                </a>
              </li>
              <li>
                <a
                  href="https://jpmas.com.ni/magaiba-la-memecoin-que-crecio-350-en-un-dia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  JP+: Magaiba, la memecoin que creció 350% en un día
                </a>
              </li>
              <li>
                <a
                  href="https://www.noticiasdebariloche.com.ar/magaiba-una-criptomoneda-argentina-se-dispara-por-el-impulso-de-su-comunidad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Noticias de Bariloche: Magaiba, una criptomoneda argentina se dispara por el impulso de su comunidad
                </a>
              </li>
              <li>
                <a
                  href="https://lajornadanet.com/mundo/criptomoneda-argentina-surgida-como-meme-sube-mas-de-350-en-un-dia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  La Jornada: Criptomoneda argentina surgida como meme sube más de 350% en un día
                </a>
              </li>
              <li>
                <a
                  href="https://www.cripto247.com/noticias-bitcoin/así-es-magaiba-la-meme-coin-argentina-que-subió-más-del-330-"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Cripto247: Así es Magaiba, la meme coin argentina que subió más del 330%
                </a>
              </li>
              <li>
                <a
                  href="https://www.criptonoticias.com/mercados/magaiba-criptomoneda-argentina-dispara-impulso-comunidad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Criptonoticias: Magaiba, la criptomoneda argentina se dispara por el impulso de su comunidad
                </a>
              </li>
              <li>
                <a
                  href="https://www.criptotendencias.com/actualidad/magaiba-la-nueva-sensacion-de-las-memecoins-ya-disponible-en-ripio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Criptotendencias: Magaiba, la nueva sensación de las memecoins ya disponible en Ripio
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/reel/C4tqauuOgmv/?igsh=Yndmd3ExdWo0ZHEx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Instagram: Reel sobre Magaiba
                </a>
              </li>
              <li>
                <a
                  href="https://www.a24.com/crypto/magaiba-la-historia-la-memecoin-argentina-que-sacudio-el-mercado-criptomonedas-pocos-dias-n1306321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  A24: Magaiba, la historia de la memecoin argentina que sacudió el mercado de criptomonedas en pocos
                  días
                </a>
              </li>
              <li>
                <a
                  href="https://www.criptonoticias.com/mercados/desangra-magaiba-memecoin-lagarto-argentino/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neon-green hover:text-neon-cyan"
                >
                  Criptonoticias: Se desangra Magaiba, la memecoin del lagarto argentino
                </a>
              </li>
            </ul>
          </div>
        </WindowFrame>
      </section>
    </main>
  )
}

