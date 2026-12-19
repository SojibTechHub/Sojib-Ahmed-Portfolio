import { Fragment, useState } from 'react';
import { Check, Copy } from 'lucide-react';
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

function renderInlineMarkdown(text: string) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s)]+)/g;
  const tokens = text.split(tokenRegex);

  return tokens.map((token, idx) => {
    if (!token) return null;

    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }

    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="rounded border border-accent/25 bg-[#040912]/80 px-1.5 py-0.5 font-mono text-[12px] text-accent"
        >
          {token.slice(1, -1)}
        </code>
      );
    }

    const mdLink = token.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (mdLink) {
      return (
        <a
          key={idx}
          href={mdLink[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent underline underline-offset-2 hover:text-cyan-300 break-all"
        >
          {mdLink[1]}
        </a>
      );
    }

    if (/^https?:\/\/[^\s)]+$/.test(token)) {
      const cleanUrl = token.replace(/[.,!?;:]+$/, '');
      const trailing = token.slice(cleanUrl.length);
      return (
        <Fragment key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent underline underline-offset-2 hover:text-cyan-300 break-all"
          >
            {cleanUrl}
          </a>
          {trailing}
        </Fragment>
      );
    }

    return <Fragment key={idx}>{token}</Fragment>;
  });
}

function CodeBlock({ language, content }: { language?: string; content: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(content).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-accent/25 bg-[#030711]">
      <div className="flex items-center justify-between border-b border-border/70 bg-[#081325] px-3 py-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
          {language || 'code'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 font-mono text-[10px] text-secondary hover:text-accent transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="max-w-full overflow-x-auto p-3 text-xs leading-5 text-primary">
        <code className="font-mono">{content}</code>
      </pre>
    </div>
  );
}

function MessageContent({ content }: { content: string }) {
  return (
    <div className="space-y-2 break-words text-[13.5px] leading-6">
      {parseContent(content).map((part, index) =>
        part.type === 'code' ? (
          <CodeBlock key={`code-${index}`} language={part.language} content={part.content} />
        ) : (
          <div key={`text-${index}`} className="whitespace-pre-wrap">
            {renderInlineMarkdown(part.content)}
          </div>
        )
      )}
    </div>
  );
}

export function ChatMessage({ message }: { message: ChatMessageData }) {
  const isUser = message.role === 'user';
  const [copiedReply, setCopiedReply] = useState(false);

  const copyMessage = () => {
    navigator.clipboard?.writeText(message.content).catch(() => {});
    setCopiedReply(true);
    window.setTimeout(() => setCopiedReply(false), 1600);
  };

  return (
    <article
      className={cn('group flex w-full items-end gap-2', isUser ? 'justify-end' : 'justify-start')}
      aria-label={isUser ? 'Your message' : 'Sojib AI response'}
    >
      {!isUser && (
        <div className="relative mb-1 h-7 w-7 shrink-0 overflow-hidden rounded-full border border-accent/40 bg-surface-muted shadow-[0_0_10px_-3px_rgba(56,189,248,0.5)]">
          <img src={ASSISTANT_AVATAR_SRC} alt="" className="h-full w-full object-cover object-top" />
        </div>
      )}
      <div
        className={cn(
          'relative max-w-[85%] rounded-2xl px-3.5 py-2.5 shadow-sm',
          isUser
            ? 'rounded-br-md bg-[linear-gradient(135deg,#38bdf8_0%,#2563eb_100%)] text-[#031024] font-medium'
            : 'rounded-bl-md border border-border/90 bg-[#0b182c]/90 text-primary'
        )}
      >
        <MessageContent content={message.content} />
        {!isUser && message.id !== 'welcome' && (
          <div className="mt-1.5 flex justify-end opacity-70 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={copyMessage}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[10px] text-secondary-muted hover:text-accent transition-colors"
              title="Copy response"
            >
              {copiedReply ? (
                <>
                  <Check className="h-2.5 w-2.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-2.5 w-2.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
