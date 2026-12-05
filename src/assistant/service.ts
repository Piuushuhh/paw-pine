export type ChatMessage = { role: 'user' | 'assistant'; content: string };
export interface AssistantService { reply(history: ChatMessage[]): Promise<string> }
// Future adapter: call a same-origin backend. Only that backend reads GEMINI_API_KEY.
// Never place private keys in frontend source or VITE_* variables.
export const demoAssistant: AssistantService = {
  async reply(history) {
    await new Promise(resolve => setTimeout(resolve, 650));
    const message = history.at(-1)?.content.toLowerCase() || '';
    if (message.length > 1000) throw new Error('Please keep your message under 1,000 characters.');
    if (/pet|companion|cat|dog/.test(message)) return 'Demo guide: Explore Pets lets you search names and breeds and filter by type, age and placement. Open a profile to prepare a demo enquiry. Individual temperament and care records need confirmation with the team.';
    if (/shop|bag|order/.test(message)) return 'Demo guide: Browse the shop and save essentials in your bag. Quantities persist in this browser. Checkout is a preview and does not process payments.';
    return 'I am a scripted demo guide, not a connected AI assistant. I can point you to Explore Pets, the shop or our contact page. For individual care questions, speak with a qualified professional. What would you like to explore?';
  }
};
