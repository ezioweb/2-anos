import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'

const paragraphs = [
  'Há dois anos, começamos a escrever a nossa história. E, mesmo eu não sendo o homem mais romântico do mundo (e você sabe muito bem disso, rs), quero que saiba o quanto é especial ter você na minha vida.',
  'Obrigado pela companhia, pelas risadas, pelo carinho, pela paciência e por todos os momentos que compartilhamos. Que venham muitos outros anos, viagens, aventuras, risadas e histórias para contar.',
  'Talvez eu não seja tão bom em demonstrar o que sinto, mas nunca duvide do quanto gosto de ter você ao meu lado.',
]

export function Letter({ reduced, onReplay }: { reduced: boolean; onReplay: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  const reveal = (order: number) => ({
    initial: reduced ? false as const : { opacity: 0, y: 9 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : .45, delay: reduced ? 0 : .47 + order * .22 },
  })

  return (
    <div className="letter-perspective relative w-full">
      <motion.article className="letter" aria-labelledby="letter-heading"
        initial={reduced ? false : { rotateY: -106, opacity: 0, scale: .88 }}
        animate={{ rotateY: 0, opacity: 1, scale: 1 }}
        transition={{ duration: reduced ? 0 : .84, ease: [.2, .72, .23, 1] }}>
        <div className="letter-mark" aria-hidden="true">♥</div>
        <motion.h1 id="letter-heading" ref={heading} tabIndex={-1} {...reveal(0)}>Anna Laura,</motion.h1>
        {paragraphs.map((paragraph, index) => (
          <motion.p key={paragraph} {...reveal(index + 1)}>{paragraph}</motion.p>
        ))}
        <motion.p className="wish" {...reveal(4)}><strong>Feliz 2 anos de nós!<br />Te amo!</strong></motion.p>
        <motion.p className="signature" {...reveal(5)}>Ezio ❤️</motion.p>
        <motion.div className="replay-row" {...reveal(6)}>
          <button type="button" className="replay" onClick={onReplay}>Mais uma vez? ❤️</button>
        </motion.div>
      </motion.article>
    </div>
  )
}
