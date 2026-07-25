interface BookEmbedProps {
  asin: string
  title: string
}

export function BookEmbed({asin, title}: BookEmbedProps) {
  return (
      <div style={{left: 0, width: '100%', height: 0, position: 'relative', paddingBottom: '163.6905%'}}>
        <iframe
            src={`https://read.amazon.com/kp/card?asin=${asin}`}
            title={title}
            style={{top: 0, left: 0, width: '100%', height: '100%', position: 'absolute', border: 0}}
            allowFullScreen
            allow="clipboard-write *; fullscreen *;"
        />
      </div>
  )
}
