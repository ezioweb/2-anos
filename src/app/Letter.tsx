import { useEffect, useRef, type CSSProperties } from 'react'

const paragraphs = [
  'Há dois anos, começamos a escrever a nossa história. E, mesmo eu não sendo o homem mais romântico do mundo (e você sabe muito bem disso, rs), quero que saiba o quanto é especial ter você na minha vida.',
  'Obrigado pela companhia, pelas risadas, pelo carinho, pela paciência e por todos os momentos que compartilhamos. Que venham muitos outros anos, viagens, aventuras, risadas e histórias para contar.',
  'Talvez eu não seja tão bom em demonstrar o que sinto, mas nunca duvide do quanto gosto de ter você ao meu lado.',
]

export function Letter({ onReplay }: { onReplay: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  const reveal = (order: number) => ({
    '--reveal-delay': `${470 + order * 220}ms`,
  } as CSSProperties)

  return (
    <div className="letter-perspective relative w-full">
      <article className="letter" aria-labelledby="letter-heading">
        <div className="letter-mark" aria-hidden="true">♥</div>
        <h1 className="reveal" id="letter-heading" ref={heading} tabIndex={-1} style={reveal(0)}>Anna Laura,</h1>
        {paragraphs.map((paragraph, index) => (
          <p className="reveal" key={paragraph} style={reveal(index + 1)}>{paragraph}</p>
        ))}
        <p className="wish reveal" style={reveal(4)}><strong>Feliz 2 anos de nós!<br />Te amo!</strong></p>
        <p className="signature reveal" style={reveal(5)}>Ezio ❤️</p>
        <div className="replay-row reveal" style={reveal(6)}>
          <button type="button" className="replay" onClick={onReplay}>Mais uma vez? ❤️</button>
        </div>
      </article>
    </div>
  )
}
