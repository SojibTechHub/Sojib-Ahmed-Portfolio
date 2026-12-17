import { cn } from '../../utils/helpers';
import { ASSISTANT_AVATAR_SRC } from './types';
import type { ChatMessageData } from './types';

interface ContentPart {
  type: 'text' | 'code';
  content: string;
  language?: string;
}

function parseContent(content: string): ContentPart[] {
  const parts: ContentPart[] = [];
  const codeBlockPattern = /```([\w-]*)\r?\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = codeBlockPattern.exec(content)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', content: content.slice(lastIndex, match.index) });
    }
    parts.push({
      type: 'code',
      language: match[1] || undefined,
      content: match[2]?.replace(/\r/g, '') ?? '',
    });
    lastIndex = codeBlockPattern.lastIndex;
  }

  if (lastIndex < content.length) {
    parts.push({ type: 'text', content: content.slice(lastIndex) });
  }

  return parts.length > 0 ? parts : [{ type: 'text', content }];
}

function MessageContent({ content }: { content: string }) {
  return (
    <div className="space-y-2 break-words text-sm leading-6">
      {parseContent(content).map((part, index) =>
        part.type === 'code' ? (
          <pre
            key={`code-${index}`}
            className="max-w-full overflow-x-auto rounded-xl border border-border bg-background p-3 text-xs leading-5 text-primary"
          >
            {part.language && (
              <span className="mb-2 block text-[10px] uppercase tracking-wide text-secondary-muted">
                {part.language}
              </span>
            )}
            <code className="font-mono">{part.content}</code>
          </pre>
        ) : (
          <p key={`text-${index}`} className="whitespace-pre-wrap">
            {part.content}
          </p>
        )
      )}
    </div>
  );
}

export function ChatMessage({ message }: { message: ChatMessageData }) {
  const isUser = message.role === 'user';

  return (
    <article
      className={cn('flex w-full items-end gap-2', isUser ? 'justify-end' : 'justify-start')}
      aria-label={isUser ? 'Your message' : 'Sojib response'}
    >
      {!isUser && (
        <div className="relative mb-1 h-7 w-7 shrink-0 overflow-hidden rounded-full border border-border bg-surface-muted">
          <img src={ASSISTANT_AVATAR_SRC} alt="" className="h-full w-full object-cover object-top" />
        </div>
      )}
      <div
        className={cn(
          'max-w-[84%] rounded-2xl px-3.5 py-2.5 shadow-sm',
          isUser
            ? 'rounded-br-md bg-accent-solid text-accent-text'
            : 'rounded-bl-md border border-border bg-surface-muted text-primary'
        )}
      >
        <MessageContent content={message.content} />
      </div>
    </article>
  );
}
