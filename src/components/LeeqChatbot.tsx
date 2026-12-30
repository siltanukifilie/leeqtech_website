'use client';

import { company, mail } from '@/config/company';
import { FormEvent, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

type ChatMessage = { from: 'bot' | 'user'; text: string; emailHref?: string };

const quickQuestions = [
  'What does LeeqTech do?',
  'What services do you offer?',
  'Can you build a web or mobile app?',
  'How can AI help my business?',
  'Can you improve our data and reports?',
  'Can you automate a repetitive workflow?',
  'How does a project start?',
  'How much does a project cost?',
  'Do you offer support after delivery?',
  'What products have you built?',
  'Can I try Guad Books?',
  'How can I contact you?',
];

function answerFor(question: string) {
  const normalized = question.toLowerCase();
  if (
    normalized.includes('contact') ||
    normalized.includes('phone') ||
    normalized.includes('email')
  ) {
    return `Reach us at ${company.email} or call or WhatsApp ${company.phone}. We’re based in ${company.location}.`;
  }
  if (/guad|bookkeeping|payroll|accounting|tax/.test(normalized))
    return `Guad Books is our flagship accounting platform in development for Rwandan businesses. Email ${company.email} to request a demo.`;
  if (/organizeme|organiseme/.test(normalized))
    return `OrganizeMe brings links, notes and reminders together. Contact ${company.email} about early access.`;
  if (normalized.includes('habconnect'))
    return 'HabConnect is our community project for the Ethiopian diaspora, with country guides and local service discovery.';
  if (normalized.includes('what does leeqtech do'))
    return 'We provide technology consulting, build custom software and help teams connect systems and automate work. We also develop Guad Books, OrganizeMe and HabConnect in Kigali.';
  if (normalized.includes('service')) {
    return 'LeeqTech helps with consulting, web and mobile development, AI, data engineering, IT solutions and automation.';
  }
  if (normalized.includes('cost') || normalized.includes('price')) {
    return 'Every project is scoped around the challenge, people and outcome. Start a conversation and we will help define a practical first step and a clear estimate.';
  }
  if (normalized.includes('start') || normalized.includes('process')) {
    return 'We start with a conversation about your goals and users, agree on a useful outcome, then shape a focused plan before we build.';
  }
  if (normalized.includes('support') || normalized.includes('after')) {
    return 'Yes. We plan the handover, explain how the product works and discuss the support you need after launch.';
  }
  if (normalized.includes('web') || normalized.includes('mobile') || normalized.includes('app')) {
    return 'Yes. We design and build web and mobile applications around your users, from an early prototype through testing and launch.';
  }
  if (normalized.includes('ai')) {
    return 'We help teams start with a real business problem, then design useful AI capabilities with trusted data, appropriate access and human review.';
  }
  if (normalized.includes('data') || normalized.includes('report')) {
    return 'We connect and improve data foundations so reports are more reliable, understandable and useful for decisions.';
  }
  if (normalized.includes('automat')) {
    return 'We identify small, repeatable workflows and automate the right steps so teams spend less time on manual handoffs.';
  }
  if (normalized.includes('product')) {
    return 'We build practical digital products for African businesses, including Guad Books for accounting and tax compliance, HabConnect for community connection and OrganizeMe for keeping links, notes and priorities organised.';
  }
  if (
    normalized.includes('where') ||
    normalized.includes('based') ||
    normalized.includes('location')
  ) {
    return 'LeeqTech is based in Kigali, Rwanda, and works with organisations across Africa.';
  }
  if (normalized.includes('africa') || normalized.includes('rwanda')) {
    return 'We are rooted in Rwanda and build useful technology for people and organisations across Africa.';
  }
  if (normalized.includes('security') || normalized.includes('privacy')) {
    return 'We discuss data access, privacy and security early so the solution fits your organisation and the people who rely on it.';
  }
  return 'I do not have that answer yet. Ask your question and send it to the LeeqTech team so they can help you directly.';
}

function isKnownQuestion(question: string) {
  return /guad|bookkeeping|payroll|accounting|tax|organi[sz]eme|habconnect|hello|hi|what|service|product|contact|phone|email|cost|price|start|process|support|after|web|mobile|app|ai|data|report|automat|where|based|location|africa|rwanda|security|privacy/i.test(
    question,
  );
}

export default function LeeqChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      from: 'bot',
      text: 'Hi, I’m LeeQ. Ask me about our company, services, products or contact details.',
    },
  ]);

  function sendMessage(text: string) {
    const value = text.trim();
    if (!value) return;
    const unknown = !isKnownQuestion(value);
    const emailHref = unknown
      ? `${mail('Question for LeeqTech')}&body=${encodeURIComponent(value)}`
      : undefined;
    setMessages((current) => [
      ...current,
      { from: 'user', text: value },
      { from: 'bot', text: answerFor(value), emailHref },
    ]);
    setInput('');
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div className={`leeq-chatbot${open ? ' is-open' : ''}`}>
      {open && (
        <section className="leeq-chat-panel" aria-label="LeeQ chatbot">
          <header className="leeq-chat-header">
            <div>
              <strong>LeeQ</strong>
              <span>About LeeqTech</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chatbot">
              <X size={19} aria-hidden="true" />
            </button>
          </header>
          <div className="leeq-chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <p className={`leeq-chat-message ${message.from}`} key={`${message.from}-${index}`}>
                {message.text}
                {message.emailHref && (
                  <a className="leeq-chat-email-link" href={message.emailHref}>
                    Email {company.email}
                  </a>
                )}
              </p>
            ))}
          </div>
          {messages.length === 1 && (
            <div className="leeq-chat-quick-actions">
              {quickQuestions.map((question) => (
                <button type="button" key={question} onClick={() => sendMessage(question)}>
                  {question}
                </button>
              ))}
            </div>
          )}
          <form className="leeq-chat-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="leeq-chat-input">
              Ask LeeQ
            </label>
            <input
              id="leeq-chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about LeeqTech"
            />
            <button type="submit" aria-label="Send message">
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
      <button
        className="leeq-chat-launcher"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <MessageCircle size={21} aria-hidden="true" />
        <span>{open ? 'Close' : 'Ask LeeQ'}</span>
      </button>
    </div>
  );
}
