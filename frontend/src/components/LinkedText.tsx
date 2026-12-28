const LINK =
  /(https?:\/\/[^\s<>"]*[^\s<>"'.,;:!?)\]”’]|\b(?:[a-z0-9-]+\.)+(?:com|org|net|io|dev|app)\/[^\s<>"]*[^\s<>"'.,;:!?)\]”’])/gi;

export function LinkedText({ text }: { text: string }) {
  return text.split(LINK).map((part, index) => {
    if (index % 2 === 0) return part;

    const url = /^https?:\/\//i.test(part) ? part : `https://${part}`;
    return (
      <a key={index} href={url} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    );
  });
}
