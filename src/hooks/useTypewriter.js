import { useEffect, useState } from 'react';

// Types out each word, pauses, deletes, then moves to the next word.
export default function useTypewriter(words, { typeSpeed = 90, deleteSpeed = 45, pause = 1600 } = {}) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timer;
    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      const next = deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1);
      timer = setTimeout(() => setText(next), deleting ? deleteSpeed : typeSpeed);
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}
