import type { JSX } from "react";

type Props = {
  author: string;
  date: string;
  timeSpent: number;
};

export function Lablec({ author, date, timeSpent }: Props): JSX.Element {
  return (
    <footer style={{ position: "absolute", bottom: "0px", left: "500px" }}>
      <p style={{color: "purple"}}>
        Az oldalt készítette: {author} | A készítés dátuma: {date} | A feladatra fordított idő: {timeSpent} perc. | Nem használtam MI-t a feladatmegoldáshoz.
      </p>
    </footer>
  );
}
