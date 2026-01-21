export const scrollbarClassName = [
  '[scrollbar-color:rgba(77,209,255,0.6)_rgba(15,23,36,0.8)]',
  '[&::-webkit-scrollbar]:w-2.5',
  '[&::-webkit-scrollbar-track]:rounded-full',
  '[&::-webkit-scrollbar-track]:bg-[rgba(15,23,36,0.85)]',
  '[&::-webkit-scrollbar-thumb]:rounded-full',
  '[&::-webkit-scrollbar-thumb]:border-2',
  '[&::-webkit-scrollbar-thumb]:border-[rgba(15,23,36,0.9)]',
  '[&::-webkit-scrollbar-thumb]:bg-[linear-gradient(180deg,rgba(77,209,255,0.9),rgba(255,143,77,0.85))]',
  '[&::-webkit-scrollbar-thumb:hover]:bg-[linear-gradient(180deg,rgba(77,209,255,1),rgba(255,143,77,1))]',
].join(' ')

export const textareaScrollbarClassName = [
  scrollbarClassName,
  '[&::-webkit-scrollbar]:w-2',
  '[&::-webkit-scrollbar-track]:bg-transparent',
  '[&::-webkit-scrollbar-thumb]:border-0',
].join(' ')
