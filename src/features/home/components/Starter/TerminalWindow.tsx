import type { TerminalLine } from "../../types/terminal";
import "../../../../styles/homepage/starter/terminal.css";

interface TerminalWindowProps {
  title: string;
  lines: TerminalLine[];
}

export function TerminalWindow({ title, lines }: TerminalWindowProps) {
  return (
    <figure className="terminal">
      <figcaption className="terminal__bar">
        <span className="terminal__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {title}
      </figcaption>

      <pre className="terminal__screen">
        <code className="terminal__code">
          {lines.map((line, i) => (
            <span key={i} className={`terminal__line terminal__line--${line.kind}`}>
              {line.kind === "command" && (
                <span className="terminal__prompt" aria-hidden="true">$</span>
              )}
              <span>
                {line.text}
                {line.kind === "command" && line.string && (
                  <> <span className="terminal__string">{line.string}</span></>
                )}
              </span>
            </span>
          ))}

          <span className="terminal__line" aria-hidden="true">
            <span className="terminal__prompt">$</span>
            <span className="terminal__cursor" />
          </span>
        </code>
      </pre>
    </figure>
  );
}
